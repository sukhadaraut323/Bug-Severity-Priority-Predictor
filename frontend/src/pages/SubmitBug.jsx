// import { useState } from 'react'
// import { useNavigate } from 'react-router-dom'
// import { submitBug } from '../api/api'
// import { useAuth } from '../context/AuthContext'

// const frequencyOptions = ['Once', 'Occasionally', 'Often', 'Always']
// const osOptions = ['Windows', 'macOS', 'Linux', 'Android', 'iOS', 'Other']

// export default function SubmitBug() {
//   const { user } = useAuth()
//   const navigate = useNavigate()
//   const [loading, setLoading] = useState(false)
//   const [error, setError] = useState('')
//   const [form, setForm] = useState({
//     title: '',
//     description: '',
//     device: '',
//     os: 'Windows',
//     frequency: 'Occasionally'
//   })

//   const handleSubmit = async (e) => {
//     e.preventDefault()
//     setLoading(true)
//     setError('')
//     try {
//       const res = await submitBug({ ...form, submitted_by: user.username })
//       navigate(`/result/${res.data.id}`, { state: res.data })
//     } catch (err) {
//       setError('Failed to submit bug. Is the backend running?')
//     } finally {
//       setLoading(false)
//     }
//   }

//   return (
//     <div className="max-w-2xl mx-auto mt-10 px-4">
//       <h1 className="text-2xl font-bold text-gray-800 mb-1">🐛 Submit a Bug Report</h1>
//       <p className="text-sm text-gray-500 mb-6">
//         Describe the bug and our AI will analyze severity, priority, and suggest a fix.
//       </p>

//       <form onSubmit={handleSubmit} className="bg-white shadow rounded-2xl p-6 space-y-5">
//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-1">Bug Title *</label>
//           <input
//             value={form.title}
//             onChange={e => setForm({ ...form, title: e.target.value })}
//             className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
//             placeholder="Short, clear title of the bug"
//             required
//           />
//         </div>

//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
//           <textarea
//             value={form.description}
//             onChange={e => setForm({ ...form, description: e.target.value })}
//             className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 h-32 resize-none"
//             placeholder="Describe what happened, expected vs actual behavior..."
//             required
//           />
//         </div>

//         <div className="grid grid-cols-2 gap-4">
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">Device</label>
//             <input
//               value={form.device}
//               onChange={e => setForm({ ...form, device: e.target.value })}
//               className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
//               placeholder="e.g. iPhone 14, Dell XPS"
//             />
//           </div>
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">Operating System</label>
//             <select
//               value={form.os}
//               onChange={e => setForm({ ...form, os: e.target.value })}
//               className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
//             >
//               {osOptions.map(o => <option key={o}>{o}</option>)}
//             </select>
//           </div>
//         </div>

//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-1">How often does this occur?</label>
//           <div className="flex gap-2 flex-wrap">
//             {frequencyOptions.map(f => (
//               <button
//                 type="button"
//                 key={f}
//                 onClick={() => setForm({ ...form, frequency: f })}
//                 className={`px-4 py-1.5 rounded-full text-sm border transition ${
//                   form.frequency === f
//                     ? 'bg-indigo-600 text-white border-indigo-600'
//                     : 'bg-white text-gray-600 border-gray-300 hover:border-indigo-400'
//                 }`}
//               >
//                 {f}
//               </button>
//             ))}
//           </div>
//         </div>

//         {error && <p className="text-red-500 text-sm">{error}</p>}

//         <button
//           type="submit"
//           disabled={loading}
//           className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2.5 rounded-lg font-semibold transition"
//         >
//           {loading ? '🤖 Analyzing with AI... (may take 30s)' : '🚀 Submit & Analyze Bug'}
//         </button>
//       </form>
//     </div>
//   )
// }

// import { useState } from 'react'
// import { useNavigate } from 'react-router-dom'
// import { submitBug } from '../api/api'
// import { useAuth } from '../context/AuthContext'

// const frequencyOptions = ['Once', 'Occasionally', 'Often', 'Always']
// const osOptions = ['Windows', 'macOS', 'Linux', 'Android', 'iOS', 'Other']

// const inputStyle = {
//   width: '100%', padding: '12px 14px',
//   background: 'rgba(255,255,255,0.05)',
//   border: '1px solid rgba(255,255,255,0.1)',
//   borderRadius: '10px', color: '#ffffff',
//   fontSize: '14px', outline: 'none',
//   boxSizing: 'border-box', transition: 'border 0.2s'
// }

// const labelStyle = {
//   color: '#94a3b8', fontSize: '13px',
//   fontWeight: '500', display: 'block', marginBottom: '6px'
// }

// export default function SubmitBug() {
//   const { user } = useAuth()
//   const navigate = useNavigate()
//   const [loading, setLoading] = useState(false)
//   const [error, setError] = useState('')
//   const [form, setForm] = useState({
//     title: '', description: '',
//     device: '', os: 'Windows', frequency: 'Occasionally'
//   })

//   const handleSubmit = async (e) => {
//     e.preventDefault()
//     setLoading(true)
//     setError('')
//     try {
//       const res = await submitBug({ ...form, submitted_by: user.username })
//       navigate(`/result/${res.data.id}`, { state: res.data })
//     } catch {
//       setError('Failed to submit. Is the backend running on port 8000?')
//     } finally {
//       setLoading(false)
//     }
//   }

//   return (
//     <div style={{
//       minHeight: 'calc(100vh - 65px)',
//       background: 'linear-gradient(135deg, #0f0f1a 0%, #1a1a2e 100%)',
//       padding: '40px 20px'
//     }}>
//       <div style={{ maxWidth: '680px', margin: '0 auto' }}>
//         {/* Header */}
//         <div style={{ marginBottom: '28px' }}>
//           <div style={{
//             display: 'inline-flex', alignItems: 'center', gap: '8px',
//             background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.2)',
//             borderRadius: '20px', padding: '4px 12px', marginBottom: '12px'
//           }}>
//             <span style={{ color: '#818cf8', fontSize: '12px', fontWeight: '600' }}>TESTER PORTAL</span>
//           </div>
//           <h1 style={{ color: '#ffffff', fontSize: '28px', fontWeight: '800', marginBottom: '6px' }}>
//             🐛 Submit a Bug Report
//           </h1>
//           <p style={{ color: '#64748b', fontSize: '14px' }}>
//             Describe the bug and our AI will analyze severity, priority, and suggest a fix instantly.
//           </p>
//         </div>

//         {/* Form Card */}
//         <div style={{
//           background: 'linear-gradient(135deg, rgba(26,26,46,0.95), rgba(15,15,30,0.98))',
//           border: '1px solid rgba(99,102,241,0.2)',
//           borderRadius: '20px', padding: '32px',
//           boxShadow: '0 0 60px rgba(99,102,241,0.08)'
//         }}>
//           <form onSubmit={handleSubmit}>
//             {/* Title */}
//             <div style={{ marginBottom: '20px' }}>
//               <label style={labelStyle}>Bug Title *</label>
//               <input
//                 value={form.title}
//                 onChange={e => setForm({ ...form, title: e.target.value })}
//                 placeholder="Short, clear title of the bug"
//                 required
//                 style={inputStyle}
//                 onFocus={e => e.target.style.border = '1px solid #6366f1'}
//                 onBlur={e => e.target.style.border = '1px solid rgba(255,255,255,0.1)'}
//               />
//             </div>

