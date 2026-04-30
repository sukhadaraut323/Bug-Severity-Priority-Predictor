// import { useEffect, useState } from 'react'
// import { getDevBugs, devUpdate } from '../api/api'
// import { useAuth } from '../context/AuthContext'
// import SeverityBadge from '../components/SeverityBadge'

// const statusColors = {
//   assigned:    { bg: 'rgba(99,102,241,0.15)',  text: '#818cf8'  },
//   in_progress: { bg: 'rgba(234,179,8,0.15)',   text: '#facc15'  },
//   fixed:       { bg: 'rgba(34,197,94,0.15)',   text: '#4ade80'  },
//   retest:      { bg: 'rgba(249,115,22,0.15)',  text: '#fb923c'  },
//   closed:      { bg: 'rgba(100,116,139,0.15)', text: '#94a3b8'  },
//   reopened:    { bg: 'rgba(239,68,68,0.15)',   text: '#f87171'  },
// }

// export default function DevPortal() {
//   const { user } = useAuth()
//   const [bugs, setBugs] = useState([])
//   const [selected, setSelected] = useState(null)
//   const [devNotes, setDevNotes] = useState('')
//   const [fixDesc, setFixDesc] = useState('')
//   const [loading, setLoading] = useState(false)
//   const [msg, setMsg] = useState('')

//   useEffect(() => {
//     getDevBugs(user.username).then(r => setBugs(r.data))
//   }, [])

//   const handleUpdate = async (status) => {
//     if (!devNotes || !fixDesc) {
//       setMsg('Please fill in both notes and fix description.')
//       return
//     }
//     setLoading(true)
//     await devUpdate({
//       bug_id: selected.id,
//       dev_notes: devNotes,
//       fix_description: fixDesc,
//       status,
//       developer: user.username
//     })
//     setMsg(status === 'fixed'
//       ? '✅ Marked as fixed! Sent to tester for retest.'
//       : '✅ Marked as in progress.')
//     getDevBugs(user.username).then(r => setBugs(r.data))
//     setSelected(null)
//     setDevNotes('')
//     setFixDesc('')
//     setLoading(false)
//   }

//   const inputStyle = {
//     width: '100%', padding: '10px 12px',
//     background: 'rgba(255,255,255,0.05)',
//     border: '1px solid rgba(255,255,255,0.1)',
//     borderRadius: '8px', color: '#fff',
//     fontSize: '13px', outline: 'none', boxSizing: 'border-box',
//     resize: 'vertical'
//   }

//   return (
//     <div style={{
//       minHeight: 'calc(100vh - 65px)',
//       background: 'linear-gradient(135deg, #0f0f1a 0%, #1a1a2e 100%)',
//       padding: '40px 20px'
//     }}>
//       <div style={{ maxWidth: '960px', margin: '0 auto' }}>
//         <div style={{ marginBottom: '24px' }}>
//           <div style={{
//             display: 'inline-flex',
//             background: 'rgba(34,197,94,0.1)',
//             border: '1px solid rgba(34,197,94,0.2)',
//             borderRadius: '20px', padding: '4px 12px', marginBottom: '12px'
//           }}>
//             <span style={{ color: '#4ade80', fontSize: '12px', fontWeight: '600' }}>
//               DEVELOPER PORTAL
//             </span>
//           </div>
//           <h1 style={{ color: '#fff', fontSize: '26px', fontWeight: '800' }}>
//             💻 My Assigned Bugs
//           </h1>
//           <p style={{ color: '#64748b', fontSize: '14px' }}>
//             Bugs assigned to you by the Project Manager.
//           </p>
//         </div>

//         {msg && (
//           <div style={{
//             background: 'rgba(34,197,94,0.1)',
//             border: '1px solid rgba(34,197,94,0.3)',
//             borderRadius: '10px', padding: '12px', marginBottom: '16px'
//           }}>
//             <p style={{ color: '#4ade80', fontSize: '13px' }}>{msg}</p>
//           </div>
//         )}

