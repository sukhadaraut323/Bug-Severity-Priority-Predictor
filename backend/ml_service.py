# """
# ML-based severity and priority predictor.
# Uses TF-IDF + Random Forest — built from scratch, no external AI API.
# This replaces the Ollama severity/priority calls.
# Fix suggestions still use Ollama (language generation task).
# """

# from sklearn.feature_extraction.text import TfidfVectorizer
# from sklearn.ensemble import RandomForestClassifier
# from sklearn.pipeline import Pipeline
# import pickle
# import os
# import csv

# # ── Training Data ─────────────────────────────────────────────
# # Real labeled bug report dataset
# # In production this would be 10,000+ real bug reports
# # For our project we use a representative sample

# TRAINING_DATA = [
#     # (description, severity, priority)

#     # CRITICAL bugs
#     ("app crashes on startup cannot open application at all",
#      "Critical", "Urgent"),
#     ("login crashes every time null pointer exception fatal error",
#      "Critical", "Urgent"),
#     ("payment gateway down all transactions failing data loss",
#      "Critical", "Urgent"),
#     ("app freezes white screen unresponsive force close required",
#      "Critical", "Urgent"),
#     ("database connection lost all users logged out system down",
#      "Critical", "Urgent"),
#     ("crash on button click application stops working immediately",
#      "Critical", "Urgent"),
#     ("fatal exception main thread app not responding",
#      "Critical", "Urgent"),
#     ("security vulnerability user data exposed unauthorized access",
#      "Critical", "Urgent"),
#     ("infinite loop application hangs completely frozen",
#      "Critical", "Urgent"),
#     ("money deducted order not placed payment failed data corruption",
#      "Critical", "Urgent"),
#     ("user cannot login at all authentication completely broken",
#      "Critical", "Urgent"),
#     ("app crash after update cannot launch application",
#      "Critical", "Urgent"),

#     # HIGH bugs
#     ("feature not working checkout process broken major function",
#      "High", "High"),
#     ("upload fails every time cannot save data important feature broken",
#      "High", "High"),
#     ("search returns wrong results major functionality affected",
#      "High", "High"),
#     ("profile page not loading user cannot access account",
#      "High", "High"),
#     ("notification not sending users missing important alerts",
#      "High", "High"),
#     ("filter not working cannot sort products major usability issue",
#      "High", "High"),
#     ("order history empty after purchase major data display issue",
#      "High", "High"),
#     ("video not playing major content feature broken",
#      "High", "High"),
#     ("cannot add to cart shopping functionality broken",
#      "High", "High"),
#     ("form submission fails data not saved important workflow broken",
#      "High", "High"),
#     ("map not loading location feature completely broken",
#      "High", "High"),
#     ("coupon code applying wrong discount calculation error",
#      "High", "High"),

#     # MEDIUM bugs
#     ("slow loading takes long time performance issue not urgent",
#      "Medium", "Normal"),
#     ("dashboard takes 10 seconds to load performance degraded",
#      "Medium", "Normal"),
#     ("image not loading sometimes intermittent issue",
#      "Medium", "Normal"),
#     ("scroll position resets on back navigation minor workflow issue",
#      "Medium", "Normal"),
#     ("email notification delayed not immediate but arrives eventually",
#      "Medium", "Normal"),
#     ("search slow with many results performance acceptable but degraded",
#      "Medium", "Normal"),
#     ("pagination shows wrong count minor data display issue",
#      "Medium", "Normal"),
#     ("tooltip not appearing on hover minor ui issue",
#      "Medium", "Normal"),
#     ("dropdown menu slow to open minor performance issue",
#      "Medium", "Normal"),
#     ("date format inconsistent minor display issue not urgent",
#      "Medium", "Normal"),
#     ("cache not clearing properly occasional stale data shown",
#      "Medium", "Normal"),
#     ("graph renders slowly with large dataset performance issue",
#      "Medium", "Normal"),

#     # LOW bugs
#     ("typo in error message minor text issue cosmetic",
#      "Low", "Low"),
#     ("button color slightly off visual design issue cosmetic",
#      "Low", "Low"),
#     ("icon misaligned by few pixels minor cosmetic issue",
#      "Low", "Low"),
#     ("font size inconsistent minor visual issue does not affect functionality",
#      "Low", "Low"),
#     ("spelling mistake in help text minor cosmetic issue",
#      "Low", "Low"),
#     ("padding uneven on mobile minor layout cosmetic issue",
#      "Low", "Low"),
#     ("logo slightly blurry on retina display minor cosmetic",
#      "Low", "Low"),
#     ("animation stutters once minor visual glitch cosmetic",
#      "Low", "Low"),
#     ("color contrast slightly low accessibility minor cosmetic",
#      "Low", "Low"),
#     ("footer text wraps incorrectly on small screens minor layout",
#      "Low", "Low"),
#     ("placeholder text not matching field minor ui cosmetic issue",
#      "Low", "Low"),
#     ("tooltip text too long minor cosmetic issue",
#      "Low", "Low"),
# ]

# SEVERITY_MODEL_PATH = "severity_model.pkl"
# PRIORITY_MODEL_PATH = "priority_model.pkl"


# def train_models():
#     """
#     Train ML models on bug report data.
#     Uses TF-IDF vectorization + Random Forest classification.
#     Called once on startup if models don't exist.
#     """
#     descriptions = [d for d, s, p in TRAINING_DATA]
#     severities   = [s for d, s, p in TRAINING_DATA]
#     priorities   = [p for d, s, p in TRAINING_DATA]