//             {/* Description */}
//             <div style={{ marginBottom: '20px' }}>
//               <label style={labelStyle}>Description *</label>
//               <textarea
//                 value={form.description}
//                 onChange={e => setForm({ ...form, description: e.target.value })}
//                 placeholder="Describe what happened, steps to reproduce, expected vs actual behavior..."
//                 required
//                 rows={5}
//                 style={{ ...inputStyle, resize: 'vertical' }}
//                 onFocus={e => e.target.style.border = '1px solid #6366f1'}
//                 onBlur={e => e.target.style.border = '1px solid rgba(255,255,255,0.1)'}
//               />
//             </div>

//             {/* Device + OS */}
//             <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px' }}>
//               <div>
//                 <label style={labelStyle}>Device</label>
//                 <input
//                   value={form.device}
//                   onChange={e => setForm({ ...form, device: e.target.value })}
//                   placeholder="e.g. Dell XPS, iPhone 14"
//                   style={inputStyle}
//                   onFocus={e => e.target.style.border = '1px solid #6366f1'}
//                   onBlur={e => e.target.style.border = '1px solid rgba(255,255,255,0.1)'}
//                 />
//               </div>
//               <div>
//                 <label style={labelStyle}>Operating System</label>
//                 <select
//                   value={form.os}
//                   onChange={e => setForm({ ...form, os: e.target.value })}
//                   style={{ ...inputStyle, cursor: 'pointer' }}
//                   onFocus={e => e.target.style.border = '1px solid #6366f1'}
//                   onBlur={e => e.target.style.border = '1px solid rgba(255,255,255,0.1)'}
//                 >
//                   {osOptions.map(o => <option key={o} style={{ background: '#1a1a2e' }}>{o}</option>)}
//                 </select>
//               </div>
//             </div>

//             {/* Frequency */}
//             <div style={{ marginBottom: '28px' }}>
//               <label style={labelStyle}>How often does this occur?</label>
//               <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
//                 {frequencyOptions.map(f => (
//                   <button
//                     type="button"
//                     key={f}
//                     onClick={() => setForm({ ...form, frequency: f })}
//                     style={{
//                       padding: '8px 18px',
//                       borderRadius: '20px', fontSize: '13px', fontWeight: '500',
//                       cursor: 'pointer', transition: 'all 0.2s',
//                       background: form.frequency === f
//                         ? 'linear-gradient(135deg, #6366f1, #8b5cf6)'
//                         : 'rgba(255,255,255,0.05)',
//                       border: form.frequency === f
//                         ? '1px solid #6366f1'
//                         : '1px solid rgba(255,255,255,0.1)',
//                       color: form.frequency === f ? '#ffffff' : '#94a3b8'
//                     }}
//                   >
//                     {f}
//                   </button>
//                 ))}
//               </div>
//             </div>

//             {error && (
//               <div style={{
//                 background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)',
//                 borderRadius: '8px', padding: '12px', marginBottom: '16px'
//               }}>
//                 <p style={{ color: '#f87171', fontSize: '13px' }}>⚠️ {error}</p>
//               </div>
//             )}

//             {loading && (
//               <div style={{
//                 background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.3)',
//                 borderRadius: '12px', padding: '16px', marginBottom: '16px', textAlign: 'center'
//               }}>
//                 <div style={{ color: '#818cf8', fontSize: '14px', fontWeight: '500' }}>
//                   🤖 AI is analyzing your bug...
//                 </div>
//                 <div style={{ color: '#475569', fontSize: '12px', marginTop: '4px' }}>
//                   This may take 15–40 seconds. Please wait.
//                 </div>
//               </div>
//             )}

//             <button
//               type="submit"
//               disabled={loading}
//               style={{
//                 width: '100%', padding: '14px',
//                 background: loading
//                   ? 'rgba(99,102,241,0.3)'
//                   : 'linear-gradient(135deg, #6366f1, #8b5cf6)',
//                 border: 'none', borderRadius: '12px',
//                 color: 'white', fontSize: '15px', fontWeight: '700',
//                 cursor: loading ? 'not-allowed' : 'pointer',
//                 transition: 'all 0.2s',
//                 letterSpacing: '0.3px'
//               }}
//             >
//               {loading ? '⏳ Analyzing...' : '🚀 Submit & Analyze Bug'}
//             </button>
//           </form>
//         </div>
//       </div>
//     </div>
//   )
// }

// import { useState } from 'react'
// import { useNavigate } from 'react-router-dom'
// import { submitBug } from '../api/api'
// import { useAuth } from '../context/AuthContext'

// const osOptions = ['Windows', 'macOS', 'Linux', 'Android', 'iOS', 'Other']
// const frequencyOptions = ['Once', 'Occasionally', 'Often', 'Always']

// const inputStyle = {
//   width: '100%', padding: '11px 14px',
//   background: 'rgba(255,255,255,0.05)',
//   border: '1px solid rgba(255,255,255,0.1)',
//   borderRadius: '10px', color: '#ffffff',
//   fontSize: '14px', outline: 'none',
//   boxSizing: 'border-box', transition: 'border 0.2s'
// }
// const labelStyle = {
//   color: '#94a3b8', fontSize: '13px',
//   fontWeight: '500', display: 'block', marginBottom: '6px'
// }
// const sectionStyle = {
//   background: 'rgba(255,255,255,0.02)',
//   border: '1px solid rgba(255,255,255,0.06)',
//   borderRadius: '14px', padding: '20px', marginBottom: '20px'
// }
// const sectionTitle = {
//   color: '#818cf8', fontSize: '12px',
//   fontWeight: '700', letterSpacing: '1px', marginBottom: '16px'
// }

// const [logParsed, setLogParsed] = useState(false)

// const handleLogUpload = (e) => {
//   const file = e.target.files[0]
//   if (!file) return
//   const reader = new FileReader()
//   reader.onload = (ev) => {
//     const text = ev.target.result

//     // Parse BUGSENSE_META section
//     const getMetaVal = (key) => {
//       const match = text.match(new RegExp(`${key}=(.+)`))
//       return match ? match[1].trim() : ''
//     }

//     // Extract error lines from log
//     const errorLines = text.split('\n')
//       .filter(l => l.includes('[ERROR]'))
//       .join('\n')

//     const warnLines = text.split('\n')
//       .filter(l => l.includes('[WARN]'))
//       .join('\n')

//     // Auto-fill fields from log
//     setForm(f => ({
//       ...f,
//       application_name: getMetaVal('APP_NAME') || f.application_name,
//       application_version: getMetaVal('APP_VERSION') || f.application_version,
//       error_log: text,
//       evidence_notes: `Log file uploaded. Errors found: ${getMetaVal('ERROR_COUNT')}. Last error: ${getMetaVal('LAST_ERROR')}`,
//       description: errorLines
//         ? `Errors from application log:\n${errorLines}`
//         : f.description,
//     }))

//     setLogParsed(true)
//   }
//   reader.readAsText(file)
// }

// export default function SubmitBug() {
//   const { user } = useAuth()
//   const navigate = useNavigate()
//   const [loading, setLoading] = useState(false)
//   const [error, setError] = useState('')
//   const [isValidBug, setIsValidBug] = useState('confirmed')
//   const [form, setForm] = useState({
//     application_name: '',
//     application_version: '',
//     application_module: '',
//     user_complaint: '',
//     title: '',
//     description: '',
//     steps_to_reproduce: '',
//     expected_behavior: '',
//     actual_behavior: '',
//     device: '',
//     os: 'Windows',
//     frequency: 'Occasionally',
//     evidence_notes: '',
//     rejection_reason: ''
//   })

//   const set = (key, val) => setForm(f => ({ ...f, [key]: val }))

