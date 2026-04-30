// import { useParams, useNavigate } from 'react-router-dom'
// import { useEffect, useState } from 'react'
// import { getBugById, deleteBug } from '../api/api'
// import SeverityBadge from '../components/SeverityBadge'

// export default function BugDetail() {
//   const { id } = useParams()
//   const navigate = useNavigate()
//   const [bug, setBug] = useState(null)

//   useEffect(() => {
//     getBugById(id).then(res => setBug(res.data))
//   }, [id])

//   const handleDelete = async () => {
//     if (confirm('Delete this bug report?')) {
//       await deleteBug(id)
//       navigate('/dashboard')
//     }
//   }

//   if (!bug) return <div className="text-center mt-20 text-gray-400">Loading...</div>

//   return (
//     <div className="max-w-2xl mx-auto mt-10 px-4">
//       <button onClick={() => navigate('/dashboard')} className="text-sm text-indigo-500 mb-4 inline-block hover:underline">
//         ← Back to Dashboard
//       </button>

//       <div className="bg-white shadow rounded-2xl p-6 space-y-5">
//         <div className="flex justify-between items-start">
//           <h1 className="text-xl font-bold text-gray-800">{bug.title}</h1>
//           <span className="text-xs text-gray-400">Bug #{bug.id}</span>
//         </div>

//         <div className="flex gap-2">
//           <SeverityBadge label={bug.severity} />
//           <SeverityBadge label={bug.priority} />
//         </div>

//         <div>
//           <p className="text-sm text-gray-500 font-semibold uppercase tracking-wide mb-1">Description</p>
//           <p className="text-gray-700 text-sm">{bug.description}</p>
//         </div>

//         <div className="grid grid-cols-3 gap-3 text-sm">
//           <div className="bg-gray-50 rounded-lg p-3">
//             <p className="text-gray-400 text-xs">Device</p>
//             <p className="font-medium">{bug.device}</p>
//           </div>
//           <div className="bg-gray-50 rounded-lg p-3">
//             <p className="text-gray-400 text-xs">OS</p>
//             <p className="font-medium">{bug.os}</p>
//           </div>
//           <div className="bg-gray-50 rounded-lg p-3">
//             <p className="text-gray-400 text-xs">Frequency</p>
//             <p className="font-medium">{bug.frequency}</p>
//           </div>
//         </div>

//         <div>
//           <p className="text-sm text-gray-500 font-semibold uppercase tracking-wide mb-1">💡 Fix Suggestion</p>
//           <p className="text-gray-700 text-sm bg-indigo-50 p-3 rounded-lg leading-relaxed">{bug.fix_suggestion}</p>
//         </div>

//         <div>
//           <p className="text-sm text-gray-500 font-semibold uppercase tracking-wide mb-1">🔍 Similar Past Bugs</p>
//           <p className="text-gray-700 text-sm bg-gray-50 p-3 rounded-lg whitespace-pre-wrap">{bug.similar_bugs}</p>
//         </div>

//         <div className="text-xs text-gray-400">
//           Submitted by: {bug.submitted_by} · {new Date(bug.created_at).toLocaleString()}
//         </div>

//         <button
//           onClick={handleDelete}
//           className="text-red-500 border border-red-300 hover:bg-red-50 px-4 py-2 rounded-lg text-sm transition"
//         >
//           🗑 Delete Bug Report
//         </button>
//       </div>
//     </div>
//   )
// }

// Add these imports at top of BugDetail.jsx
import { useState, useEffect } from 'react'
import { getBugById, deleteBug, pmReview, getDevelopers } from '../api/api'
import SeverityBadge from '../components/SeverityBadge'
import { useAuth } from '../context/AuthContext'
import { useParams, useNavigate } from 'react-router-dom'
// import { useEffect, useState } from 'react'
// import { getBugById, deleteBug } from '../api/api'
// import SeverityBadge from '../components/SeverityBadge'