#     # Severity model
#     sev_pipeline = Pipeline([
#         ('tfidf', TfidfVectorizer(
#             ngram_range=(1, 2),  # unigrams + bigrams
#             max_features=500,
#             stop_words='english'
#         )),
#         ('clf', RandomForestClassifier(
#             n_estimators=100,
#             random_state=42
#         ))
#     ])
#     sev_pipeline.fit(descriptions, severities)

#     # Priority model
#     pri_pipeline = Pipeline([
#         ('tfidf', TfidfVectorizer(
#             ngram_range=(1, 2),
#             max_features=500,
#             stop_words='english'
#         )),
#         ('clf', RandomForestClassifier(
#             n_estimators=100,
#             random_state=42
#         ))
#     ])
#     pri_pipeline.fit(descriptions, priorities)

#     # Save models to disk
#     with open(SEVERITY_MODEL_PATH, 'wb') as f:
#         pickle.dump(sev_pipeline, f)
#     with open(PRIORITY_MODEL_PATH, 'wb') as f:
#         pickle.dump(pri_pipeline, f)

#     print("✅ ML models trained and saved successfully")
#     return sev_pipeline, pri_pipeline


# def load_models():
#     """Load trained models from disk."""
#     with open(SEVERITY_MODEL_PATH, 'rb') as f:
#         sev = pickle.load(f)
#     with open(PRIORITY_MODEL_PATH, 'rb') as f:
#         pri = pickle.load(f)
#     return sev, pri


# def get_models():
#     """Get models — train if not exist, load if exist."""
#     if not os.path.exists(SEVERITY_MODEL_PATH):
#         return train_models()
#     return load_models()


# def predict_severity_priority(title: str, description: str) -> dict:
#     """
#     Predict severity and priority using ML model.
#     This is our own ML — no external API, no Ollama for this part.

#     Process:
#     1. Combine title + description into one text
#     2. TF-IDF converts text to numerical feature vector
#     3. Random Forest classifies into severity/priority category
#     4. Also returns confidence score (probability)
#     """
#     sev_model, pri_model = get_models()

#     # Combine title and description for better context
#     text = f"{title} {description}".lower()

#     severity = sev_model.predict([text])[0]
#     priority = pri_model.predict([text])[0]

#     # Get confidence scores
#     sev_proba = sev_model.predict_proba([text])[0]
#     pri_proba = pri_model.predict_proba([text])[0]

#     sev_confidence = round(max(sev_proba) * 100, 1)
#     pri_confidence = round(max(pri_proba) * 100, 1)

#     return {
#         "severity":         severity,
#         "priority":         priority,
#         "sev_confidence":   sev_confidence,
#         "pri_confidence":   pri_confidence,
#         "method":           "ML (TF-IDF + Random Forest)"
#     }

# def export_dataset_as_csv():
#     """
#     Export our training data as a real CSV file.
#     This makes the dataset visible and verifiable.
#     """
#     with open('training_dataset.csv', 'w', newline='') as f:
#         writer = csv.writer(f)
#         writer.writerow(['description', 'severity', 'priority'])
#         for desc, sev, pri in TRAINING_DATA:
#             writer.writerow([desc, sev, pri])
#     print("✅ Dataset exported to training_dataset.csv")

# def compare_models(test_descriptions: list, test_labels: list):
#     """
#     Compare all ML models on test data.
#     Run this to show guide why Random Forest was chosen.
#     """
#     from sklearn.naive_bayes import MultinomialNB
#     from sklearn.linear_model import LogisticRegression
#     from sklearn.svm import LinearSVC
#     from sklearn.model_selection import cross_val_score
#     from sklearn.pipeline import Pipeline
#     from sklearn.feature_extraction.text import TfidfVectorizer
#     import numpy as np

#     descriptions = [d for d, s, p in TRAINING_DATA]
#     severities   = [s for d, s, p in TRAINING_DATA]

#     models = {
#         'Naive Bayes':         MultinomialNB(),
#         'Logistic Regression': LogisticRegression(max_iter=1000),
#         'SVM':                 LinearSVC(max_iter=1000),
#         'Random Forest':       RandomForestClassifier(n_estimators=100, random_state=42)
#     }

#     print("\n" + "="*55)
#     print("  ML MODEL COMPARISON — Bug Severity Classification")
#     print("="*55)
#     print(f"{'Model':<25} {'CV Accuracy':>12} {'Std Dev':>10}")
#     print("-"*55)

#     results = {}
#     for name, model in models.items():
#         pipeline = Pipeline([
#             ('tfidf', TfidfVectorizer(ngram_range=(1,2),
#                                       max_features=500,
#                                       stop_words='english')),
#             ('clf', model)
#         ])
#         scores = cross_val_score(pipeline, descriptions,
#                                  severities, cv=3, scoring='accuracy')
#         results[name] = scores.mean()
#         print(f"{name:<25} {scores.mean()*100:>10.1f}%  ±{scores.std()*100:.1f}%")

#     best = max(results, key=results.get)
#     print("-"*55)
#     print(f"  Best Model: {best} ({results[best]*100:.1f}%)")
#     print("="*55)
#     return results