//         {bugs.length === 0 ? (
//           <div style={{ textAlign: 'center', padding: '60px', color: '#334155' }}>
//             <p style={{ fontSize: '32px' }}>🎉</p>
//             <p>No bugs assigned to you yet.</p>
//           </div>
//         ) : (
//           <div style={{ display: 'grid', gap: '16px' }}>
//             {bugs.map(bug => (
//               <div key={bug.id} style={{
//                 background: 'linear-gradient(135deg, rgba(26,26,46,0.95), rgba(15,15,30,0.98))',
//                 border: '1px solid rgba(34,197,94,0.15)',
//                 borderRadius: '16px', padding: '20px'
//               }}>
//                 {/* Bug Header */}
//                 <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
//                   <div>
//                     <h3 style={{ color: '#fff', fontWeight: '700', fontSize: '15px', marginBottom: '4px' }}>
//                       {bug.title}
//                     </h3>
//                     <p style={{ color: '#475569', fontSize: '12px' }}>
//                       📱 {bug.application_name} {bug.application_version} — {bug.application_module}
//                     </p>
//                   </div>
//                   <span style={{
//                     background: statusColors[bug.bug_status]?.bg || 'rgba(100,116,139,0.15)',
//                     color: statusColors[bug.bug_status]?.text || '#94a3b8',
//                     padding: '4px 10px', borderRadius: '20px',
//                     fontSize: '11px', fontWeight: '700', height: 'fit-content'
//                   }}>
//                     {bug.bug_status?.toUpperCase()}
//                   </span>
//                 </div>

//                 <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
//                   <SeverityBadge label={bug.severity} />
//                   <SeverityBadge label={bug.priority} />
//                 </div>

//                 {/* PM Notes */}
//                 {bug.pm_notes && (
//                   <div style={{
//                     background: 'rgba(139,92,246,0.08)',
//                     border: '1px solid rgba(139,92,246,0.2)',
//                     borderRadius: '8px', padding: '10px', marginBottom: '12px'
//                   }}>
//                     <p style={{ color: '#a78bfa', fontSize: '11px', fontWeight: '700', marginBottom: '4px' }}>
//                       PM NOTES
//                     </p>
//                     <p style={{ color: '#94a3b8', fontSize: '13px' }}>{bug.pm_notes}</p>
//                   </div>
//                 )}

//                 {/* AI Fix Suggestion */}
//                 <div style={{
//                   background: 'rgba(99,102,241,0.08)',
//                   border: '1px solid rgba(99,102,241,0.2)',
//                   borderRadius: '8px', padding: '10px', marginBottom: '12px'
//                 }}>
//                   <p style={{ color: '#818cf8', fontSize: '11px', fontWeight: '700', marginBottom: '4px' }}>
//                     💡 AI FIX SUGGESTION
//                   </p>
//                   <p style={{ color: '#94a3b8', fontSize: '13px', lineHeight: '1.6' }}>
//                     {bug.fix_suggestion}
//                   </p>
//                 </div>

//                 {/* Steps */}
//                 {bug.steps_to_reproduce && (
//                   <div style={{ marginBottom: '12px' }}>
//                     <p style={{ color: '#475569', fontSize: '11px', fontWeight: '700', marginBottom: '4px' }}>
//                       STEPS TO REPRODUCE
//                     </p>
//                     <p style={{ color: '#64748b', fontSize: '13px', whiteSpace: 'pre-wrap' }}>
//                       {bug.steps_to_reproduce}
//                     </p>
//                   </div>
//                 )}