//   const handleSubmit = async (e) => {
//     e.preventDefault()
//     setLoading(true)
//     setError('')
//     try {
//       const res = await submitBug({
//         ...form, submitted_by: user.username, is_valid_bug: isValidBug
//       })
//       navigate(`/result/${res.data.id}`, { state: res.data })
//     } catch {
//       setError('Failed to submit. Is backend running?')
//     } finally { setLoading(false) }
//   }

//   return (
//     <div style={{
//       minHeight: 'calc(100vh - 65px)',
//       background: 'linear-gradient(135deg, #0f0f1a 0%, #1a1a2e 100%)',
//       padding: '40px 20px'
//     }}>
//       <div style={{ maxWidth: '720px', margin: '0 auto' }}>
//         <div style={{ marginBottom: '24px' }}>
//           <div style={{
//             display: 'inline-flex', background: 'rgba(99,102,241,0.1)',
//             border: '1px solid rgba(99,102,241,0.2)',
//             borderRadius: '20px', padding: '4px 12px', marginBottom: '12px'
//           }}>
//             <span style={{ color: '#818cf8', fontSize: '12px', fontWeight: '600' }}>
//               TESTER PORTAL
//             </span>
//           </div>
//           <h1 style={{ color: '#fff', fontSize: '26px', fontWeight: '800', marginBottom: '4px' }}>
//             🐛 Bug Report Form
//           </h1>
//           <p style={{ color: '#64748b', fontSize: '14px' }}>
//             Document the full investigation before submitting.
//           </p>
//         </div>

//         <form onSubmit={handleSubmit} style={{
//           background: 'linear-gradient(135deg, rgba(26,26,46,0.95), rgba(15,15,30,0.98))',
//           border: '1px solid rgba(99,102,241,0.2)',
//           borderRadius: '20px', padding: '28px'
//         }}>

//           {/* SECTION 1 — Application Info */}
//           <div style={sectionStyle}>
//             <p style={sectionTitle}>① APPLICATION DETAILS</p>
//             <p style={{ color: '#475569', fontSize: '12px', marginBottom: '14px' }}>
//               Which app did this bug come from?
//             </p>
//             <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px' }}>
//               <div>
//                 <label style={labelStyle}>App Name *</label>
//                 <input value={form.application_name}
//                   onChange={e => set('application_name', e.target.value)}
//                   placeholder="e.g. ShopEase" required style={inputStyle}
//                   onFocus={e => e.target.style.border = '1px solid #6366f1'}
//                   onBlur={e => e.target.style.border = '1px solid rgba(255,255,255,0.1)'} />
//               </div>
//               <div>
//                 <label style={labelStyle}>Version</label>
//                 <input value={form.application_version}
//                   onChange={e => set('application_version', e.target.value)}
//                   placeholder="e.g. v2.3.1" style={inputStyle}
//                   onFocus={e => e.target.style.border = '1px solid #6366f1'}
//                   onBlur={e => e.target.style.border = '1px solid rgba(255,255,255,0.1)'} />
//               </div>
//               <div>
//                 <label style={labelStyle}>Module / Feature</label>
//                 <input value={form.application_module}
//                   onChange={e => set('application_module', e.target.value)}
//                   placeholder="e.g. Checkout, Login" style={inputStyle}
//                   onFocus={e => e.target.style.border = '1px solid #6366f1'}
//                   onBlur={e => e.target.style.border = '1px solid rgba(255,255,255,0.1)'} />
//               </div>
//             </div>
//           </div>

//           {/* SECTION 2 — User Complaint */}
//           <div style={sectionStyle}>
//             <p style={sectionTitle}>② USER COMPLAINT (RAW)</p>
//             <p style={{ color: '#475569', fontSize: '12px', marginBottom: '14px' }}>
//               What exactly did the user say or report? Copy their exact words.
//             </p>
//             <label style={labelStyle}>User's Complaint *</label>
//             <textarea value={form.user_complaint}
//               onChange={e => set('user_complaint', e.target.value)}
//               placeholder='e.g. "The app keeps crashing when I try to pay, I lost my order!"'
//               required rows={3}
//               style={{ ...inputStyle, resize: 'vertical' }}
//               onFocus={e => e.target.style.border = '1px solid #6366f1'}
//               onBlur={e => e.target.style.border = '1px solid rgba(255,255,255,0.1)'} />
//           </div>

//           {/* SECTION 3 — Tester Investigation */}
//           <div style={sectionStyle}>
//             <p style={sectionTitle}>③ TESTER INVESTIGATION</p>
//             <p style={{ color: '#475569', fontSize: '12px', marginBottom: '14px' }}>
//               Tester reproduces and documents the bug in detail.
//             </p>

//             <div style={{ marginBottom: '14px' }}>
//               <label style={labelStyle}>Bug Title *</label>
//               <input value={form.title}
//                 onChange={e => set('title', e.target.value)}
//                 placeholder="Clear, concise bug title" required style={inputStyle}
//                 onFocus={e => e.target.style.border = '1px solid #6366f1'}
//                 onBlur={e => e.target.style.border = '1px solid rgba(255,255,255,0.1)'} />
//             </div>

//             <div style={{ marginBottom: '14px' }}>
//               <label style={labelStyle}>Detailed Description *</label>
//               <textarea value={form.description}
//                 onChange={e => set('description', e.target.value)}
//                 placeholder="Full technical description of the bug..."
//                 required rows={3}
//                 style={{ ...inputStyle, resize: 'vertical' }}
//                 onFocus={e => e.target.style.border = '1px solid #6366f1'}
//                 onBlur={e => e.target.style.border = '1px solid rgba(255,255,255,0.1)'} />
//             </div>

//             <div style={{ marginBottom: '14px' }}>
//               <label style={labelStyle}>Steps to Reproduce</label>
//               <textarea value={form.steps_to_reproduce}
//                 onChange={e => set('steps_to_reproduce', e.target.value)}
//                 placeholder="1. Open app&#10;2. Go to checkout&#10;3. Click Pay Now&#10;4. App crashes"
//                 rows={4}
//                 style={{ ...inputStyle, resize: 'vertical' }}
//                 onFocus={e => e.target.style.border = '1px solid #6366f1'}
//                 onBlur={e => e.target.style.border = '1px solid rgba(255,255,255,0.1)'} />
//             </div>

//             <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '14px' }}>
//               <div>
//                 <label style={labelStyle}>Expected Behavior</label>
//                 <textarea value={form.expected_behavior}
//                   onChange={e => set('expected_behavior', e.target.value)}
//                   placeholder="What SHOULD happen..." rows={3}
//                   style={{ ...inputStyle, resize: 'vertical' }}
//                   onFocus={e => e.target.style.border = '1px solid #6366f1'}
//                   onBlur={e => e.target.style.border = '1px solid rgba(255,255,255,0.1)'} />
//               </div>
//               <div>
//                 <label style={labelStyle}>Actual Behavior</label>
//                 <textarea value={form.actual_behavior}
//                   onChange={e => set('actual_behavior', e.target.value)}
//                   placeholder="What ACTUALLY happens..." rows={3}
//                   style={{ ...inputStyle, resize: 'vertical' }}
//                   onFocus={e => e.target.style.border = '1px solid #6366f1'}
//                   onBlur={e => e.target.style.border = '1px solid rgba(255,255,255,0.1)'} />
//               </div>
//             </div>