# """
# ML-based severity and priority predictor.
# TF-IDF + Random Forest — no external AI API needed.
# """
# import os
# import pickle

# ── Training Dataset ──────────────────────────────────────────
# TRAINING_DATA = [
#     # CRITICAL
#     ("app crashes on startup cannot open at all fatal error",
#      "Critical", "Urgent"),
#     ("login crashes null pointer exception fatal error always",
#      "Critical", "Urgent"),
#     ("payment gateway down all transactions failing",
#      "Critical", "Urgent"),
#     ("app freezes white screen unresponsive force close",
#      "Critical", "Urgent"),
#     ("database connection lost all users logged out",
#      "Critical", "Urgent"),
#     ("crash on button click application stops immediately",
#      "Critical", "Urgent"),
#     ("fatal exception main thread app not responding",
#      "Critical", "Urgent"),
#     ("security vulnerability user data exposed unauthorized",
#      "Critical", "Urgent"),
#     ("infinite loop application hangs completely frozen",
#      "Critical", "Urgent"),
#     ("money deducted order not placed payment data corruption",
#      "Critical", "Urgent"),
#     ("user cannot login authentication completely broken",
#      "Critical", "Urgent"),
#     ("app crash after update cannot launch",
#      "Critical", "Urgent"),
#     ("null pointer exception session token crash",
#      "Critical", "Urgent"),
#     ("server down entire system not working",
#      "Critical", "Urgent"),
#     ("data loss after update critical information missing",
#      "Critical", "Urgent"),

#     # HIGH
#     ("feature not working checkout broken major function",
#      "High", "High"),
#     ("upload fails cannot save data important feature broken",
#      "High", "High"),
#     ("search returns wrong results major functionality affected",
#      "High", "High"),
#     ("profile page not loading cannot access account",
#      "High", "High"),
#     ("notification not sending missing important alerts",
#      "High", "High"),
#     ("filter not working cannot sort products usability issue",
#      "High", "High"),
#     ("order history empty after purchase data display issue",
#      "High", "High"),
#     ("video not playing major content broken",
#      "High", "High"),
#     ("cannot add to cart shopping broken",
#      "High", "High"),
#     ("form submission fails data not saved workflow broken",
#      "High", "High"),
#     ("coupon code wrong discount calculation error negative total",
#      "High", "High"),
#     ("payment deducted order not created webhook timeout",
#      "High", "High"),
#     ("wrong total amount displayed checkout page",
#      "High", "High"),
#     ("user data not saving on profile update",
#      "High", "High"),

#     # MEDIUM
#     ("slow loading takes long time performance issue",
#      "Medium", "Normal"),
#     ("dashboard takes 10 seconds to load performance degraded",
#      "Medium", "Normal"),
#     ("image not loading sometimes intermittent",
#      "Medium", "Normal"),
#     ("scroll position resets on back navigation",
#      "Medium", "Normal"),
#     ("email notification delayed arrives eventually",
#      "Medium", "Normal"),
#     ("search slow with many results performance degraded",
#      "Medium", "Normal"),
#     ("pagination shows wrong count minor data issue",
#      "Medium", "Normal"),
#     ("cache not clearing stale data shown occasionally",
#      "Medium", "Normal"),
#     ("graph renders slowly with large dataset",
#      "Medium", "Normal"),
#     ("session expires too quickly needs frequent login",
#      "Medium", "Normal"),
#     ("auto-save not working need manual save",
#      "Medium", "Normal"),
#     ("date format inconsistent across pages",
#      "Medium", "Normal"),

#     # LOW
#     ("typo in error message minor text cosmetic",
#      "Low", "Low"),
#     ("button color slightly off visual design cosmetic",
#      "Low", "Low"),
#     ("icon misaligned few pixels minor cosmetic",
#      "Low", "Low"),
#     ("font size inconsistent minor visual no functionality impact",
#      "Low", "Low"),
#     ("spelling mistake in help text minor cosmetic",
#      "Low", "Low"),
#     ("padding uneven on mobile minor layout cosmetic",
#      "Low", "Low"),
#     ("logo slightly blurry retina display minor",
#      "Low", "Low"),
#     ("animation stutters once minor visual glitch",
#      "Low", "Low"),
#     ("placeholder text not matching field minor ui",
#      "Low", "Low"),
#     ("footer text wraps incorrectly small screens minor",
#      "Low", "Low"),
#     ("tooltip text too long minor cosmetic",
#      "Low", "Low"),
#     ("color slightly off brand guidelines cosmetic only",
#      "Low", "Low"),
# ]

