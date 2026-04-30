// import { useLocation, useNavigate, useParams } from 'react-router-dom'
// import { useEffect, useState } from 'react'
// import { getBugById } from '../api/api'
// import SeverityBadge from '../components/SeverityBadge'

// export default function BugResult() {
//   const { id } = useParams()
//   const location = useLocation()
//   const navigate = useNavigate()
//   const [bug, setBug] = useState(location.state || null)

//   useEffect(() => {
//     if (!bug) {
//       getBugById(id).then(res => setBug(res.data)).catch(() => {})
//     }
//   }, [])

//   if (!bug) return <div className="text-center mt-20 text-gray-500">Loading...</div>

//   return (
//     <div className="max-w-2xl mx-auto mt-10 px-4">
//       <h1 className="text-2xl font-bold text-gray-800 mb-1">✅ Bug Analysis Result</h1>
//       <p className="text-sm text-gray-500 mb-6">Here's what the AI found about your bug report.</p>

//       <div className="bg-white shadow rounded-2xl p-6 space-y-5">
//         <div className="flex gap-3 items-center">
//           <SeverityBadge label={bug.severity} />
//           <SeverityBadge label={bug.priority} />
//         </div>

//         <div>
//           <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-1">Severity</h2>
//           <p className="text-2xl font-bold text-gray-800">{bug.severity}</p>
//         </div>

//         <div>
//           <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-1">Priority</h2>
//           <p className="text-2xl font-bold text-gray-800">{bug.priority}</p>
//         </div>

//         <div>
//           <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-1">💡 Fix Suggestion</h2>
//           <p className="text-gray-700 text-sm leading-relaxed bg-indigo-50 p-3 rounded-lg">
//             {bug.fix_suggestion}
//           </p>
//         </div>

//         <div>
//           <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-1">🔍 Similar Past Bugs</h2>
//           <p className="text-gray-700 text-sm leading-relaxed bg-gray-50 p-3 rounded-lg whitespace-pre-wrap">
//             {bug.similar_bugs || 'No similar bugs found.'}
//           </p>
//         </div>
//       </div>

//       <button
//         onClick={() => navigate('/submit')}
//         className="mt-6 w-full border border-indigo-400 text-indigo-600 hover:bg-indigo-50 py-2 rounded-lg text-sm font-semibold transition"
//       >
//         + Submit Another Bug
//       </button>
//     </div>
//   )
// }

import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { getBugById } from '../api/api'

const severityColors = {
  Critical: { bg: 'rgba(239,68,68,0.15)', border: 'rgba(239,68,68,0.4)', text: '#f87171', glow: 'rgba(239,68,68,0.2)' },
  High:     { bg: 'rgba(249,115,22,0.15)', border: 'rgba(249,115,22,0.4)', text: '#fb923c', glow: 'rgba(249,115,22,0.2)' },
  Medium:   { bg: 'rgba(234,179,8,0.15)',  border: 'rgba(234,179,8,0.4)',  text: '#facc15', glow: 'rgba(234,179,8,0.2)'  },
  Low:      { bg: 'rgba(34,197,94,0.15)',  border: 'rgba(34,197,94,0.4)',  text: '#4ade80', glow: 'rgba(34,197,94,0.2)'  },
  Urgent:   { bg: 'rgba(239,68,68,0.15)', border: 'rgba(239,68,68,0.4)', text: '#f87171', glow: 'rgba(239,68,68,0.2)' },
  Normal:   { bg: 'rgba(99,102,241,0.15)', border: 'rgba(99,102,241,0.4)', text: '#818cf8', glow: 'rgba(99,102,241,0.2)' },
}

function BigBadge({ label, type }) {
  const c = severityColors[label] || severityColors['Normal']
  return (
    <div style={{
      background: c.bg, border: `1px solid ${c.border}`,
      borderRadius: '16px', padding: '20px 24px', flex: 1,
      boxShadow: `0 0 30px ${c.glow}`
    }}>
      <p style={{ color: '#64748b', fontSize: '11px', fontWeight: '700', letterSpacing: '1px', marginBottom: '6px' }}>
        {type}
      </p>
      <p style={{ color: c.text, fontSize: '26px', fontWeight: '800' }}>{label}</p>
    </div>
  )
}

