"""
Train two ML models on 50,000 real bug reports.
Run this ONCE before starting the backend.

Usage: python train_models.py

Output:
  severity_model.pkl   → predicts Critical / High / Medium / Low
  priority_model.pkl   → predicts Urgent / High / Normal / Low
"""

import csv
import pickle
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.ensemble import RandomForestClassifier
from sklearn.pipeline import Pipeline
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.metrics import classification_report, accuracy_score
import numpy as np

DATASET_FILE   = "bug_dataset_with_priority.csv"
SEV_MODEL_PATH = "severity_model.pkl"
PRI_MODEL_PATH = "priority_model.pkl"


def load_data():
    """
    Load dataset and prepare text + labels.
    Input text = title + description + bug_category combined.
    This gives ML model the most signal to learn from.
    """
    texts      = []
    severities = []
    priorities = []

    print(f"Loading {DATASET_FILE}...")

    with open(DATASET_FILE, 'r', encoding='utf-8') as f:
        reader = csv.DictReader(f)
        for row in reader:
            title    = row.get('title', '').strip()
            desc     = row.get('description', '').strip()
            category = row.get('bug_category', '').strip()
            severity = row.get('severity', '').strip()
            priority = row.get('priority', '').strip()

            # Skip invalid rows
            if severity not in ('Critical', 'High', 'Medium', 'Low'):
                continue
            if priority not in ('Urgent', 'High', 'Normal', 'Low'):
                continue

            # Combine title + description + category as ML input
            text = f"{title} {desc} {category}".lower().strip()
            if len(text) < 5:
                continue

            texts.append(text)
            severities.append(severity)
            priorities.append(priority)

    print(f"Loaded {len(texts)} valid rows")
    return texts, severities, priorities


def make_pipeline():
    """TF-IDF + Random Forest pipeline."""
    return Pipeline([
        ('tfidf', TfidfVectorizer(
            ngram_range=(1, 2),   # unigrams + bigrams
            max_features=5000,    # top 5000 words
            stop_words='english',
            sublinear_tf=True     # log normalization
        )),
        ('clf', RandomForestClassifier(
            n_estimators=100,     # 100 decision trees
            random_state=42,
            n_jobs=-1             # use all CPU cores
        ))
    ])


def train_and_save(texts, labels, name, save_path):
    """Train, evaluate, and save one model."""
    print(f"\n{'='*55}")
    print(f"  Training: {name}")
    print(f"{'='*55}")

    # 80% train, 20% test
    X_train, X_test, y_train, y_test = train_test_split(
        texts, labels,
        test_size=0.2,
        random_state=42,
        stratify=labels
    )
    print(f"  Train: {len(X_train)} | Test: {len(X_test)}")

    # Train
    print(f"  Training...")
    model = make_pipeline()
    model.fit(X_train, y_train)

    # Test accuracy
    y_pred = model.predict(X_test)
    acc    = accuracy_score(y_test, y_pred)
    print(f"  Test Accuracy: {acc*100:.2f}%")

    # 5-fold cross validation
    print(f"  Running 5-fold cross validation...")
    cv = cross_val_score(
        make_pipeline(), texts, labels,
        cv=5, scoring='accuracy', n_jobs=-1
    )
    print(f"  CV Accuracy:   {cv.mean()*100:.2f}% (±{cv.std()*100:.2f}%)")

    # Classification report
    print(f"\n  Per-class Results:")
    print(classification_report(
        y_test, y_pred,
        target_names=sorted(set(labels)),
        zero_division=0
    ))

    # Save
    with open(save_path, 'wb') as f:
        pickle.dump(model, f)
    print(f"  Saved: {save_path}")

    return acc, cv.mean()


def main():
    print("\n" + "="*55)
    print("  BugSense — ML Training")
    print("  Dataset: 50,000 bug reports")
    print("="*55)

    texts, severities, priorities = load_data()

    # Show distribution
    print(f"\nSeverity Distribution:")
    for s in ['Critical', 'High', 'Medium', 'Low']:
        c = severities.count(s)
        print(f"  {s:<10}: {c:>6} ({c/len(severities)*100:.1f}%)")

    print(f"\nPriority Distribution:")
    for p in ['Urgent', 'High', 'Normal', 'Low']:
        c = priorities.count(p)
        print(f"  {p:<10}: {c:>6} ({c/len(priorities)*100:.1f}%)")

    # Train severity model
    sev_acc, sev_cv = train_and_save(
        texts, severities,
        "Severity Model (Critical/High/Medium/Low)",
        SEV_MODEL_PATH
    )

    # Train priority model
    pri_acc, pri_cv = train_and_save(
        texts, priorities,
        "Priority Model (Urgent/High/Normal/Low)",
        PRI_MODEL_PATH
    )

    # Summary
    print("\n" + "="*55)
    print("  TRAINING COMPLETE")
    print("="*55)
    print(f"  Severity → Test: {sev_acc*100:.2f}% | CV: {sev_cv*100:.2f}%")
    print(f"  Priority → Test: {pri_acc*100:.2f}% | CV: {pri_cv*100:.2f}%")
    print(f"\n  Models saved:")
    print(f"    {SEV_MODEL_PATH}")
    print(f"    {PRI_MODEL_PATH}")
    print(f"\n  Now run: uvicorn main:app --reload")
    print("="*55 + "\n")


if __name__ == "__main__":
    main()