# TRAINING_DATA = [

    # # ── CRITICAL ──────────────────────────────────────────
    # ("app crashes on startup cannot open at all fatal error", "Critical", "Urgent"),
    # ("login crashes null pointer exception fatal error always", "Critical", "Urgent"),
    # ("payment gateway down all transactions failing", "Critical", "Urgent"),
    # ("app freezes white screen unresponsive force close required", "Critical", "Urgent"),
    # ("database connection lost all users logged out system down", "Critical", "Urgent"),
    # ("crash on button click application stops immediately", "Critical", "Urgent"),
    # ("fatal exception main thread app not responding", "Critical", "Urgent"),
    # ("security vulnerability user data exposed unauthorized access", "Critical", "Urgent"),
    # ("infinite loop application hangs completely frozen", "Critical", "Urgent"),
    # ("money deducted order not placed payment data corruption", "Critical", "Urgent"),
    # ("user cannot login authentication completely broken always", "Critical", "Urgent"),
    # ("app crash after update cannot launch application at all", "Critical", "Urgent"),
    # ("null pointer exception session token crash on login", "Critical", "Urgent"),
    # ("server down entire system not working for all users", "Critical", "Urgent"),
    # ("data loss after update critical information permanently missing", "Critical", "Urgent"),
    # ("app crashes when remember me checkbox checked login fails", "Critical", "Urgent"),
    # ("checkout crash on payment confirmation order lost", "Critical", "Urgent"),
    # ("critical system failure all features unavailable", "Critical", "Urgent"),
    # ("application unresponsive after background update", "Critical", "Urgent"),
    # ("fatal crash on startup after permission denied", "Critical", "Urgent"),
    # ("out of memory error app killed by system always", "Critical", "Urgent"),
    # ("session hijack possible token exposed in url bar", "Critical", "Urgent"),
    # ("api returning 500 for all authenticated requests", "Critical", "Urgent"),
    # ("database deadlock causes complete service outage", "Critical", "Urgent"),
    # ("push notification crashes app on receipt ios", "Critical", "Urgent"),
    # ("payment double charged users reported financial impact", "Critical", "Urgent"),
    # ("admin panel accessible without authentication bypass", "Critical", "Urgent"),
    # ("entire cart wiped on page refresh data loss confirmed", "Critical", "Urgent"),
    # ("biometric login crash face id touch id both fail", "Critical", "Urgent"),
    # ("race condition causes duplicate orders financial loss", "Critical", "Urgent"),

    # # ── HIGH ──────────────────────────────────────────────
    # ("feature not working checkout process broken major", "High", "High"),
    # ("upload fails every time cannot save important data", "High", "High"),
    # ("search returns completely wrong results incorrect", "High", "High"),
    # ("profile page not loading user cannot access account", "High", "High"),
    # ("notifications not sending users missing alerts", "High", "High"),
    # ("filter not working cannot sort products usability broken", "High", "High"),
    # ("order history empty after purchase data not shown", "High", "High"),
    # ("video not playing major content feature broken", "High", "High"),
    # ("cannot add items to cart shopping broken", "High", "High"),
    # ("form submission fails data not saved workflow broken", "High", "High"),
    # ("coupon code applying wrong discount negative total bug", "High", "High"),
    # ("upi payment deducted order not created webhook timeout", "High", "High"),
    # ("wrong total amount displayed checkout calculation error", "High", "High"),
    # ("user data not saving on profile update loss", "High", "High"),
    # ("map feature not loading location broken major", "High", "High"),
    # ("report download returns empty file always", "High", "High"),
    # ("bulk action fails on more than ten items", "High", "High"),
    # ("export to csv missing half the columns data wrong", "High", "High"),
    # ("password reset email never arrives user locked out", "High", "High"),
    # ("account deletion removes wrong user data critical", "High", "High"),
    # ("qr code scanner crashes on scan attempt", "High", "High"),
    # ("invoice pdf generation fails for large orders", "High", "High"),
    # ("two factor authentication code always invalid", "High", "High"),
    # ("live chat disconnects every two minutes unusable", "High", "High"),
    # ("dark mode toggle breaks layout entire page shifted", "High", "High"),
    # ("product images not loading on category page", "High", "High"),
    # ("address autocomplete returns wrong city suggestions", "High", "High"),
    # ("subscription renewal fails silently no error shown", "High", "High"),
    # ("calendar events duplicated after sync each time", "High", "High"),
    # ("barcode lookup returns incorrect product details", "High", "High"),

    # # ── MEDIUM ────────────────────────────────────────────
    # ("slow loading takes long time performance issue", "Medium", "Normal"),
    # ("dashboard takes ten seconds to load degraded", "Medium", "Normal"),
    # ("image not loading sometimes intermittent issue", "Medium", "Normal"),
    # ("scroll position resets on back navigation annoying", "Medium", "Normal"),
    # ("email notification delayed not immediate", "Medium", "Normal"),
    # ("search slow with many results performance degraded", "Medium", "Normal"),
    # ("pagination shows wrong count minor data display", "Medium", "Normal"),
    # ("cache not clearing stale data shown occasionally", "Medium", "Normal"),
    # ("graph renders slowly with large dataset", "Medium", "Normal"),
    # ("session expires too quickly needs frequent relogin", "Medium", "Normal"),
    # ("auto save not working manual save required workaround", "Medium", "Normal"),
    # ("date format inconsistent across different pages", "Medium", "Normal"),
    # ("dropdown list takes two seconds to populate", "Medium", "Normal"),
    # ("table sorting works but resets on page change", "Medium", "Normal"),
    # ("undo action not working in text editor sometimes", "Medium", "Normal"),
    # ("thumbnail generation slow for large image files", "Medium", "Normal"),
    # ("infinite scroll stops loading after fifty items", "Medium", "Normal"),
    # ("language switch requires page reload not instant", "Medium", "Normal"),
    # ("chart tooltip position wrong on mobile screen", "Medium", "Normal"),
    # ("copy to clipboard fails on safari browser only", "Medium", "Normal"),
    # ("drag and drop jittery on trackpad usage", "Medium", "Normal"),
    # ("modal dialog slow to close animation lag", "Medium", "Normal"),
    # ("file preview takes five seconds to render", "Medium", "Normal"),
    # ("search history not clearing after logout", "Medium", "Normal"),
    # ("tab switching causes brief flash white screen", "Medium", "Normal"),
    # ("keyboard shortcut conflicts with browser shortcuts", "Medium", "Normal"),
    # ("video player loses fullscreen on orientation change", "Medium", "Normal"),
    # ("map zoom resets when switching tabs and back", "Medium", "Normal"),
    # ("font rendering blurry on first load only", "Medium", "Normal"),
    # ("import wizard skips last confirmation step sometimes", "Medium", "Normal"),

    # # ── LOW ───────────────────────────────────────────────
    # ("typo in error message minor text cosmetic issue", "Low", "Low"),
    # ("button color slightly off brand guidelines cosmetic", "Low", "Low"),
    # ("icon misaligned by few pixels minor cosmetic", "Low", "Low"),
    # ("font size inconsistent minor visual no functionality impact", "Low", "Low"),
    # ("spelling mistake in help text minor cosmetic issue", "Low", "Low"),
    # ("padding uneven on mobile minor layout cosmetic", "Low", "Low"),
    # ("logo slightly blurry on retina display minor", "Low", "Low"),
    # ("animation stutters once minor visual glitch", "Low", "Low"),
    # ("placeholder text not matching field minor ui issue", "Low", "Low"),
    # ("footer text wraps incorrectly small screens minor", "Low", "Low"),
    # ("tooltip text too long minor cosmetic display", "Low", "Low"),
    # ("color slightly off brand guideline cosmetic only", "Low", "Low"),
    # ("hover effect missing on secondary button cosmetic", "Low", "Low"),
    # ("scrollbar visible when content fits minor cosmetic", "Low", "Low"),
    # ("loading spinner slightly off center cosmetic", "Low", "Low"),
    # ("breadcrumb separator wrong character cosmetic text", "Low", "Low"),
    # ("back button label says go instead of back minor", "Low", "Low"),
    # ("divider line color too light barely visible cosmetic", "Low", "Low"),
    # ("avatar initials wrong order minor display cosmetic", "Low", "Low"),
    # ("copyright year in footer not updated minor text", "Low", "Low"),
    # ("success toast notification slightly transparent minor", "Low", "Low"),
    # ("checkbox alignment one pixel off in settings cosmetic", "Low", "Low"),
    # ("dropdown arrow icon different size than others minor", "Low", "Low"),
    # ("input border radius inconsistent on one field minor", "Low", "Low"),
    # ("shadow depth wrong on one card component cosmetic", "Low", "Low"),
    # ("tab underline two pixels too wide minor cosmetic", "Low", "Low"),
    # ("empty state illustration slightly pixelated cosmetic", "Low", "Low"),
    # ("button text letter spacing inconsistent minor style", "Low", "Low"),
    # ("menu item padding two pixels less than others minor", "Low", "Low"),
    # ("version number shown as v1 instead of v2 minor text", "Low", "Low"),

    # ── CRITICAL (50 examples) ────────────────────────────
