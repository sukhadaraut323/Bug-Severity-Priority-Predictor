import { useEffect, useState } from 'react'
import { getRetestQueue, retestBug } from '../api/api'
import { useAuth } from '../context/AuthContext'
import SeverityBadge from '../components/SeverityBadge'

export default function RetestPortal() {
  const { user } = useAuth()
  const [bugs, setBugs] = useState([])
  const [selected, setSelected] = useState(null)
  const [retestNotes, setRetestNotes] = useState('')
  const [loading, setLoading] = useState(false)
  const [msg, setMsg] = useState('')

  useEffect(() => {
    getRetestQueue().then(r => setBugs(r.data))
  }, [])

  const handleRetest = async (result) => {
    if (!retestNotes) { setMsg('Please add retest notes.'); return }
    setLoading(true)
    await retestBug({
      bug_id: selected.id,
      retest_result: result,
      retest_notes: retestNotes,
      retested_by: user.username
    })
    setMsg(result === 'pass'
      ? '✅ Bug verified and CLOSED permanently!'
      : '🔁 Fix failed — Bug REOPENED and sent back to developer.')
    getRetestQueue().then(r => setBugs(r.data))
    setSelected(null)
    setRetestNotes('')
    setLoading(false)
  }

  return (
    <div style={{
      minHeight: 'calc(100vh - 65px)',
      background: 'linear-gradient(135deg, #0f0f1a 0%, #1a1a2e 100%)',
      padding: '40px 20px'
    }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <div style={{ marginBottom: '24px' }}>
          <div style={{
            display: 'inline-flex',
            background: 'rgba(249,115,22,0.1)',
            border: '1px solid rgba(249,115,22,0.2)',
            borderRadius: '20px', padding: '4px 12px', marginBottom: '12px'
          }}>
            <span style={{ color: '#fb923c', fontSize: '12px', fontWeight: '600' }}>
              RETEST QUEUE
            </span>
          </div>
          <h1 style={{ color: '#fff', fontSize: '26px', fontWeight: '800' }}>
            🔁 Bugs Waiting for Retest
          </h1>
          <p style={{ color: '#64748b', fontSize: '14px' }}>
            Developer has marked these as fixed. Verify the fix and close or reopen.
          </p>
        </div>

        {msg && (
          <div style={{
            background: msg.includes('CLOSED')
              ? 'rgba(34,197,94,0.1)' : 'rgba(239,68,68,0.1)',
            border: msg.includes('CLOSED')
              ? '1px solid rgba(34,197,94,0.3)' : '1px solid rgba(239,68,68,0.3)',
            borderRadius: '10px', padding: '12px', marginBottom: '16px'
          }}>
            <p style={{
              color: msg.includes('CLOSED') ? '#4ade80' : '#f87171',
              fontSize: '13px'
            }}>{msg}</p>
          </div>
        )}

        {bugs.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px', color: '#334155' }}>
            <p style={{ fontSize: '32px' }}>✅</p>
            <p>No bugs waiting for retest right now.</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gap: '16px' }}>
            {bugs.map(bug => (
              <div key={bug.id} style={{
                background: 'linear-gradient(135deg, rgba(26,26,46,0.95), rgba(15,15,30,0.98))',
                border: '1px solid rgba(249,115,22,0.2)',
                borderRadius: '16px', padding: '20px'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                  <div>
                    <h3 style={{ color: '#fff', fontWeight: '700', fontSize: '15px' }}>
                      {bug.title}
                    </h3>
                    <p style={{ color: '#475569', fontSize: '12px', marginTop: '2px' }}>
                      📱 {bug.application_name} — Assigned to: {bug.assigned_to}
                    </p>
                  </div>
                  <span style={{
                    background: 'rgba(249,115,22,0.15)',
                    color: '#fb923c', padding: '4px 10px',
                    borderRadius: '20px', fontSize: '11px',
                    fontWeight: '700', height: 'fit-content'
                  }}>
                    AWAITING RETEST
                  </span>
                </div>

                <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
                  <SeverityBadge label={bug.severity} />
                  <SeverityBadge label={bug.priority} />
                </div>

                {/* Developer's Fix */}
                <div style={{
                  background: 'rgba(34,197,94,0.08)',
                  border: '1px solid rgba(34,197,94,0.2)',
                  borderRadius: '8px', padding: '10px', marginBottom: '12px'
                }}>
                  <p style={{ color: '#4ade80', fontSize: '11px',
                    fontWeight: '700', marginBottom: '4px' }}>
                    🔧 DEVELOPER'S FIX
                  </p>
                  <p style={{ color: '#94a3b8', fontSize: '13px', lineHeight: '1.6' }}>
                    {bug.fix_description || 'No fix description provided.'}
                  </p>
                  {bug.dev_notes && (
                    <p style={{ color: '#64748b', fontSize: '12px', marginTop: '6px' }}>
                      Dev Notes: {bug.dev_notes}
                    </p>
                  )}
                </div>

                {/* Steps to reproduce for reference */}
                {bug.steps_to_reproduce && (
                  <div style={{
                    background: 'rgba(255,255,255,0.02)',
                    border: '1px solid rgba(255,255,255,0.06)',
                    borderRadius: '8px', padding: '10px', marginBottom: '12px'
                  }}>
                    <p style={{ color: '#475569', fontSize: '11px',
                      fontWeight: '700', marginBottom: '4px' }}>
                      ORIGINAL STEPS TO REPRODUCE
                    </p>
                    <p style={{ color: '#64748b', fontSize: '13px', whiteSpace: 'pre-wrap' }}>
                      {bug.steps_to_reproduce}
                    </p>
                  </div>
                )}

                {/* Retest Panel */}
                {selected?.id === bug.id ? (
                  <div style={{
                    background: 'rgba(249,115,22,0.05)',
                    border: '1px solid rgba(249,115,22,0.2)',
                    borderRadius: '10px', padding: '16px', marginTop: '12px'
                  }}>
                    <div style={{ marginBottom: '12px' }}>
                      <label style={{ color: '#94a3b8', fontSize: '12px',
                        fontWeight: '600', display: 'block', marginBottom: '6px' }}>
                        Retest Notes (what you tested, what happened)
                      </label>
                      <textarea value={retestNotes}
                        onChange={e => setRetestNotes(e.target.value)}
                        placeholder="Followed original steps to reproduce. Result: ..."
                        rows={3}
                        style={{
                          width: '100%', padding: '10px 12px',
                          background: 'rgba(255,255,255,0.05)',
                          border: '1px solid rgba(255,255,255,0.1)',
                          borderRadius: '8px', color: '#fff',
                          fontSize: '13px', outline: 'none',
                          boxSizing: 'border-box', resize: 'vertical'
                        }} />
                    </div>
                    <div style={{ display: 'flex', gap: '10px' }}>
                      <button onClick={() => handleRetest('fail')}
                        disabled={loading}
                        style={{
                          flex: 1, padding: '12px',
                          background: 'rgba(239,68,68,0.15)',
                          border: '1px solid rgba(239,68,68,0.3)',
                          borderRadius: '8px', color: '#f87171',
                          fontSize: '13px', fontWeight: '700', cursor: 'pointer'
                        }}>
                        ❌ Fail — Reopen Bug
                      </button>
                      <button onClick={() => handleRetest('pass')}
                        disabled={loading}
                        style={{
                          flex: 1, padding: '12px',
                          background: 'linear-gradient(135deg, #22c55e, #10b981)',
                          border: 'none', borderRadius: '8px',
                          color: 'white', fontSize: '13px',
                          fontWeight: '700', cursor: 'pointer'
                        }}>
                        ✅ Pass — Close Bug Forever
                      </button>
                    </div>
                    <button onClick={() => setSelected(null)} style={{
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
                      marginTop: '4px', padding: '10px 20px',
                      background: 'rgba(249,115,22,0.1)',
                      border: '1px solid rgba(249,115,22,0.3)',
                      borderRadius: '8px', color: '#fb923c',
                      fontSize: '13px', fontWeight: '600', cursor: 'pointer'
                    }}>
                    🔁 Start Retest
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}