//             <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '14px' }}>
//               <div>
//                 <label style={labelStyle}>Device</label>
//                 <input value={form.device}
//                   onChange={e => set('device', e.target.value)}
//                   placeholder="e.g. Samsung Galaxy S21" style={inputStyle}
//                   onFocus={e => e.target.style.border = '1px solid #6366f1'}
//                   onBlur={e => e.target.style.border = '1px solid rgba(255,255,255,0.1)'} />
//               </div>
//               <div>
//                 <label style={labelStyle}>Operating System</label>
//                 <select value={form.os} onChange={e => set('os', e.target.value)}
//                   style={{ ...inputStyle, cursor: 'pointer' }}
//                   onFocus={e => e.target.style.border = '1px solid #6366f1'}
//                   onBlur={e => e.target.style.border = '1px solid rgba(255,255,255,0.1)'}>
//                   {osOptions.map(o => <option key={o} style={{ background: '#1a1a2e' }}>{o}</option>)}
//                 </select>
//               </div>
//             </div>

//             <div style={{ marginBottom: '14px' }}>
//               <label style={labelStyle}>Frequency</label>
//               <div style={{ display: 'flex', gap: '8px' }}>
//                 {frequencyOptions.map(f => (
//                   <button type="button" key={f}
//                     onClick={() => set('frequency', f)}
//                     style={{
//                       padding: '7px 16px', borderRadius: '20px',
//                       fontSize: '13px', cursor: 'pointer', transition: 'all 0.2s',
//                       background: form.frequency === f
//                         ? 'linear-gradient(135deg, #6366f1, #8b5cf6)'
//                         : 'rgba(255,255,255,0.05)',
//                       border: form.frequency === f
//                         ? '1px solid #6366f1'
//                         : '1px solid rgba(255,255,255,0.1)',
//                       color: form.frequency === f ? '#fff' : '#94a3b8'
//                     }}>
//                     {f}
//                   </button>
//                 ))}
//               </div>
//             </div>

//             <div>
//               <label style={labelStyle}>Evidence / Additional Notes</label>
//               <textarea value={form.evidence_notes}
//                 onChange={e => set('evidence_notes', e.target.value)}
//                 placeholder="Screenshots taken, console errors observed, environment details..."
//                 rows={2}
//                 style={{ ...inputStyle, resize: 'vertical' }}
//                 onFocus={e => e.target.style.border = '1px solid #6366f1'}
//                 onBlur={e => e.target.style.border = '1px solid rgba(255,255,255,0.1)'} />
//             </div>
//           </div>

//           {/* Add after evidence_notes field, still inside Section 3 */}

//           <div style={{ marginBottom: '14px' }}>
//             <label style={labelStyle}>Testing Environment</label>
//             <input
//               value={form.test_environment}
//               onChange={e => set('test_environment', e.target.value)}
//               placeholder="e.g. Production / Staging / Local — Build v2.1.0 — Test Account: testuser@shopease.com"
//               style={inputStyle}
//               onFocus={e => e.target.style.border = '1px solid #6366f1'}
//               onBlur={e => e.target.style.border = '1px solid rgba(255,255,255,0.1)'}
//             />
//           </div>

//           <div style={{ marginBottom: '14px' }}>
//             <label style={labelStyle}>How Tester Verified (Testing Method Used)</label>
//             <textarea
//               value={form.testing_method}
//               onChange={e => set('testing_method', e.target.value)}
//               placeholder="e.g. Manual testing — followed steps 3 times. Also tested on different device (Samsung A52) — same result. Checked network tab — API returns 500 error. Checked console — TypeError thrown at line 47."
//               rows={3}
//               style={{ ...inputStyle, resize: 'vertical' }}
//               onFocus={e => e.target.style.border = '1px solid #6366f1'}
//               onBlur={e => e.target.style.border = '1px solid rgba(255,255,255,0.1)'}
//             />
//           </div>

//           <div style={{ marginBottom: '14px' }}>
//             <label style={labelStyle}>Number of Times Reproduced</label>
//             <div style={{ display: 'flex', gap: '8px' }}>
//               {['1 time', '2-3 times', '4-5 times', 'Every time'].map(f => (
//                 <button type="button" key={f}
//                   onClick={() => set('reproduction_count', f)}
//                   style={{
//                     padding: '7px 14px', borderRadius: '20px',
//                     fontSize: '12px', cursor: 'pointer',
//                     background: form.reproduction_count === f
//                       ? 'linear-gradient(135deg, #6366f1, #8b5cf6)'
//                       : 'rgba(255,255,255,0.05)',
//                     border: form.reproduction_count === f
//                       ? '1px solid #6366f1'
//                       : '1px solid rgba(255,255,255,0.1)',
//                     color: form.reproduction_count === f ? '#fff' : '#94a3b8'
//                   }}>
//                   {f}
//                 </button>
//               ))}
//             </div>
//           </div>

//           {/* SECTION 5 — Error Log */}
//           <div style={sectionStyle}>
//             <p style={sectionTitle}>⑤ APPLICATION ERROR LOG</p>
//             <p style={{ color: '#475569', fontSize: '12px', marginBottom: '14px' }}>
//               Paste the error log, stack trace, or console output generated
//               by the application when the bug occurred. This helps developers
//               find the exact line of code causing the failure.
//             </p>

//             <label style={labelStyle}>
//               Error Log / Stack Trace / Console Output
//             </label>
//             <textarea
//               value={form.error_log}
//               onChange={e => set('error_log', e.target.value)}
//               placeholder={`Paste error log here. Examples:

//           Android Logcat:
//           E/AndroidRuntime: FATAL EXCEPTION: main
//           java.lang.NullPointerException: Attempt to invoke virtual method
//           at com.shopease.auth.LoginActivity.onCreate(LoginActivity.java:47)

//           iOS Crash Log:
//           Fatal error: Unexpectedly found nil while unwrapping an Optional value
//           AuthService.swift:47 in loginUser()

//           Web Console Error:
//           TypeError: Cannot read properties of undefined (reading 'token')
//           at AuthService.js:89 in handleLogin()
//           Uncaught Error: Network request failed`}
//               rows={8}
//               style={{
//                 ...inputStyle,
//                 resize: 'vertical',
//                 fontFamily: 'Courier New, monospace',
//                 fontSize: '12px',
//                 background: 'rgba(0,0,0,0.3)',
//                 border: '1px solid rgba(99,102,241,0.2)',
//                 lineHeight: '1.6'
//               }}
//               onFocus={e => e.target.style.border = '1px solid #6366f1'}
//               onBlur={e =>
//                 e.target.style.border = '1px solid rgba(99,102,241,0.2)'
//               }
//             />

//             <p style={{
//               color: '#334155', fontSize: '11px', marginTop: '8px'
//             }}>
//               💡 No log available? Write "No log generated" or describe
//               what you observed in console/network tab.
//             </p>
//           </div>