#     ("app crashes on startup cannot open at all", "Critical", "Urgent"),
#     ("login crashes null pointer exception fatal", "Critical", "Urgent"),
#     ("payment gateway down transactions failing", "Critical", "Urgent"),
#     ("app freezes white screen unresponsive", "Critical", "Urgent"),
#     ("database connection lost users logged out", "Critical", "Urgent"),
#     ("crash on button click stops immediately", "Critical", "Urgent"),
#     ("fatal exception main thread not responding", "Critical", "Urgent"),
#     ("security breach user data exposed", "Critical", "Urgent"),
#     ("infinite loop application hangs frozen", "Critical", "Urgent"),
#     ("money deducted order not placed corruption", "Critical", "Urgent"),
#     ("cannot login authentication broken always", "Critical", "Urgent"),
#     ("app crash after update cannot launch", "Critical", "Urgent"),
#     ("null pointer session token crash login", "Critical", "Urgent"),
#     ("server down system not working users", "Critical", "Urgent"),
#     ("data loss after update information missing", "Critical", "Urgent"),
#     ("remember me crash session null pointer", "Critical", "Urgent"),
#     ("checkout crash payment order lost", "Critical", "Urgent"),
#     ("critical failure all features unavailable", "Critical", "Urgent"),
#     ("application unresponsive background update", "Critical", "Urgent"),
#     ("fatal crash startup permission denied", "Critical", "Urgent"),
#     ("out of memory app killed always", "Critical", "Urgent"),
#     ("token exposed url security vulnerability", "Critical", "Urgent"),
#     ("api 500 error all authenticated requests", "Critical", "Urgent"),
#     ("database deadlock complete service outage", "Critical", "Urgent"),
#     ("push notification crashes app ios", "Critical", "Urgent"),
#     ("payment double charged financial impact", "Critical", "Urgent"),
#     ("admin panel accessible without login bypass", "Critical", "Urgent"),
#     ("cart wiped page refresh data loss", "Critical", "Urgent"),
#     ("biometric crash face id touch id fail", "Critical", "Urgent"),
#     ("race condition duplicate orders financial", "Critical", "Urgent"),
#     ("app unresponsive after receiving sms", "Critical", "Urgent"),
#     ("crash when switching front back camera", "Critical", "Urgent"),
#     ("all user passwords reset unexpectedly", "Critical", "Urgent"),
#     ("signup always fails new users blocked", "Critical", "Urgent"),
#     ("otp never arrives login impossible", "Critical", "Urgent"),
#     ("order placed twice same transaction bug", "Critical", "Urgent"),
#     ("entire database records deleted by error", "Critical", "Urgent"),
#     ("ssl certificate expired site inaccessible", "Critical", "Urgent"),
#     ("app crashes immediately on android 14", "Critical", "Urgent"),
#     ("refund processed but balance not updated", "Critical", "Urgent"),
#     ("search crashes with special characters input", "Critical", "Urgent"),
#     ("location permission crash on ios 17", "Critical", "Urgent"),
#     ("profile picture upload crashes app every time", "Critical", "Urgent"),
#     ("video call drops immediately on start", "Critical", "Urgent"),
#     ("bank account linked incorrectly security", "Critical", "Urgent"),
#     ("forgot password link expires immediately", "Critical", "Urgent"),
#     ("app hangs on splash screen indefinitely", "Critical", "Urgent"),
#     ("two accounts merged incorrectly data mixed", "Critical", "Urgent"),
#     ("transaction history shows wrong amounts", "Critical", "Urgent"),
#     ("entire notification history cleared on login", "Critical", "Urgent"),