//                 {/* Update Panel */}
//                 {['assigned', 'in_progress', 'reopened'].includes(bug.bug_status) && (
//                   <div>
//                     {selected?.id === bug.id ? (
//                       <div style={{
//                         background: 'rgba(34,197,94,0.05)',
//                         border: '1px solid rgba(34,197,94,0.2)',
//                         borderRadius: '10px', padding: '16px', marginTop: '12px'
//                       }}>
//                         <div style={{ marginBottom: '10px' }}>
//                           <label style={{ color: '#94a3b8', fontSize: '12px',
//                             fontWeight: '600', display: 'block', marginBottom: '6px' }}>
//                             Developer Notes
//                           </label>
//                           <textarea value={devNotes}
//                             onChange={e => setDevNotes(e.target.value)}
//                             placeholder="What did you investigate? What did you find?"
//                             rows={2} style={inputStyle} />
//                         </div>
//                         <div style={{ marginBottom: '12px' }}>
//                           <label style={{ color: '#94a3b8', fontSize: '12px',
//                             fontWeight: '600', display: 'block', marginBottom: '6px' }}>
//                             Fix Description (what you changed)
//                           </label>
//                           <textarea value={fixDesc}
//                             onChange={e => setFixDesc(e.target.value)}
//                             placeholder="Describe exactly what you fixed and where in the code..."
//                             rows={3} style={inputStyle} />
//                         </div>
//                         <div style={{ display: 'flex', gap: '10px' }}>
//                           <button onClick={() => handleUpdate('in_progress')}
//                             disabled={loading}
//                             style={{
//                               flex: 1, padding: '10px',
//                               background: 'rgba(234,179,8,0.15)',
//                               border: '1px solid rgba(234,179,8,0.3)',
//                               borderRadius: '8px', color: '#facc15',
//                               fontSize: '13px', fontWeight: '600', cursor: 'pointer'
//                             }}>
//                             🔧 Save as In Progress
//                           </button>
//                           <button onClick={() => handleUpdate('fixed')}
//                             disabled={loading}
//                             style={{
//                               flex: 1, padding: '10px',
//                               background: 'linear-gradient(135deg, #22c55e, #10b981)',
//                               border: 'none', borderRadius: '8px',
//                               color: 'white', fontSize: '13px',
//                               fontWeight: '600', cursor: 'pointer'
//                             }}>
//                             ✅ Mark as Fixed → Send for Retest
//                           </button>
//                         </div>
//                         <button onClick={() => setSelected(null)}
//                           style={{
//                             width: '100%', marginTop: '8px', padding: '8px',
//                             background: 'transparent', border: 'none',
//                             color: '#475569', fontSize: '12px', cursor: 'pointer'
//                           }}>
//                           Cancel
//                         </button>
//                       </div>
//                     ) : (
//                       <button onClick={() => { setSelected(bug); setMsg('') }}
//                         style={{
//                           marginTop: '12px', padding: '10px 20px',
//                           background: 'rgba(34,197,94,0.1)',
//                           border: '1px solid rgba(34,197,94,0.3)',
//                           borderRadius: '8px', color: '#4ade80',
//                           fontSize: '13px', fontWeight: '600', cursor: 'pointer'
//                         }}>
//                         🔧 Update Fix Status
//                       </button>
//                     )}
//                   </div>
//                 )}
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   )
// }

import { useEffect, useState } from 'react'
import { getDevBugs, devUpdate } from '../api/api'
import { useAuth } from '../context/AuthContext'
import SeverityBadge from '../components/SeverityBadge'

const statusColors = {
  assigned:    { bg: 'rgba(99,102,241,0.15)',  text: '#818cf8'  },
  in_progress: { bg: 'rgba(234,179,8,0.15)',   text: '#facc15'  },
  fixed:       { bg: 'rgba(34,197,94,0.15)',   text: '#4ade80'  },
  retest:      { bg: 'rgba(249,115,22,0.15)',  text: '#fb923c'  },
  closed:      { bg: 'rgba(100,116,139,0.15)', text: '#94a3b8'  },
  reopened:    { bg: 'rgba(239,68,68,0.15)',   text: '#f87171'  },
}