//           {/* SECTION 4 — Tester Verdict */}
//           <div style={sectionStyle}>
//             <p style={sectionTitle}>④ TESTER VERDICT</p>
//             <p style={{ color: '#475569', fontSize: '12px', marginBottom: '14px' }}>
//               After investigation, is this actually a bug?
//             </p>
//             <div style={{ display: 'flex', gap: '12px', marginBottom: '14px' }}>
//               <button type="button"
//                 onClick={() => setIsValidBug('confirmed')}
//                 style={{
//                   flex: 1, padding: '14px', borderRadius: '12px',
//                   cursor: 'pointer', transition: 'all 0.2s',
//                   background: isValidBug === 'confirmed'
//                     ? 'rgba(99,102,241,0.2)' : 'rgba(255,255,255,0.03)',
//                   border: isValidBug === 'confirmed'
//                     ? '2px solid #6366f1' : '1px solid rgba(255,255,255,0.08)',
//                   color: isValidBug === 'confirmed' ? '#818cf8' : '#475569'
//                 }}>
//                 <div style={{ fontSize: '24px', marginBottom: '4px' }}>✅</div>
//                 <div style={{ fontWeight: '700', fontSize: '14px' }}>Yes, it's a Bug</div>
//                 <div style={{ fontSize: '11px', marginTop: '4px' }}>
//                   Confirmed and reproducible
//                 </div>
//               </button>
//               <button type="button"
//                 onClick={() => setIsValidBug('rejected')}
//                 style={{
//                   flex: 1, padding: '14px', borderRadius: '12px',
//                   cursor: 'pointer', transition: 'all 0.2s',
//                   background: isValidBug === 'rejected'
//                     ? 'rgba(239,68,68,0.15)' : 'rgba(255,255,255,0.03)',
//                   border: isValidBug === 'rejected'
//                     ? '2px solid #ef4444' : '1px solid rgba(255,255,255,0.08)',
//                   color: isValidBug === 'rejected' ? '#f87171' : '#475569'
//                 }}>
//                 <div style={{ fontSize: '24px', marginBottom: '4px' }}>❌</div>
//                 <div style={{ fontWeight: '700', fontSize: '14px' }}>Not a Bug</div>
//                 <div style={{ fontSize: '11px', marginTop: '4px' }}>
//                   User error or misunderstanding
//                 </div>
//               </button>
//             </div>

//             {isValidBug === 'rejected' && (
//               <div>
//                 <label style={labelStyle}>Reason (why it's not a bug) *</label>
//                 <textarea value={form.rejection_reason}
//                   onChange={e => set('rejection_reason', e.target.value)}
//                   placeholder="e.g. User did not read the instructions. The feature works as designed — payment requires OTP verification which user skipped."
//                   rows={3} required={isValidBug === 'rejected'}
//                   style={{ ...inputStyle, resize: 'vertical',
//                     border: '1px solid rgba(239,68,68,0.3)' }}
//                   onFocus={e => e.target.style.border = '1px solid #ef4444'}
//                   onBlur={e => e.target.style.border = '1px solid rgba(239,68,68,0.3)'} />
//               </div>
//             )}
//           </div>

//           {error && (
//             <div style={{
//               background: 'rgba(239,68,68,0.1)',
//               border: '1px solid rgba(239,68,68,0.3)',
//               borderRadius: '8px', padding: '12px', marginBottom: '16px'
//             }}>
//               <p style={{ color: '#f87171', fontSize: '13px' }}>⚠️ {error}</p>
//             </div>
//           )}

//           {loading && (
//             <div style={{
//               background: 'rgba(99,102,241,0.1)',
//               border: '1px solid rgba(99,102,241,0.3)',
//               borderRadius: '12px', padding: '16px',
//               marginBottom: '16px', textAlign: 'center'
//             }}>
//               <div style={{ color: '#818cf8', fontSize: '14px', fontWeight: '500' }}>
//                 🤖 AI is analyzing your bug...
//               </div>
//               <div style={{ color: '#475569', fontSize: '12px', marginTop: '4px' }}>
//                 This may take 15–40 seconds. Please wait.
//               </div>
//             </div>
//           )}

//           <button type="submit" disabled={loading} style={{
//             width: '100%', padding: '14px',
//             background: isValidBug === 'rejected'
//               ? 'linear-gradient(135deg, #ef4444, #dc2626)'
//               : loading ? 'rgba(99,102,241,0.3)'
//               : 'linear-gradient(135deg, #6366f1, #8b5cf6)',
//             border: 'none', borderRadius: '12px',
//             color: 'white', fontSize: '15px', fontWeight: '700',
//             cursor: loading ? 'not-allowed' : 'pointer'
//           }}>
//             {loading ? '⏳ Analyzing...'
//               : isValidBug === 'rejected'
//               ? '❌ Close as Not a Bug'
//               : '🚀 Submit Bug for AI Analysis'}
//           </button>
//         </form>
//       </div>
//     </div>
//   )
// }

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { submitBug } from '../api/api'
import { useAuth } from '../context/AuthContext'

const osOptions = ['Windows', 'macOS', 'Linux', 'Android', 'iOS', 'Other']
const frequencyOptions = ['Once', 'Occasionally', 'Often', 'Always']
const reproOptions = ['1 time', '2-3 times', '4-5 times', 'Every time']

const inputStyle = {
  width: '100%', padding: '11px 14px',
  background: 'rgba(255,255,255,0.05)',
  border: '1px solid rgba(255,255,255,0.1)',
  borderRadius: '10px', color: '#ffffff',
  fontSize: '14px', outline: 'none',
  boxSizing: 'border-box', transition: 'border 0.2s'
}
const labelStyle = {
  color: '#94a3b8', fontSize: '13px',
  fontWeight: '500', display: 'block', marginBottom: '6px'
}
const sectionStyle = {
  background: 'rgba(255,255,255,0.02)',
  border: '1px solid rgba(255,255,255,0.06)',
  borderRadius: '14px', padding: '20px', marginBottom: '20px'
}
const sectionTitle = {
  color: '#818cf8', fontSize: '12px',
  fontWeight: '700', letterSpacing: '1px', marginBottom: '16px'
}

const onFocus = e => e.target.style.border = '1px solid #6366f1'
const onBlur  = e => e.target.style.border = '1px solid rgba(255,255,255,0.1)'