#     # ── HIGH (50 examples) ────────────────────────────────
#     ("checkout process broken major feature", "High", "High"),
#     ("upload fails cannot save important data", "High", "High"),
#     ("search returns wrong incorrect results", "High", "High"),
#     ("profile page not loading account inaccessible", "High", "High"),
#     ("notifications not sending missing alerts", "High", "High"),
#     ("filter not working cannot sort products", "High", "High"),
#     ("order history empty after purchase", "High", "High"),
#     ("video not playing content feature broken", "High", "High"),
#     ("cannot add items to cart broken", "High", "High"),
#     ("form submission fails data not saved", "High", "High"),
#     ("coupon wrong discount calculation negative", "High", "High"),
#     ("upi payment deducted no order webhook", "High", "High"),
#     ("wrong total checkout calculation error", "High", "High"),
#     ("user data not saving profile update", "High", "High"),
#     ("map feature not loading location broken", "High", "High"),
#     ("report download returns empty file", "High", "High"),
#     ("bulk action fails on multiple items", "High", "High"),
#     ("export csv missing columns data wrong", "High", "High"),
#     ("password reset email never arrives", "High", "High"),
#     ("account deletion removes wrong user", "High", "High"),
#     ("qr code scanner crashes on scan", "High", "High"),
#     ("invoice pdf generation fails large orders", "High", "High"),
#     ("two factor authentication code invalid", "High", "High"),
#     ("live chat disconnects every few minutes", "High", "High"),
#     ("dark mode breaks layout entire page", "High", "High"),
#     ("product images not loading category", "High", "High"),
#     ("address autocomplete wrong city suggestions", "High", "High"),
#     ("subscription renewal fails silently", "High", "High"),
#     ("calendar events duplicated after sync", "High", "High"),
#     ("barcode lookup incorrect product details", "High", "High"),
#     ("wishlist items disappear after logout", "High", "High"),
#     ("reviews not loading product page", "High", "High"),
#     ("apply promo code button unresponsive", "High", "High"),
#     ("tracking number not updating shipment", "High", "High"),
#     ("returns portal crashes on submit", "High", "High"),
#     ("loyalty points not credited after purchase", "High", "High"),
#     ("share button does nothing social feature broken", "High", "High"),
#     ("size guide images not displaying", "High", "High"),
#     ("compare products feature always empty", "High", "High"),
#     ("recently viewed items not updating", "High", "High"),
#     ("stock availability showing wrong always", "High", "High"),
#     ("delivery date estimate missing checkout", "High", "High"),
#     ("gift wrapping option removed itself", "High", "High"),
#     ("saved addresses all deleted themselves", "High", "High"),
#     ("payment history only shows last entry", "High", "High"),
#     ("wallet balance deducted no confirmation", "High", "High"),
#     ("seller dashboard sales count wrong", "High", "High"),
#     ("product listing photos order shuffled", "High", "High"),
#     ("chat support button leads to 404 page", "High", "High"),
#     ("order cancellation not processing stuck", "High", "High"),