// export default function BugDetail() {
//   const { id } = useParams()
//   const navigate = useNavigate()
//   const [bug, setBug] = useState(null)

//   useEffect(() => { getBugById(id).then(res => setBug(res.data)) }, [id])

//   const handleDelete = async () => {
//     if (confirm('Delete this bug report permanently?')) {
//       await deleteBug(id)
//       navigate('/dashboard')
//     }
//   }

//   if (!bug) return (
//     <div style={{ minHeight: '100vh', background: '#0f0f1a', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
//       <p style={{ color: '#475569' }}>Loading...</p>
//     </div>
//   )

//   return (
//     <div style={{
//       minHeight: 'calc(100vh - 65px)',
//       background: 'linear-gradient(135deg, #0f0f1a 0%, #1a1a2e 100%)',
//       padding: '40px 20px'
//     }}>
//       <div style={{ maxWidth: '680px', margin: '0 auto' }}>
//         <button
//           onClick={() => navigate('/dashboard')}
//           style={{
//             background: 'transparent', border: 'none',
//             color: '#6366f1', fontSize: '13px', cursor: 'pointer',
//             marginBottom: '20px', padding: '0', fontWeight: '600'
//           }}
//         >
//           ← Back to Dashboard
//         </button>

//         <div style={{
//           background: 'linear-gradient(135deg, rgba(26,26,46,0.95), rgba(15,15,30,0.98))',
//           border: '1px solid rgba(99,102,241,0.2)',
//           borderRadius: '20px', padding: '32px',
//           boxShadow: '0 0 60px rgba(99,102,241,0.08)'
//         }}>
//           <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
//             <h1 style={{ color: '#ffffff', fontSize: '20px', fontWeight: '700', flex: 1, marginRight: '12px' }}>
//               {bug.title}
//             </h1>
//             <span style={{ color: '#334155', fontSize: '12px', fontWeight: '600', whiteSpace: 'nowrap' }}>
//               Bug #{bug.id}
//             </span>
//           </div>

//           <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
//             <SeverityBadge label={bug.severity} />
//             <SeverityBadge label={bug.priority} />
//           </div>

//           {/* Description */}
//           <div style={{ marginBottom: '20px' }}>
//             <p style={{ color: '#475569', fontSize: '11px', fontWeight: '700', letterSpacing: '1px', marginBottom: '8px' }}>
//               DESCRIPTION
//             </p>
//             <p style={{ color: '#94a3b8', fontSize: '14px', lineHeight: '1.7' }}>{bug.description}</p>
//           </div>

//           {/* Meta */}
//           <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginBottom: '20px' }}>
//             {[['Device', bug.device], ['OS', bug.os], ['Frequency', bug.frequency]].map(([k, v]) => (
//               <div key={k} style={{
//                 background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)',
//                 borderRadius: '10px', padding: '12px'
//               }}>
//                 <p style={{ color: '#334155', fontSize: '10px', fontWeight: '700', letterSpacing: '0.8px', marginBottom: '4px' }}>{k}</p>
//                 <p style={{ color: '#94a3b8', fontSize: '13px', fontWeight: '500' }}>{v || '—'}</p>
//               </div>
//             ))}
//           </div>

//           {/* Fix Suggestion */}
//           <div style={{
//             background: 'rgba(99,102,241,0.08)', border: '1px solid rgba(99,102,241,0.2)',
//             borderRadius: '12px', padding: '16px', marginBottom: '16px'
//           }}>
//             <p style={{ color: '#818cf8', fontSize: '11px', fontWeight: '700', letterSpacing: '1px', marginBottom: '8px' }}>
//               💡 FIX SUGGESTION
//             </p>
//             <p style={{ color: '#cbd5e1', fontSize: '14px', lineHeight: '1.7' }}>{bug.fix_suggestion}</p>
//           </div>