export default function SubmitBug() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [loading, setLoading]       = useState(false)
  const [error, setError]           = useState('')
  const [isValidBug, setIsValidBug] = useState('confirmed')
  const [logParsed, setLogParsed]   = useState(false)

  const [form, setForm] = useState({
    application_name: '',
    application_version: '',
    application_module: '',
    user_complaint: '',
    title: '',
    description: '',
    steps_to_reproduce: '',
    expected_behavior: '',
    actual_behavior: '',
    device: '',
    os: 'Windows',
    frequency: 'Occasionally',
    evidence_notes: '',
    rejection_reason: '',
    test_environment: '',
    testing_method: '',
    reproduction_count: 'Every time',
    error_log: ''
  })

  const set = (key, val) => setForm(f => ({ ...f, [key]: val }))

  // ── Auto-fill from ShopEase log file ──────────────────────
  // const handleLogUpload = (e) => {
  //   const file = e.target.files[0]
  //   if (!file) return
  //   const reader = new FileReader()
  //   reader.onload = (ev) => {
  //     const text = ev.target.result

  //     const getMeta = (key) => {
  //       const m = text.match(new RegExp(`${key}=(.+)`))
  //       return m ? m[1].trim() : ''
  //     }

  //     const errorLines = text.split('\n')
  //       .filter(l => l.includes('[ERROR]')).join('\n')

  //     const errCount  = getMeta('ERROR_COUNT')
  //     const lastError = getMeta('LAST_ERROR')
  //     const appName   = getMeta('APP_NAME')
  //     const appVer    = getMeta('APP_VERSION')

  //     setForm(f => ({
  //       ...f,
  //       application_name:    appName  || f.application_name,
  //       application_version: appVer   || f.application_version,
  //       error_log:           text,
  //       evidence_notes:
  //         `Log file uploaded. Total errors: ${errCount}. Last error: ${lastError}`,
  //       description: errorLines
  //         ? `Errors extracted from application log:\n\n${errorLines}`
  //         : f.description
  //     }))

  //     setLogParsed(true)
  //   }
  //   reader.readAsText(file)
  // }

  // const handleLogUpload = (e) => {
  //   const file = e.target.files[0]
  //   if (!file) return

  //   const reader = new FileReader()
  //   reader.onload = (ev) => {
  //     const text = ev.target.result

  //     // Extract single-line meta values
  //     const getMeta = (key) => {
  //       const m = text.match(new RegExp(`^${key}=(.+)$`, 'm'))
  //       return m ? m[1].trim() : ''
  //     }

  //     // Extract multi-line meta values
  //     // (between current key= and next KEY= or end of section)
  //     const getMetaMulti = (key) => {
  //       const lines = text.split('\n')
  //       let capturing = false
  //       let result = []
  //       for (let i = 0; i < lines.length; i++) {
  //         const line = lines[i]
  //         if (line.startsWith(`${key}=`)) {
  //           capturing = true
  //           result.push(line.substring(`${key}=`.length))
  //           continue
  //         }
  //         if (capturing) {
  //           // Stop if we hit another KEY= line
  //           if (/^[A-Z_]+=/.test(line) && !line.startsWith(' ') && !line.startsWith('\t')) {
  //             break
  //           }
  //           result.push(line)
  //         }
  //       }
  //       return result.join('\n').trim()
  //     }

  //     // Extract full raw log section
  //     const rawLogMatch = text.match(/--- RAW LOG ENTRIES ---\n\n([\s\S]*?)\n={10,}/)
  //     const rawLog = rawLogMatch ? rawLogMatch[1].trim() : text

  //     // Map frequency text to form options
  //     const freqRaw = getMeta('FREQUENCY')
  //     const freqMap = {
  //       'always': 'Always', 'often': 'Often',
  //       'occasionally': 'Occasionally', 'once': 'Once'
  //     }
  //     const frequency = freqMap[freqRaw.toLowerCase()] || 'Occasionally'

  //     // Map reproduction count to form options
  //     const reproRaw = getMeta('REPRODUCTION_COUNT')
  //     const reproMap = {
  //       'every time': 'Every time',
  //       '4-5 times': '4-5 times',
  //       '2-3 times': '2-3 times',
  //       '1 time': '1 time'
  //     }
  //     const reproduction_count = reproMap[reproRaw.toLowerCase()] || 'Every time'

  //     // Auto-fill all fields
  //     setForm(f => ({
  //       ...f,
  //       application_name:    getMeta('APP_NAME')           || f.application_name,
  //       application_version: getMeta('APP_VERSION')        || f.application_version,
  //       application_module:  getMeta('APP_MODULE')         || f.application_module,
  //       user_complaint:      getMetaMulti('USER_COMPLAINT')|| f.user_complaint,
  //       title:               getMeta('BUG_TITLE')          || f.title,
  //       steps_to_reproduce:  getMetaMulti('STEPS_TO_REPRODUCE') || f.steps_to_reproduce,
  //       expected_behavior:   getMetaMulti('EXPECTED_BEHAVIOR')  || f.expected_behavior,
  //       actual_behavior:     getMetaMulti('ACTUAL_BEHAVIOR')    || f.actual_behavior,
  //       device:              getMeta('DEVICE')             || f.device,
  //       os:                  getMeta('OS')                 || f.os,
  //       frequency,
  //       reproduction_count,
  //       testing_method:      getMetaMulti('TESTING_METHOD')     || f.testing_method,
  //       evidence_notes:      getMetaMulti('EVIDENCE_NOTES')     || f.evidence_notes,
  //       description:         getMetaMulti('ACTUAL_BEHAVIOR')    || f.description,
  //       error_log:           rawLog,
  //     }))

  //     setLogParsed(true)
  //   }
  //   reader.readAsText(file)
  // }

  const handleLogUpload = (e) => {
    const file = e.target.files[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (ev) => {
      const text = ev.target.result

      // Simple single-line extractor
      const getMeta = (key) => {
        const m = text.match(new RegExp(`^${key}=(.+)$`, 'm'))
        return m ? m[1].trim() : ''
      }

      // Multi-line extractor — reads until next ALL_CAPS_KEY= line
      const getMetaMulti = (key) => {
        const startPattern = new RegExp(`^${key}=`, 'm')
        const startMatch = text.match(startPattern)
        if (!startMatch) return ''

        const startIdx = startMatch.index
        const afterKey = text.substring(startIdx + key.length + 1)
        const lines = afterKey.replace(/\r\n/g, '\n').split('\n')
        const result = []

        for (let i = 0; i < lines.length; i++) {
          // Stop if we hit another metadata key line (ALL_CAPS=)
          if (i > 0 && /^[A-Z_]{2,}=/.test(lines[i])) break
          result.push(lines[i])
        }
        return result.join('\n').trim()
      }

      // Extract raw log section (between dashes)
      const rawMatch = text.match(
        /--- RAW LOG ENTRIES ---\n\n([\s\S]*?)(?:\n={5,}|\n--- )/
      )
      const rawLog = rawMatch ? rawMatch[1].trim() : ''

      // Map frequency to dropdown options
      const freqRaw = getMeta('FREQUENCY').toLowerCase()
      const frequency =
        freqRaw.includes('always')       ? 'Always'       :
        freqRaw.includes('often')        ? 'Often'        :
        freqRaw.includes('occasionally') ? 'Occasionally' : 'Once'

      // Map reproduction count to button options
      const reproRaw = getMeta('REPRODUCTION_COUNT').toLowerCase()
      const reproduction_count =
        reproRaw.includes('every')  ? 'Every time' :
        reproRaw.includes('4') || reproRaw.includes('5') ? '4-5 times' :
        reproRaw.includes('2') || reproRaw.includes('3') ? '2-3 times' :
        '1 time'

      // Map OS to select options
      const osRaw = getMeta('OS')
      const os =
        osRaw.includes('Win')     ? 'Windows' :
        osRaw.includes('Mac')     ? 'macOS'   :
        osRaw.includes('Linux')   ? 'Linux'   :
        osRaw.includes('Android') ? 'Android' :
        osRaw.includes('iOS')     ? 'iOS'     : 'Other'

      setForm(f => ({
        ...f,
        application_name:    getMeta('APP_NAME')                  || f.application_name,
        application_version: getMeta('APP_VERSION')               || f.application_version,
        application_module:  getMeta('APP_MODULE')                 || f.application_module,
        user_complaint:      getMetaMulti('USER_COMPLAINT')       || f.user_complaint,
        title:               getMeta('BUG_TITLE')                  || f.title,
        description:         getMetaMulti('ACTUAL_BEHAVIOR')      || f.description,
        steps_to_reproduce:  getMetaMulti('STEPS_TO_REPRODUCE')   || f.steps_to_reproduce,
        expected_behavior:   getMetaMulti('EXPECTED_BEHAVIOR')    || f.expected_behavior,
        actual_behavior:     getMetaMulti('ACTUAL_BEHAVIOR')      || f.actual_behavior,
        device:              getMeta('DEVICE')                    || f.device,
        testing_method:      getMetaMulti('TESTING_METHOD')       || f.testing_method,
        evidence_notes:      getMetaMulti('EVIDENCE_NOTES')       || f.evidence_notes,
        error_log:           rawLog                               || f.error_log,
        os,
        frequency,
        reproduction_count,
      }))

      setLogParsed(true)
    }
    reader.readAsText(file)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const res = await submitBug({
        ...form,
        submitted_by: user.username,
        is_valid_bug: isValidBug
      })
      navigate(`/result/${res.data.id}`, { state: res.data })
    } catch {
      setError('Failed to submit. Is backend running on port 8000?')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{
      minHeight: 'calc(100vh - 65px)',
      background: 'linear-gradient(135deg, #0f0f1a 0%, #1a1a2e 100%)',
      padding: '40px 20px'
    }}>
      <div style={{ maxWidth: '720px', margin: '0 auto' }}>

        {/* Header */}
        <div style={{ marginBottom: '24px' }}>
          <div style={{
            display: 'inline-flex',
            background: 'rgba(99,102,241,0.1)',
            border: '1px solid rgba(99,102,241,0.2)',
            borderRadius: '20px', padding: '4px 12px', marginBottom: '12px'
          }}>
            <span style={{ color: '#818cf8', fontSize: '12px', fontWeight: '600' }}>
              TESTER PORTAL
            </span>
          </div>
          <h1 style={{ color: '#fff', fontSize: '26px', fontWeight: '800', marginBottom: '4px' }}>
            🐛 Bug Report Form
          </h1>
          <p style={{ color: '#64748b', fontSize: '14px' }}>
            Upload a ShopEase log file to auto-fill, or fill manually.
          </p>
        </div>

        <form onSubmit={handleSubmit} style={{
          background: 'linear-gradient(135deg, rgba(26,26,46,0.95), rgba(15,15,30,0.98))',
          border: '1px solid rgba(99,102,241,0.2)',
          borderRadius: '20px', padding: '28px'
        }}>

          {/* ── SECTION 0: Log File Upload ── */}
          <div style={{
            ...sectionStyle,
            background: 'rgba(99,102,241,0.06)',
            border: '1px solid rgba(99,102,241,0.3)'
          }}>
            <p style={sectionTitle}>⚡ QUICK FILL FROM SHOPEASE LOG FILE</p>
            <p style={{ color: '#475569', fontSize: '12px', marginBottom: '14px' }}>
              Download the log file from ShopEase app (click ⬇️ Download Log File button there),
              then upload it here. App name, version, and error log will be auto-filled.
            </p>

            <label style={{
              display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center',
              border: '2px dashed rgba(99,102,241,0.4)',
              borderRadius: '12px', padding: '24px',
              cursor: 'pointer', background: 'rgba(99,102,241,0.04)'
            }}>
              <span style={{ fontSize: '32px', marginBottom: '8px' }}>📋</span>
              <span style={{ color: '#818cf8', fontWeight: '600', fontSize: '14px' }}>
                Click to upload ShopEase log file (.txt)
              </span>
              <span style={{ color: '#475569', fontSize: '12px', marginTop: '4px' }}>
                Fields will auto-fill from the log
              </span>
              <input
                type="file" accept=".txt"
                style={{ display: 'none' }}
                onChange={handleLogUpload}
              />
            </label>

            {logParsed && (
              <div style={{
                marginTop: '12px',
                background: 'rgba(34,197,94,0.1)',
                border: '1px solid rgba(34,197,94,0.3)',
                borderRadius: '8px', padding: '12px'
              }}>
                <p style={{ color: '#4ade80', fontSize: '13px', fontWeight: '600' }}>
                  ✅ Log parsed! App Name, Version and Error Log auto-filled.
                  Review all fields below and submit.
                </p>
              </div>
            )}
          </div>

          {/* ── SECTION 1: Application Details ── */}
          <div style={sectionStyle}>
            <p style={sectionTitle}>① APPLICATION DETAILS</p>
            <p style={{ color: '#475569', fontSize: '12px', marginBottom: '14px' }}>
              Which application did this bug come from?
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px' }}>
              {[
                ['App Name *',        'application_name',    'e.g. ShopEase',    true],
                ['Version',           'application_version', 'e.g. v2.1.0',      false],
                ['Module / Feature',  'application_module',  'e.g. Login, Cart', false],
              ].map(([label, key, ph, req]) => (
                <div key={key}>
                  <label style={labelStyle}>{label}</label>
                  <input
                    value={form[key]}
                    onChange={e => set(key, e.target.value)}
                    placeholder={ph}
                    required={req}
                    style={inputStyle}
                    onFocus={onFocus} onBlur={onBlur}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* ── SECTION 2: User Complaint ── */}
          <div style={sectionStyle}>
            <p style={sectionTitle}>② USER COMPLAINT (RAW)</p>
            <p style={{ color: '#475569', fontSize: '12px', marginBottom: '14px' }}>
              Exact words of the user's complaint.
            </p>
            <label style={labelStyle}>User's Complaint *</label>
            <textarea
              value={form.user_complaint}
              onChange={e => set('user_complaint', e.target.value)}
              placeholder='"The app keeps crashing when I try to login!"'
              required rows={3}
              style={{ ...inputStyle, resize: 'vertical' }}
              onFocus={onFocus} onBlur={onBlur}
            />
          </div>

          {/* ── SECTION 3: Tester Investigation ── */}
          <div style={sectionStyle}>
            <p style={sectionTitle}>③ TESTER INVESTIGATION</p>

            <div style={{ marginBottom: '14px' }}>
              <label style={labelStyle}>Bug Title *</label>
              <input
                value={form.title}
                onChange={e => set('title', e.target.value)}
                placeholder="Clear, concise bug title"
                required style={inputStyle}
                onFocus={onFocus} onBlur={onBlur}
              />
            </div>

            <div style={{ marginBottom: '14px' }}>
              <label style={labelStyle}>Detailed Description *</label>
              <textarea
                value={form.description}
                onChange={e => set('description', e.target.value)}
                placeholder="Full technical description..."
                required rows={3}
                style={{ ...inputStyle, resize: 'vertical' }}
                onFocus={onFocus} onBlur={onBlur}
              />
            </div>

            <div style={{ marginBottom: '14px' }}>
              <label style={labelStyle}>Steps to Reproduce</label>
              <textarea
                value={form.steps_to_reproduce}
                onChange={e => set('steps_to_reproduce', e.target.value)}
                placeholder={'1. Open app\n2. Check Remember Me\n3. Click Login\n4. App crashes'}
                rows={4}
                style={{ ...inputStyle, resize: 'vertical' }}
                onFocus={onFocus} onBlur={onBlur}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '14px' }}>
              <div>
                <label style={labelStyle}>Expected Behavior</label>
                <textarea
                  value={form.expected_behavior}
                  onChange={e => set('expected_behavior', e.target.value)}
                  placeholder="What SHOULD happen..."
                  rows={3} style={{ ...inputStyle, resize: 'vertical' }}
                  onFocus={onFocus} onBlur={onBlur}
                />
              </div>
              <div>
                <label style={labelStyle}>Actual Behavior</label>
                <textarea
                  value={form.actual_behavior}
                  onChange={e => set('actual_behavior', e.target.value)}
                  placeholder="What ACTUALLY happens..."
                  rows={3} style={{ ...inputStyle, resize: 'vertical' }}
                  onFocus={onFocus} onBlur={onBlur}
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '14px' }}>
              <div>
                <label style={labelStyle}>Device</label>
                <input
                  value={form.device}
                  onChange={e => set('device', e.target.value)}
                  placeholder="e.g. iPhone 14, Dell XPS"
                  style={inputStyle} onFocus={onFocus} onBlur={onBlur}
                />
              </div>
              <div>
                <label style={labelStyle}>Operating System</label>
                <select
                  value={form.os}
                  onChange={e => set('os', e.target.value)}
                  style={{ ...inputStyle, cursor: 'pointer' }}
                  onFocus={onFocus} onBlur={onBlur}
                >
                  {osOptions.map(o =>
                    <option key={o} style={{ background: '#1a1a2e' }}>{o}</option>
                  )}
                </select>
              </div>
            </div>

            <div style={{ marginBottom: '14px' }}>
              <label style={labelStyle}>Frequency</label>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {frequencyOptions.map(f => (
                  <button type="button" key={f}
                    onClick={() => set('frequency', f)}
                    style={{
                      padding: '7px 16px', borderRadius: '20px',
                      fontSize: '13px', cursor: 'pointer',
                      background: form.frequency === f
                        ? 'linear-gradient(135deg, #6366f1, #8b5cf6)'
                        : 'rgba(255,255,255,0.05)',
                      border: form.frequency === f
                        ? '1px solid #6366f1'
                        : '1px solid rgba(255,255,255,0.1)',
                      color: form.frequency === f ? '#fff' : '#94a3b8'
                    }}>
                    {f}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ marginBottom: '14px' }}>
              <label style={labelStyle}>Testing Environment</label>
              <input
                value={form.test_environment}
                onChange={e => set('test_environment', e.target.value)}
                placeholder="e.g. Production / Staging — Build v2.1.0 — Test Account: test@shopease.com"
                style={inputStyle} onFocus={onFocus} onBlur={onBlur}
              />
            </div>

            <div style={{ marginBottom: '14px' }}>
              <label style={labelStyle}>How Tester Verified (Testing Method)</label>
              <textarea
                value={form.testing_method}
                onChange={e => set('testing_method', e.target.value)}
                placeholder="e.g. Manual testing — followed steps 3 times on physical device. Checked console — TypeError thrown. Tested on second device — same result."
                rows={3}
                style={{ ...inputStyle, resize: 'vertical' }}
                onFocus={onFocus} onBlur={onBlur}
              />
            </div>

            <div style={{ marginBottom: '14px' }}>
              <label style={labelStyle}>Number of Times Reproduced</label>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {reproOptions.map(f => (
                  <button type="button" key={f}
                    onClick={() => set('reproduction_count', f)}
                    style={{
                      padding: '7px 14px', borderRadius: '20px',
                      fontSize: '12px', cursor: 'pointer',
                      background: form.reproduction_count === f
                        ? 'linear-gradient(135deg, #6366f1, #8b5cf6)'
                        : 'rgba(255,255,255,0.05)',
                      border: form.reproduction_count === f
                        ? '1px solid #6366f1'
                        : '1px solid rgba(255,255,255,0.1)',
                      color: form.reproduction_count === f ? '#fff' : '#94a3b8'
                    }}>
                    {f}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label style={labelStyle}>Evidence / Additional Notes</label>
              <textarea
                value={form.evidence_notes}
                onChange={e => set('evidence_notes', e.target.value)}
                placeholder="Screenshots taken, console errors, environment details..."
                rows={2}
                style={{ ...inputStyle, resize: 'vertical' }}
                onFocus={onFocus} onBlur={onBlur}
              />
            </div>
          </div>

          {/* ── SECTION 4: Error Log ── */}
          <div style={sectionStyle}>
            <p style={sectionTitle}>④ APPLICATION ERROR LOG</p>
            <p style={{ color: '#475569', fontSize: '12px', marginBottom: '14px' }}>
              Paste or auto-fill the error log / stack trace from the application.
              This is auto-filled when you upload a ShopEase log file above.
            </p>
            <textarea
              value={form.error_log}
              onChange={e => set('error_log', e.target.value)}
              placeholder={`Paste error log here, e.g.:\n\n[ERROR] NullPointerException: sessionToken is null\n  at AuthService.handleLogin() AuthService.js:47\n  → Cannot read properties of null (reading 'value')`}
              rows={7}
              style={{
                ...inputStyle, resize: 'vertical',
                fontFamily: 'Courier New, monospace',
                fontSize: '12px',
                background: 'rgba(0,0,0,0.3)',
                border: '1px solid rgba(99,102,241,0.2)',
                lineHeight: '1.6'
              }}
              onFocus={e => e.target.style.border = '1px solid #6366f1'}
              onBlur={e => e.target.style.border = '1px solid rgba(99,102,241,0.2)'}
            />
          </div>

          {/* ── SECTION 5: Tester Verdict ── */}
          <div style={sectionStyle}>
            <p style={sectionTitle}>⑤ TESTER VERDICT</p>
            <p style={{ color: '#475569', fontSize: '12px', marginBottom: '14px' }}>
              After your investigation, is this actually a bug in the software?
            </p>

            <div style={{ display: 'flex', gap: '12px', marginBottom: '14px' }}>
              {[
                ['confirmed', '✅', 'Yes, it\'s a Bug', 'Confirmed and reproducible', '#6366f1'],
                ['rejected',  '❌', 'Not a Bug',        'User error or by design',  '#ef4444'],
              ].map(([val, icon, label, sub, color]) => (
                <button type="button" key={val}
                  onClick={() => setIsValidBug(val)}
                  style={{
                    flex: 1, padding: '14px', borderRadius: '12px',
                    cursor: 'pointer', transition: 'all 0.2s',
                    background: isValidBug === val
                      ? `rgba(${val==='confirmed'?'99,102,241':'239,68,68'},0.15)`
                      : 'rgba(255,255,255,0.03)',
                    border: isValidBug === val
                      ? `2px solid ${color}`
                      : '1px solid rgba(255,255,255,0.08)',
                    color: isValidBug === val ? (val==='confirmed'?'#818cf8':'#f87171') : '#475569'
                  }}>
                  <div style={{ fontSize: '24px', marginBottom: '4px' }}>{icon}</div>
                  <div style={{ fontWeight: '700', fontSize: '14px' }}>{label}</div>
                  <div style={{ fontSize: '11px', marginTop: '4px' }}>{sub}</div>
                </button>
              ))}
            </div>

            {isValidBug === 'rejected' && (
              <div>
                <label style={labelStyle}>Reason (why it's not a bug) *</label>
                <textarea
                  value={form.rejection_reason}
                  onChange={e => set('rejection_reason', e.target.value)}
                  placeholder="e.g. User did not read the instructions. Feature works as designed."
                  rows={3}
                  required={isValidBug === 'rejected'}
                  style={{
                    ...inputStyle, resize: 'vertical',
                    border: '1px solid rgba(239,68,68,0.3)'
                  }}
                  onFocus={e => e.target.style.border = '1px solid #ef4444'}
                  onBlur={e => e.target.style.border = '1px solid rgba(239,68,68,0.3)'}
                />
              </div>
            )}
          </div>

          {/* Errors / Loading */}
          {error && (
            <div style={{
              background: 'rgba(239,68,68,0.1)',
              border: '1px solid rgba(239,68,68,0.3)',
              borderRadius: '8px', padding: '12px', marginBottom: '16px'
            }}>
              <p style={{ color: '#f87171', fontSize: '13px' }}>⚠️ {error}</p>
            </div>
          )}

          {loading && (
            <div style={{
              background: 'rgba(99,102,241,0.1)',
              border: '1px solid rgba(99,102,241,0.3)',
              borderRadius: '12px', padding: '16px',
              marginBottom: '16px', textAlign: 'center'
            }}>
              <div style={{ color: '#818cf8', fontSize: '14px', fontWeight: '500' }}>
                🤖 AI is analyzing your bug...
              </div>
              <div style={{ color: '#475569', fontSize: '12px', marginTop: '4px' }}>
                This may take 15–40 seconds. Please wait.
              </div>
            </div>
          )}

          <button type="submit" disabled={loading} style={{
            width: '100%', padding: '14px',
            background: loading
              ? 'rgba(99,102,241,0.3)'
              : isValidBug === 'rejected'
              ? 'linear-gradient(135deg, #ef4444, #dc2626)'
              : 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            border: 'none', borderRadius: '12px',
            color: 'white', fontSize: '15px', fontWeight: '700',
            cursor: loading ? 'not-allowed' : 'pointer'
          }}>
            {loading ? '⏳ Analyzing...'
              : isValidBug === 'rejected'
              ? '❌ Close as Not a Bug'
              : '🚀 Submit Bug for AI Analysis'}
          </button>
        </form>
      </div>
    </div>
  )
}