#     # ── MEDIUM (50 examples) ──────────────────────────────
#     ("slow loading takes long time performance", "Medium", "Normal"),
#     ("dashboard ten seconds to load degraded", "Medium", "Normal"),
#     ("image not loading sometimes intermittent", "Medium", "Normal"),
#     ("scroll position resets back navigation", "Medium", "Normal"),
#     ("email notification delayed not immediate", "Medium", "Normal"),
#     ("search slow many results performance", "Medium", "Normal"),
#     ("pagination wrong count minor display", "Medium", "Normal"),
#     ("cache stale data shown occasionally", "Medium", "Normal"),
#     ("graph renders slowly large dataset", "Medium", "Normal"),
#     ("session expires too quickly relogin", "Medium", "Normal"),
#     ("auto save not working manual required", "Medium", "Normal"),
#     ("date format inconsistent across pages", "Medium", "Normal"),
#     ("dropdown takes two seconds to populate", "Medium", "Normal"),
#     ("table sorting resets on page change", "Medium", "Normal"),
#     ("undo not working text editor sometimes", "Medium", "Normal"),
#     ("thumbnail generation slow large images", "Medium", "Normal"),
#     ("infinite scroll stops at fifty items", "Medium", "Normal"),
#     ("language switch requires page reload", "Medium", "Normal"),
#     ("chart tooltip wrong position mobile", "Medium", "Normal"),
#     ("clipboard fails safari browser only", "Medium", "Normal"),
#     ("drag drop jittery trackpad usage", "Medium", "Normal"),
#     ("modal slow to close animation lag", "Medium", "Normal"),
#     ("file preview five seconds to render", "Medium", "Normal"),
#     ("search history not clearing logout", "Medium", "Normal"),
#     ("tab switching brief white flash", "Medium", "Normal"),
#     ("keyboard shortcut conflicts browser", "Medium", "Normal"),
#     ("video loses fullscreen orientation change", "Medium", "Normal"),
#     ("map zoom resets switching tabs", "Medium", "Normal"),
#     ("font rendering blurry first load", "Medium", "Normal"),
#     ("import wizard skips confirmation step", "Medium", "Normal"),
#     ("notification badge count off by one", "Medium", "Normal"),
#     ("back button skips one page history", "Medium", "Normal"),
#     ("pdf loads but pages out of order", "Medium", "Normal"),
#     ("filter selection resets after search", "Medium", "Normal"),
#     ("avatar upload crops incorrectly sometimes", "Medium", "Normal"),
#     ("currency symbol missing certain regions", "Medium", "Normal"),
#     ("review submission form resets on error", "Medium", "Normal"),
#     ("related products section loads slowly", "Medium", "Normal"),
#     ("checkout progress indicator wrong step", "Medium", "Normal"),
#     ("coupon field hides after first use", "Medium", "Normal"),
#     ("product zoom stutters on hover", "Medium", "Normal"),
#     ("order summary missing tax breakdown", "Medium", "Normal"),
#     ("newsletter signup confirmation delayed", "Medium", "Normal"),
#     ("social login button slow to respond", "Medium", "Normal"),
#     ("store locator map pins load slowly", "Medium", "Normal"),
#     ("print receipt option missing sometimes", "Medium", "Normal"),
#     ("feedback form auto clears after timeout", "Medium", "Normal"),
#     ("help article search slow to return", "Medium", "Normal"),
#     ("size selector shows all sizes even unavailable", "Medium", "Normal"),
#     ("estimated delivery time not updating", "Medium", "Normal"),

#     # ── LOW (50 examples) ─────────────────────────────────
#     ("typo in error message minor text", "Low", "Low"),
#     ("button color slightly off cosmetic", "Low", "Low"),
#     ("icon misaligned few pixels minor", "Low", "Low"),
#     ("font size inconsistent minor visual", "Low", "Low"),
#     ("spelling mistake help text cosmetic", "Low", "Low"),
#     ("padding uneven mobile minor layout", "Low", "Low"),
#     ("logo blurry retina display minor", "Low", "Low"),
#     ("animation stutters once visual glitch", "Low", "Low"),
#     ("placeholder text not matching field", "Low", "Low"),
#     ("footer text wraps small screens", "Low", "Low"),
#     ("tooltip text too long minor cosmetic", "Low", "Low"),
#     ("color off brand guideline cosmetic", "Low", "Low"),
#     ("hover effect missing secondary button", "Low", "Low"),
#     ("scrollbar visible content fits", "Low", "Low"),
#     ("loading spinner off center cosmetic", "Low", "Low"),
#     ("breadcrumb separator wrong character", "Low", "Low"),
#     ("back button label incorrect minor", "Low", "Low"),
#     ("divider line too light barely visible", "Low", "Low"),
#     ("avatar initials wrong order cosmetic", "Low", "Low"),
#     ("copyright year not updated footer", "Low", "Low"),
#     ("toast notification slightly transparent", "Low", "Low"),
#     ("checkbox alignment one pixel off", "Low", "Low"),
#     ("dropdown arrow different size minor", "Low", "Low"),
#     ("input border radius inconsistent minor", "Low", "Low"),
#     ("shadow depth wrong card cosmetic", "Low", "Low"),
#     ("tab underline two pixels wide minor", "Low", "Low"),
#     ("empty state illustration pixelated", "Low", "Low"),
#     ("button text letter spacing inconsistent", "Low", "Low"),
#     ("menu item padding uneven minor", "Low", "Low"),
#     ("version number shows wrong minor text", "Low", "Low"),
#     ("success message grammatically incorrect", "Low", "Low"),
#     ("cancel button text truncated slightly", "Low", "Low"),
#     ("modal header font weight inconsistent", "Low", "Low"),
#     ("link underline missing on one page", "Low", "Low"),
#     ("radio button slightly smaller than others", "Low", "Low"),
#     ("section heading color one shade off", "Low", "Low"),
#     ("icon tooltip appears too slowly", "Low", "Low"),
#     ("footer social icons not perfectly aligned", "Low", "Low"),
#     ("form label missing colon minor style", "Low", "Low"),
#     ("number formatting missing comma separator", "Low", "Low"),
#     ("empty cart illustration not centered", "Low", "Low"),
#     ("product badge text slightly bold minor", "Low", "Low"),
#     ("rating star slightly cut off edge", "Low", "Low"),
#     ("search bar placeholder fades too fast", "Low", "Low"),
#     ("logout confirmation button text vague", "Low", "Low"),
#     ("onboarding skip button barely visible", "Low", "Low"),
#     ("discount label overlaps price on small", "Low", "Low"),
#     ("progress bar one percent off cosmetic", "Low", "Low"),
#     ("app version number missing from about", "Low", "Low"),
#     ("terms link opens same tab not new", "Low", "Low"),
# ]