//           {/* Similar Bugs */}
//           <div style={{
//             background: 'rgba(139,92,246,0.08)', border: '1px solid rgba(139,92,246,0.2)',
//             borderRadius: '12px', padding: '16px', marginBottom: '20px'
//           }}>
//             <p style={{ color: '#a78bfa', fontSize: '11px', fontWeight: '700', letterSpacing: '1px', marginBottom: '8px' }}>
//               🔍 SIMILAR PAST BUGS
//             </p>
//             <p style={{ color: '#94a3b8', fontSize: '14px', lineHeight: '1.7', whiteSpace: 'pre-wrap' }}>{bug.similar_bugs}</p>
//           </div>

//           {/* Footer */}
//           <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
//             <p style={{ color: '#334155', fontSize: '12px' }}>
//               👤 {bug.submitted_by} · {new Date(bug.created_at + 'Z').toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}
//             </p>
//             <button
//               onClick={handleDelete}
//               style={{
//                 background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)',
//                 color: '#f87171', borderRadius: '8px', padding: '8px 16px',
//                 fontSize: '13px', cursor: 'pointer', fontWeight: '600', transition: 'all 0.2s'
//               }}
//               onMouseOver={e => e.currentTarget.style.background = 'rgba(239,68,68,0.2)'}
//               onMouseOut={e => e.currentTarget.style.background = 'rgba(239,68,68,0.1)'}
//             >
//               🗑 Delete
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }

export default function BugDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const [bug, setBug] = useState(null)
  const [developers, setDevelopers] = useState([])
  const [pmNotes, setPmNotes] = useState('')
  const [assignTo, setAssignTo] = useState('')
  const [rejectReason, setRejectReason] = useState('')
  const [msg, setMsg] = useState('')

  useEffect(() => {
    getBugById(id).then(res => setBug(res.data))
    getDevelopers().then(res => {
      setDevelopers(res.data)
      if (res.data.length > 0) setAssignTo(res.data[0])
    })
  }, [id])

  const handlePMAction = async (action) => {
    await pmReview({
      bug_id: bug.id,
      pm_notes: pmNotes,
      assigned_to: assignTo,
      action,
      rejection_reason: rejectReason
    })
    setMsg(action === 'approve'
      ? `✅ Bug assigned to ${assignTo}`
      : '❌ Bug rejected and closed.')
    getBugById(id).then(res => setBug(res.data))
  }

  const handleDelete = async () => {
    if (confirm('Delete permanently?')) {
      await deleteBug(id)
      navigate('/dashboard')
    }
  }

  const statusColors = {
    open:        '#818cf8', confirmed: '#818cf8',
    assigned:    '#a78bfa', in_progress: '#facc15',
    fixed:       '#4ade80', retest: '#fb923c',
    closed:      '#94a3b8', reopened: '#f87171',
    rejected:    '#f87171'
  }

  if (!bug) return (
    <div style={{ minHeight: '100vh', background: '#0f0f1a',
      display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <p style={{ color: '#475569' }}>Loading...</p>
    </div>
  )

  const inputStyle = {
    width: '100%', padding: '10px 12px',
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '8px', color: '#fff',
    fontSize: '13px', outline: 'none', boxSizing: 'border-box'
  }

  return (
    <div style={{
      minHeight: 'calc(100vh - 65px)',
      background: 'linear-gradient(135deg, #0f0f1a 0%, #1a1a2e 100%)',
      padding: '40px 20px'
    }}>
      <div style={{ maxWidth: '720px', margin: '0 auto' }}>
        <button onClick={() => navigate('/dashboard')} style={{
          background: 'transparent', border: 'none',
          color: '#6366f1', fontSize: '13px', cursor: 'pointer',
          marginBottom: '20px', fontWeight: '600'
        }}>← Back to Dashboard</button>

        <div style={{
          background: 'linear-gradient(135deg, rgba(26,26,46,0.95), rgba(15,15,30,0.98))',
          border: '1px solid rgba(99,102,241,0.2)',
          borderRadius: '20px', padding: '28px'
        }}>
          {/* Application Info */}
          <div style={{
            background: 'rgba(99,102,241,0.08)',
            border: '1px solid rgba(99,102,241,0.15)',
            borderRadius: '10px', padding: '12px', marginBottom: '16px'
          }}>
            <p style={{ color: '#818cf8', fontSize: '11px',
              fontWeight: '700', marginBottom: '4px' }}>
              APPLICATION
            </p>
            <p style={{ color: '#e2e8f0', fontSize: '14px', fontWeight: '600' }}>
              📱 {bug.application_name} {bug.application_version}
              {bug.application_module && ` — ${bug.application_module}`}
            </p>
          </div>

          {/* Title + Status */}
          <div style={{ display: 'flex', justifyContent: 'space-between',
            alignItems: 'flex-start', marginBottom: '12px' }}>
            <h1 style={{ color: '#fff', fontSize: '20px',
              fontWeight: '700', flex: 1, marginRight: '12px' }}>
              {bug.title}
            </h1>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px' }}>
              <span style={{ color: '#334155', fontSize: '11px' }}>#{bug.id}</span>
              <span style={{
                background: 'rgba(0,0,0,0.3)',
                color: statusColors[bug.bug_status] || '#94a3b8',
                padding: '3px 10px', borderRadius: '20px',
                fontSize: '11px', fontWeight: '700'
              }}>
                {bug.bug_status?.toUpperCase()}
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
            <SeverityBadge label={bug.severity} />
            <SeverityBadge label={bug.priority} />
          </div>

          {/* User Complaint */}
          {bug.user_complaint && (
            <div style={{
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.06)',
              borderRadius: '10px', padding: '12px', marginBottom: '14px'
            }}>
              <p style={{ color: '#475569', fontSize: '11px',
                fontWeight: '700', marginBottom: '4px' }}>
                USER COMPLAINT (RAW)
              </p>
              <p style={{ color: '#64748b', fontSize: '13px',
                fontStyle: 'italic' }}>"{bug.user_complaint}"</p>
            </div>
          )}

          {/* Description */}
          <div style={{ marginBottom: '14px' }}>
            <p style={{ color: '#475569', fontSize: '11px',
              fontWeight: '700', marginBottom: '6px' }}>DESCRIPTION</p>
            <p style={{ color: '#94a3b8', fontSize: '14px', lineHeight: '1.7' }}>
              {bug.description}
            </p>
          </div>

          {/* Steps */}
          {bug.steps_to_reproduce && (
            <div style={{ marginBottom: '14px' }}>
              <p style={{ color: '#475569', fontSize: '11px',
                fontWeight: '700', marginBottom: '6px' }}>
                STEPS TO REPRODUCE
              </p>
              <p style={{ color: '#64748b', fontSize: '13px',
                whiteSpace: 'pre-wrap', lineHeight: '1.7' }}>
                {bug.steps_to_reproduce}
              </p>
            </div>
          )}

          {bug.error_log && (
            <div style={{ marginBottom: '14px' }}>
              <p style={{
                color: '#475569', fontSize: '11px',
                fontWeight: '700', marginBottom: '6px'
              }}>
                📋 ERROR LOG / STACK TRACE
              </p>
              <pre style={{
                background: 'rgba(0,0,0,0.4)',
                border: '1px solid rgba(99,102,241,0.2)',
                borderRadius: '8px', padding: '12px',
                color: '#94a3b8', fontSize: '12px',
                fontFamily: 'Courier New, monospace',
                whiteSpace: 'pre-wrap', lineHeight: '1.6',
                overflowX: 'auto', maxHeight: '200px',
                overflowY: 'auto'
              }}>
                {bug.error_log}
              </pre>
            </div>
          )}

          {/* Expected vs Actual */}
          {(bug.expected_behavior || bug.actual_behavior) && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr',
              gap: '12px', marginBottom: '14px' }}>
              <div style={{
                background: 'rgba(34,197,94,0.05)',
                border: '1px solid rgba(34,197,94,0.15)',
                borderRadius: '8px', padding: '10px'
              }}>
                <p style={{ color: '#4ade80', fontSize: '11px',
                  fontWeight: '700', marginBottom: '4px' }}>
                  EXPECTED
                </p>
                <p style={{ color: '#94a3b8', fontSize: '13px' }}>
                  {bug.expected_behavior}
                </p>
              </div>
              <div style={{
                background: 'rgba(239,68,68,0.05)',
                border: '1px solid rgba(239,68,68,0.15)',
                borderRadius: '8px', padding: '10px'
              }}>
                <p style={{ color: '#f87171', fontSize: '11px',
                  fontWeight: '700', marginBottom: '4px' }}>
                  ACTUAL
                </p>
                <p style={{ color: '#94a3b8', fontSize: '13px' }}>
                  {bug.actual_behavior}
                </p>
              </div>
            </div>
          )}

          {/* Meta */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)',
            gap: '10px', marginBottom: '16px' }}>
            {[['Device', bug.device], ['OS', bug.os], ['Frequency', bug.frequency]].map(([k, v]) => (
              <div key={k} style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.06)',
                borderRadius: '8px', padding: '10px'
              }}>
                <p style={{ color: '#334155', fontSize: '10px',
                  fontWeight: '700', marginBottom: '3px' }}>{k}</p>
                <p style={{ color: '#94a3b8', fontSize: '13px' }}>{v || '—'}</p>
              </div>
            ))}
          </div>

          {/* AI Analysis */}
          <div style={{
            background: 'rgba(99,102,241,0.08)',
            border: '1px solid rgba(99,102,241,0.2)',
            borderRadius: '10px', padding: '14px', marginBottom: '14px'
          }}>
            <p style={{ color: '#818cf8', fontSize: '11px',
              fontWeight: '700', marginBottom: '8px' }}>
              💡 AI FIX SUGGESTION
            </p>
            <p style={{ color: '#cbd5e1', fontSize: '13px', lineHeight: '1.7' }}>
              {bug.fix_suggestion}
            </p>
          </div>

          {/* Similar Bugs */}
          <div style={{
            background: 'rgba(139,92,246,0.08)',
            border: '1px solid rgba(139,92,246,0.2)',
            borderRadius: '10px', padding: '14px', marginBottom: '16px'
          }}>
            <p style={{ color: '#a78bfa', fontSize: '11px',
              fontWeight: '700', marginBottom: '8px' }}>
              🔍 SIMILAR PAST BUGS
            </p>
            <p style={{ color: '#94a3b8', fontSize: '13px',
              lineHeight: '1.7', whiteSpace: 'pre-wrap' }}>
              {bug.similar_bugs}
            </p>
          </div>

          {/* Developer fix info (if available) */}
          {bug.fix_description && (
            <div style={{
              background: 'rgba(34,197,94,0.08)',
              border: '1px solid rgba(34,197,94,0.2)',
              borderRadius: '10px', padding: '14px', marginBottom: '14px'
            }}>
              <p style={{ color: '#4ade80', fontSize: '11px',
                fontWeight: '700', marginBottom: '8px' }}>
                🔧 DEVELOPER FIX
              </p>
              <p style={{ color: '#94a3b8', fontSize: '13px', lineHeight: '1.7' }}>
                {bug.fix_description}
              </p>
              {bug.dev_notes && (
                <p style={{ color: '#64748b', fontSize: '12px', marginTop: '6px' }}>
                  Notes: {bug.dev_notes}
                </p>
              )}
            </div>
          )}

          {/* Retest result */}
          {bug.retest_result && (
            <div style={{
              background: bug.retest_result === 'pass'
                ? 'rgba(34,197,94,0.08)' : 'rgba(239,68,68,0.08)',
              border: bug.retest_result === 'pass'
                ? '1px solid rgba(34,197,94,0.2)' : '1px solid rgba(239,68,68,0.2)',
              borderRadius: '10px', padding: '14px', marginBottom: '14px'
            }}>
              <p style={{
                color: bug.retest_result === 'pass' ? '#4ade80' : '#f87171',
                fontSize: '11px', fontWeight: '700', marginBottom: '6px'
              }}>
                {bug.retest_result === 'pass' ? '✅ RETEST PASSED — BUG CLOSED' : '❌ RETEST FAILED — BUG REOPENED'}
              </p>
              <p style={{ color: '#94a3b8', fontSize: '13px' }}>
                {bug.retest_notes}
              </p>
              <p style={{ color: '#475569', fontSize: '11px', marginTop: '4px' }}>
                Tested by: {bug.retested_by}
              </p>
            </div>
          )}

          {/* PM REVIEW PANEL */}
          {user.role === 'project_manager' && bug.pm_reviewed === 'no'
            && bug.is_valid_bug === 'confirmed' && (
            <div style={{
              background: 'rgba(139,92,246,0.08)',
              border: '1px solid rgba(139,92,246,0.3)',
              borderRadius: '12px', padding: '16px', marginBottom: '16px'
            }}>
              <p style={{ color: '#a78bfa', fontSize: '12px',
                fontWeight: '700', marginBottom: '12px' }}>
                📋 PM REVIEW — Assign or Reject this bug
              </p>

              {msg && <p style={{ color: '#4ade80', fontSize: '13px',
                marginBottom: '10px' }}>{msg}</p>}

              <div style={{ marginBottom: '10px' }}>
                <label style={{ color: '#94a3b8', fontSize: '12px',
                  display: 'block', marginBottom: '4px' }}>
                  PM Notes
                </label>
                <textarea value={pmNotes} onChange={e => setPmNotes(e.target.value)}
                  placeholder="Add context or instructions for the developer..."
                  rows={2} style={{ ...inputStyle, resize: 'vertical' }} />
              </div>

              <div style={{ marginBottom: '12px' }}>
                <label style={{ color: '#94a3b8', fontSize: '12px',
                  display: 'block', marginBottom: '4px' }}>
                  Assign to Developer
                </label>
                <select value={assignTo} onChange={e => setAssignTo(e.target.value)}
                  style={{ ...inputStyle, cursor: 'pointer' }}>
                  {developers.map(d => (
                    <option key={d} style={{ background: '#1a1a2e' }}>{d}</option>
                  ))}
                </select>
              </div>

              <div style={{ display: 'flex', gap: '10px' }}>
                <button onClick={() => handlePMAction('reject')}
                  style={{
                    flex: 1, padding: '10px',
                    background: 'rgba(239,68,68,0.15)',
                    border: '1px solid rgba(239,68,68,0.3)',
                    borderRadius: '8px', color: '#f87171',
                    fontSize: '13px', fontWeight: '600', cursor: 'pointer'
                  }}>
                  ❌ Reject Bug
                </button>
                <button onClick={() => handlePMAction('approve')}
                  style={{
                    flex: 1, padding: '10px',
                    background: 'linear-gradient(135deg, #8b5cf6, #6366f1)',
                    border: 'none', borderRadius: '8px',
                    color: 'white', fontSize: '13px',
                    fontWeight: '600', cursor: 'pointer'
                  }}>
                  ✅ Approve & Assign to {assignTo}
                </button>
              </div>
            </div>
          )}

          {/* Footer */}
          <div style={{ display: 'flex', justifyContent: 'space-between',
            alignItems: 'center', marginTop: '8px' }}>
            <p style={{ color: '#334155', fontSize: '12px' }}>
              👤 {bug.submitted_by} · {new Date(bug.created_at + 'Z')
                .toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}
            </p>
            {user.role === 'project_manager' && (
              <button onClick={handleDelete} style={{
                background: 'rgba(239,68,68,0.1)',
                border: '1px solid rgba(239,68,68,0.3)',
                color: '#f87171', borderRadius: '8px',
                padding: '7px 14px', fontSize: '13px',
                cursor: 'pointer', fontWeight: '600'
              }}>
                🗑 Delete
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}