export default function BugResult() {
  const { id } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const [bug, setBug] = useState(location.state || null)

  useEffect(() => {
    if (!bug) getBugById(id).then(res => setBug(res.data)).catch(() => {})
  }, [])

  if (!bug) return (
    <div style={{ minHeight: '100vh', background: '#0f0f1a', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <p style={{ color: '#475569' }}>Loading result...</p>
    </div>
  )

  return (
    <div style={{
      minHeight: 'calc(100vh - 65px)',
      background: 'linear-gradient(135deg, #0f0f1a 0%, #1a1a2e 100%)',
      padding: '40px 20px'
    }}>
      <div style={{ maxWidth: '680px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ marginBottom: '24px' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.3)',
            borderRadius: '20px', padding: '4px 14px', marginBottom: '12px'
          }}>
            <span style={{ color: '#4ade80', fontSize: '12px', fontWeight: '600' }}>✓ ANALYSIS COMPLETE</span>
          </div>
          <h1 style={{ color: '#ffffff', fontSize: '28px', fontWeight: '800', marginBottom: '6px' }}>
            Bug Analysis Result
          </h1>
          <p style={{ color: '#64748b', fontSize: '14px' }}>
            AI has analyzed your bug report. Here's what it found.
          </p>
        </div>

        {/* Severity + Priority Cards */}
        <div style={{ display: 'flex', gap: '16px', marginBottom: '20px' }}>
          <BigBadge label={bug.severity} type="SEVERITY" />
          <BigBadge label={bug.priority} type="PRIORITY" />
        </div>

        {/* Fix Suggestion */}
        <div style={{
          background: 'linear-gradient(135deg, rgba(26,26,46,0.95), rgba(15,15,30,0.98))',
          border: '1px solid rgba(99,102,241,0.2)',
          borderRadius: '16px', padding: '24px', marginBottom: '16px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
            <span style={{ fontSize: '18px' }}>💡</span>
            <span style={{ color: '#818cf8', fontSize: '12px', fontWeight: '700', letterSpacing: '1px' }}>
              FIX SUGGESTION
            </span>
          </div>
          <p style={{ color: '#cbd5e1', fontSize: '14px', lineHeight: '1.7' }}>
            {bug.fix_suggestion}
          </p>
        </div>

        {/* Similar Bugs */}
        <div style={{
          background: 'linear-gradient(135deg, rgba(26,26,46,0.95), rgba(15,15,30,0.98))',
          border: '1px solid rgba(139,92,246,0.2)',
          borderRadius: '16px', padding: '24px', marginBottom: '24px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
            <span style={{ fontSize: '18px' }}>🔍</span>
            <span style={{ color: '#a78bfa', fontSize: '12px', fontWeight: '700', letterSpacing: '1px' }}>
              SIMILAR PAST BUGS
            </span>
          </div>
          <p style={{ color: '#94a3b8', fontSize: '14px', lineHeight: '1.7', whiteSpace: 'pre-wrap' }}>
            {bug.similar_bugs || 'No similar bugs found in history.'}
          </p>
        </div>

        {/* Action */}
        <button
          onClick={() => navigate('/submit')}
          style={{
            width: '100%', padding: '14px',
            background: 'transparent',
            border: '1px solid rgba(99,102,241,0.4)',
            borderRadius: '12px', color: '#818cf8',
            fontSize: '14px', fontWeight: '600', cursor: 'pointer',
            transition: 'all 0.2s'
          }}
          onMouseOver={e => e.currentTarget.style.background = 'rgba(99,102,241,0.1)'}
          onMouseOut={e => e.currentTarget.style.background = 'transparent'}
        >
          + Submit Another Bug
        </button>
      </div>
    </div>
  )
}