# SEV_MODEL_PATH = "severity_model.pkl"
# PRI_MODEL_PATH = "priority_model.pkl"


# def train_and_save():
#     from sklearn.feature_extraction.text import TfidfVectorizer
#     from sklearn.ensemble import RandomForestClassifier
#     from sklearn.pipeline import Pipeline

#     descriptions = [d for d, s, p in TRAINING_DATA]
#     severities   = [s for d, s, p in TRAINING_DATA]
#     priorities   = [p for d, s, p in TRAINING_DATA]

#     def make_pipeline():
#         return Pipeline([
#             ('tfidf', TfidfVectorizer(
#                 ngram_range=(1, 2),
#                 max_features=500,
#                 stop_words='english'
#             )),
#             ('clf', RandomForestClassifier(
#                 n_estimators=100,
#                 random_state=42
#             ))
#         ])

#     sev_pipe = make_pipeline()
#     sev_pipe.fit(descriptions, severities)

#     pri_pipe = make_pipeline()
#     pri_pipe.fit(descriptions, priorities)

#     with open(SEV_MODEL_PATH, 'wb') as f:
#         pickle.dump(sev_pipe, f)
#     with open(PRI_MODEL_PATH, 'wb') as f:
#         pickle.dump(pri_pipe, f)

#     print("✅ ML models trained and saved")
#     return sev_pipe, pri_pipe


# def load_models():
#     with open(SEV_MODEL_PATH, 'rb') as f:
#         sev = pickle.load(f)
#     with open(PRI_MODEL_PATH, 'rb') as f:
#         pri = pickle.load(f)
#     return sev, pri


# def get_models():
#     if not os.path.exists(SEV_MODEL_PATH) or \
#        not os.path.exists(PRI_MODEL_PATH):
#         return train_and_save()
#     try:
#         return load_models()
#     except Exception:
#         return train_and_save()


# def predict_severity_priority(title: str, description: str) -> dict:
#     sev_model, pri_model = get_models()
#     text = f"{title} {description}".lower()

#     severity = sev_model.predict([text])[0]
#     priority = pri_model.predict([text])[0]

#     sev_conf = round(max(sev_model.predict_proba([text])[0]) * 100, 1)
#     pri_conf = round(max(pri_model.predict_proba([text])[0]) * 100, 1)

#     return {
#         "severity":      severity,
#         "priority":      priority,
#         "ml_confidence": f"Severity: {sev_conf}% | Priority: {pri_conf}%",
#         "method":        "ML (TF-IDF + Random Forest)"
#     }

"""
ML Service — loads trained models and predicts severity + priority.

Before using this, run:
  python train_models.py

Both models use TF-IDF + Random Forest trained on 50,000 bug reports.
"""

import os
import pickle

SEV_MODEL_PATH = "severity_model.pkl"
PRI_MODEL_PATH = "priority_model.pkl"

_sev_model = None
_pri_model = None


def _load_models():
    """Load both models from disk into memory."""
    global _sev_model, _pri_model

    if not os.path.exists(SEV_MODEL_PATH) or \
       not os.path.exists(PRI_MODEL_PATH):
        print("⚠️  ML models not found.")
        print("   Run: python train_models.py")
        return False

    with open(SEV_MODEL_PATH, 'rb') as f:
        _sev_model = pickle.load(f)
    with open(PRI_MODEL_PATH, 'rb') as f:
        _pri_model = pickle.load(f)

    print("✅ ML models loaded (Severity + Priority)")
    return True


# Load models when this module is imported
_load_models()


def predict_severity_priority(title: str,
                               description: str,
                               category: str = '') -> dict:
    """
    Predict severity and priority using trained ML models.

    Input:  title + description + category (same format as training)
    Output: severity, priority, confidence scores, method name

    Both models:
      Algorithm:  Random Forest (100 decision trees)
      Features:   TF-IDF vectorization (unigrams + bigrams, 5000 features)
      Dataset:    50,000 labeled bug reports
    """
    if _sev_model is None or _pri_model is None:
        # Fallback if models not trained yet
        return {
            "severity":      "Medium",
            "priority":      "Normal",
            "ml_confidence": "Models not trained — run python train_models.py",
            "method":        "Fallback (no models)"
        }

    # Combine inputs — same format used during training
    text = f"{title} {description} {category}".lower().strip()

    # Severity prediction + confidence
    severity  = _sev_model.predict([text])[0]
    sev_proba = _sev_model.predict_proba([text])[0]
    sev_conf  = round(max(sev_proba) * 100, 1)

    # Priority prediction + confidence
    priority  = _pri_model.predict([text])[0]
    pri_proba = _pri_model.predict_proba([text])[0]
    pri_conf  = round(max(pri_proba) * 100, 1)

    return {
        "severity":      severity,
        "priority":      priority,
        "ml_confidence": f"Severity: {sev_conf}% | Priority: {pri_conf}%",
        "method":        "ML — TF-IDF + Random Forest (50k bug dataset)"
    }