export default function DevPortal() {
  const { user } = useAuth()
  const [bugs, setBugs] = useState([])
  const [selected, setSelected] = useState(null)
  const [devNotes, setDevNotes] = useState('')
  const [fixDesc, setFixDesc] = useState('')
  const [loading, setLoading] = useState(false)
  const [msg, setMsg] = useState('')

  useEffect(() => {
    getDevBugs(user.username).then(r => setBugs(r.data))
  }, [])

  const handleUpdate = async (status) => {
    if (!devNotes || !fixDesc) {
      setMsg('Please fill in both notes and fix description.')
      return
    }
    setLoading(true)
    await devUpdate({
      bug_id: selected.id,
      dev_notes: devNotes,
      fix_description: fixDesc,
      status,
      developer: user.username
    })
    setMsg(status === 'fixed'
      ? '✅ Marked as fixed! Sent to tester for retest.'
      : '✅ Marked as in progress.')
    getDevBugs(user.username).then(r => setBugs(r.data))
    setSelected(null)
    setDevNotes('')
    setFixDesc('')
    setLoading(false)
  }

  const inputStyle = {
    width: '100%', padding: '10px 12px',
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '8px', color: '#fff',
    fontSize: '13px', outline: 'none', boxSizing: 'border-box',
    resize: 'vertical'
  }

  return (
    <div style={{
      minHeight: 'calc(100vh - 65px)',
      background: 'linear-gradient(135deg, #0f0f1a 0%, #1a1a2e 100%)',
      padding: '40px 20px'
    }}>
      <div style={{ maxWidth: '960px', margin: '0 auto' }}>
        <div style={{ marginBottom: '24px' }}>
          <div style={{
            display: 'inline-flex',
            background: 'rgba(34,197,94,0.1)',
            border: '1px solid rgba(34,197,94,0.2)',
            borderRadius: '20px', padding: '4px 12px', marginBottom: '12px'
          }}>
            <span style={{ color: '#4ade80', fontSize: '12px', fontWeight: '600' }}>
              DEVELOPER PORTAL
            </span>
          </div>
          <h1 style={{ color: '#fff', fontSize: '26px', fontWeight: '800' }}>
            💻 My Assigned Bugs
          </h1>
          <p style={{ color: '#64748b', fontSize: '14px' }}>
            Bugs assigned to you by the Project Manager.
          </p>
        </div>

        {msg && (
          <div style={{
            background: 'rgba(34,197,94,0.1)',
            border: '1px solid rgba(34,197,94,0.3)',
            borderRadius: '10px', padding: '12px', marginBottom: '16px'
          }}>
            <p style={{ color: '#4ade80', fontSize: '13px' }}>{msg}</p>
          </div>
        )}

        {bugs.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px', color: '#334155' }}>
            <p style={{ fontSize: '32px' }}>🎉</p>
            <p>No bugs assigned to you yet.</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gap: '16px' }}>
            {bugs.map(bug => (
              <div key={bug.id} style={{
                background: 'linear-gradient(135deg, rgba(26,26,46,0.95), rgba(15,15,30,0.98))',
                border: '1px solid rgba(34,197,94,0.15)',
                borderRadius: '16px', padding: '20px'
              }}>
                {/* Bug Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                  <div>
                    <h3 style={{ color: '#fff', fontWeight: '700', fontSize: '15px', marginBottom: '4px' }}>
                      {bug.title}
                    </h3>
                    <p style={{ color: '#475569', fontSize: '12px' }}>
                      📱 {bug.application_name} {bug.application_version} — {bug.application_module}
                    </p>
                  </div>
                  <span style={{
                    background: statusColors[bug.bug_status]?.bg || 'rgba(100,116,139,0.15)',
                    color: statusColors[bug.bug_status]?.text || '#94a3b8',
                    padding: '4px 10px', borderRadius: '20px',
                    fontSize: '11px', fontWeight: '700', height: 'fit-content'
                  }}>
                    {bug.bug_status?.toUpperCase()}
                  </span>
                </div>

                <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
                  <SeverityBadge label={bug.severity} />
                  <SeverityBadge label={bug.priority} />
                </div>

                {/* PM Notes */}
                {bug.pm_notes && (
                  <div style={{
                    background: 'rgba(139,92,246,0.08)',
                    border: '1px solid rgba(139,92,246,0.2)',
                    borderRadius: '8px', padding: '10px', marginBottom: '12px'
                  }}>
                    <p style={{ color: '#a78bfa', fontSize: '11px', fontWeight: '700', marginBottom: '4px' }}>
                      PM NOTES
                    </p>
                    <p style={{ color: '#94a3b8', fontSize: '13px' }}>{bug.pm_notes}</p>
                  </div>
                )}

                {/* AI Fix Suggestion */}
                <div style={{
                  background: 'rgba(99,102,241,0.08)',
                  border: '1px solid rgba(99,102,241,0.2)',
                  borderRadius: '8px', padding: '10px', marginBottom: '12px'
                }}>
                  <p style={{ color: '#818cf8', fontSize: '11px', fontWeight: '700', marginBottom: '4px' }}>
                    💡 AI FIX SUGGESTION
                  </p>
                  <p style={{ color: '#94a3b8', fontSize: '13px', lineHeight: '1.6' }}>
                    {bug.fix_suggestion}
                  </p>
                </div>

                {/* Steps */}
                {bug.steps_to_reproduce && (
                  <div style={{ marginBottom: '12px' }}>
                    <p style={{ color: '#475569', fontSize: '11px', fontWeight: '700', marginBottom: '4px' }}>
                      STEPS TO REPRODUCE
                    </p>
                    <p style={{ color: '#64748b', fontSize: '13px', whiteSpace: 'pre-wrap' }}>
                      {bug.steps_to_reproduce}
                    </p>
                  </div>
                )}

                {bug.error_log && (
                  <div style={{
                    background: 'rgba(0,0,0,0.3)',
                    border: '1px solid rgba(99,102,241,0.15)',
                    borderRadius: '8px', padding: '12px',
                    marginBottom: '12px'
                  }}>
                    <p style={{
                      color: '#818cf8', fontSize: '11px',
                      fontWeight: '700', marginBottom: '6px'
                    }}>
                      📋 ERROR LOG
                    </p>
                    <pre style={{
                      color: '#64748b', fontSize: '11px',
                      fontFamily: 'Courier New, monospace',
                      whiteSpace: 'pre-wrap', margin: 0,
                      maxHeight: '150px', overflowY: 'auto'
                    }}>
                      {bug.error_log}
                    </pre>
                  </div>
                )}

                {/* Update Panel */}
                {['assigned', 'in_progress', 'reopened'].includes(bug.bug_status) && (
                  <div>
                    {selected?.id === bug.id ? (
                      <div style={{
                        background: 'rgba(34,197,94,0.05)',
                        border: '1px solid rgba(34,197,94,0.2)',
                        borderRadius: '10px', padding: '16px', marginTop: '12px'
                      }}>
                        <div style={{ marginBottom: '10px' }}>
                          <label style={{ color: '#94a3b8', fontSize: '12px',
                            fontWeight: '600', display: 'block', marginBottom: '6px' }}>
                            Developer Notes
                          </label>
                          <textarea value={devNotes}
                            onChange={e => setDevNotes(e.target.value)}
                            placeholder="What did you investigate? What did you find?"
                            rows={2} style={inputStyle} />
                        </div>
                        <div style={{ marginBottom: '12px' }}>
                          <label style={{ color: '#94a3b8', fontSize: '12px',
                            fontWeight: '600', display: 'block', marginBottom: '6px' }}>
                            Fix Description (what you changed)
                          </label>
                          <textarea value={fixDesc}
                            onChange={e => setFixDesc(e.target.value)}
                            placeholder="Describe exactly what you fixed and where in the code..."
                            rows={3} style={inputStyle} />
                        </div>
                        <div style={{ display: 'flex', gap: '10px' }}>
                          <button onClick={() => handleUpdate('in_progress')}
                            disabled={loading}
                            style={{
                              flex: 1, padding: '10px',
                              background: 'rgba(234,179,8,0.15)',
                              border: '1px solid rgba(234,179,8,0.3)',
                              borderRadius: '8px', color: '#facc15',
                              fontSize: '13px', fontWeight: '600', cursor: 'pointer'
                            }}>
                            🔧 Save as In Progress
                          </button>
                          <button onClick={() => handleUpdate('fixed')}
                            disabled={loading}
                            style={{
                              flex: 1, padding: '10px',
                              background: 'linear-gradient(135deg, #22c55e, #10b981)',
                              border: 'none', borderRadius: '8px',
                              color: 'white', fontSize: '13px',
                              fontWeight: '600', cursor: 'pointer'
                            }}>
                            ✅ Mark as Fixed → Send for Retest
                          </button>
                        </div>
                        <button onClick={() => setSelected(null)}
                          style={{
                            width: '100%', marginTop: '8px', padding: '8px',
                            background: 'transparent', border: 'none',
                            color: '#475569', fontSize: '12px', cursor: 'pointer'
                          }}>
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button onClick={() => { setSelected(bug); setMsg('') }}
                        style={{
                          marginTop: '12px', padding: '10px 20px',
                          background: 'rgba(34,197,94,0.1)',
                          border: '1px solid rgba(34,197,94,0.3)',
                          borderRadius: '8px', color: '#4ade80',
                          fontSize: '13px', fontWeight: '600', cursor: 'pointer'
                        }}>
                        🔧 Update Fix Status
                      </button>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}