// import { useState } from 'react'
// import { useParams, useNavigate } from 'react-router-dom'
// import { loginUser } from '../api/api'
// import { useAuth } from '../context/AuthContext'

// export default function Login() {
//   const { role } = useParams()
//   const navigate = useNavigate()
//   const { login } = useAuth()
//   const [form, setForm] = useState({ username: '', password: '' })
//   const [error, setError] = useState('')
//   const [loading, setLoading] = useState(false)

//   const roleLabel = role === 'tester' ? 'Tester' : 'Project Manager'
//   const roleIcon = role === 'tester' ? '🧪' : '📊'

//   const handleSubmit = async (e) => {
//     e.preventDefault()
//     setLoading(true)
//     setError('')
//     try {
//       const res = await loginUser(form.username, form.password, role)
//       login(res.data)
//       if (role === 'tester') navigate('/submit')
//       else navigate('/dashboard')
//     } catch (err) {
//       setError(err.response?.data?.detail || 'Login failed')
//     } finally {
//       setLoading(false)
//     }
//   }

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 to-blue-100">
//       <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-sm">
//         <div className="text-center mb-6">
//           <span className="text-4xl">{roleIcon}</span>
//           <h2 className="text-2xl font-bold text-gray-800 mt-2">Login as {roleLabel}</h2>
//         </div>

//         <form onSubmit={handleSubmit} className="space-y-4">
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
//             <input
//               type="text"
//               value={form.username}
//               onChange={e => setForm({ ...form, username: e.target.value })}
//               className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
//               placeholder="e.g. tester1"
//               required
//             />
//           </div>
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
//             <input
//               type="password"
//               value={form.password}
//               onChange={e => setForm({ ...form, password: e.target.value })}
//               className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
//               placeholder="••••••"
//               required
//             />
//           </div>

//           {error && <p className="text-red-500 text-sm">{error}</p>}

//           <button
//             type="submit"
//             disabled={loading}
//             className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg font-semibold transition"
//           >
//             {loading ? 'Logging in...' : 'Login'}
//           </button>
//         </form>

//         <button
//           onClick={() => navigate('/')}
//           className="mt-4 text-sm text-gray-400 hover:text-gray-600 w-full text-center"
//         >
//           ← Back to role selection
//         </button>
//       </div>
//     </div>
//   )
// }

// import { useState } from 'react'
// import { useParams, useNavigate } from 'react-router-dom'
// import { loginUser } from '../api/api'
// import { useAuth } from '../context/AuthContext'

// export default function Login() {
//   const { role } = useParams()
//   const navigate = useNavigate()
//   const { login } = useAuth()
//   const [form, setForm] = useState({ username: '', password: '' })
//   const [error, setError] = useState('')
//   const [loading, setLoading] = useState(false)

  // const isTester = role === 'tester'
  // const roleLabel = isTester ? 'Tester' : 'Project Manager'
  // const roleIcon = isTester ? '🧪' : '📊'
  // const accentColor = isTester ? '#6366f1' : '#8b5cf6'

//   const roleLabel =
//     role === 'tester' ? 'Tester' :
//     role === 'developer' ? 'Developer' : 'Project Manager'

//   const roleIcon =
//     role === 'tester' ? '🧪' :
//     role === 'developer' ? '💻' : '📊'

//   const accentColor =
//     role === 'tester' ? '#6366f1' :
//     role === 'developer' ? '#22c55e' : '#8b5cf6'

//   const handleSubmit = async (e) => {
//     e.preventDefault()
//     setLoading(true)
//     setError('')
//     try {
//       const res = await loginUser(form.username, form.password, role)
//       login(res.data)
//       // navigate(isTester ? '/submit' : '/dashboard')
//       if (role === 'tester') navigate('/submit')
//       else if (role === 'developer') navigate('/dev-portal')
//       else navigate('/dashboard')
//     } catch (err) {
//       setError(err.response?.data?.detail || 'Login failed. Check credentials.')
//     } finally {
//       setLoading(false)
//     }
//   }

//   return (
//     <div style={{
//       minHeight: '100vh',
//       background: 'linear-gradient(135deg, #0f0f1a 0%, #1a1a2e 100%)',
//       display: 'flex', alignItems: 'center', justifyContent: 'center'
//     }}>
//       <div style={{
//         background: 'linear-gradient(135deg, rgba(26,26,46,0.95), rgba(15,15,30,0.98))',
//         border: `1px solid ${accentColor}40`,
//         borderRadius: '24px', padding: '40px',
//         width: '100%', maxWidth: '400px',
//         boxShadow: `0 0 60px ${accentColor}20`
//       }}>
//         {/* Header */}
//         <div className="text-center mb-8">
//           <div style={{
//             fontSize: '48px', marginBottom: '12px',
//             background: `linear-gradient(135deg, ${accentColor}30, ${accentColor}10)`,
//             borderRadius: '16px', padding: '12px', display: 'inline-block'
//           }}>{roleIcon}</div>
//           <h2 style={{ color: '#ffffff', fontSize: '24px', fontWeight: '700', marginBottom: '4px' }}>
//             Welcome back
//           </h2>
//           <p style={{ color: '#64748b', fontSize: '14px' }}>
//             Sign in as <span style={{ color: accentColor, fontWeight: '600' }}>{roleLabel}</span>
//           </p>
//         </div>

//         <form onSubmit={handleSubmit}>
//           <div style={{ marginBottom: '16px' }}>
//             <label style={{ color: '#94a3b8', fontSize: '13px', fontWeight: '500', display: 'block', marginBottom: '6px' }}>
//               Username
//             </label>
//             <input
//               type="text"
//               value={form.username}
//               onChange={e => setForm({ ...form, username: e.target.value })}
//               placeholder={isTester ? 'e.g. tester1' : 'e.g. pm1'}
//               required
//               style={{
//                 width: '100%', padding: '12px 14px',
//                 background: 'rgba(255,255,255,0.05)',
//                 border: '1px solid rgba(255,255,255,0.1)',
//                 borderRadius: '10px', color: '#ffffff',
//                 fontSize: '14px', outline: 'none', boxSizing: 'border-box',
//                 transition: 'border 0.2s'
//               }}
//               onFocus={e => e.target.style.border = `1px solid ${accentColor}`}
//               onBlur={e => e.target.style.border = '1px solid rgba(255,255,255,0.1)'}
//             />
//           </div>

//           <div style={{ marginBottom: '20px' }}>
//             <label style={{ color: '#94a3b8', fontSize: '13px', fontWeight: '500', display: 'block', marginBottom: '6px' }}>
//               Password
//             </label>
//             <input
//               type="password"
//               value={form.password}
//               onChange={e => setForm({ ...form, password: e.target.value })}
//               placeholder="••••••••"
//               required
//               style={{
//                 width: '100%', padding: '12px 14px',
//                 background: 'rgba(255,255,255,0.05)',
//                 border: '1px solid rgba(255,255,255,0.1)',
//                 borderRadius: '10px', color: '#ffffff',
//                 fontSize: '14px', outline: 'none', boxSizing: 'border-box',
//                 transition: 'border 0.2s'
//               }}
//               onFocus={e => e.target.style.border = `1px solid ${accentColor}`}
//               onBlur={e => e.target.style.border = '1px solid rgba(255,255,255,0.1)'}
//             />
//           </div>

//           {error && (
//             <div style={{
//               background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)',
//               borderRadius: '8px', padding: '10px 12px', marginBottom: '16px'
//             }}>
//               <p style={{ color: '#f87171', fontSize: '13px' }}>⚠️ {error}</p>
//             </div>
//           )}

//           <button
//             type="submit"
//             disabled={loading}
//             style={{
//               width: '100%', padding: '13px',
//               background: loading ? 'rgba(99,102,241,0.4)' : `linear-gradient(135deg, ${accentColor}, ${isTester ? '#8b5cf6' : '#a78bfa'})`,
//               border: 'none', borderRadius: '10px',
//               color: 'white', fontSize: '15px', fontWeight: '600',
//               cursor: loading ? 'not-allowed' : 'pointer',
//               transition: 'all 0.2s'
//             }}
//           >
//             {loading ? '⏳ Signing in...' : `Sign In as ${roleLabel}`}
//           </button>
//         </form>

//         <button
//           onClick={() => navigate('/')}
//           style={{
//             width: '100%', marginTop: '16px', padding: '10px',
//             background: 'transparent', border: 'none',
//             color: '#475569', fontSize: '13px', cursor: 'pointer'
//           }}
//         >
//           ← Back to role selection
//         </button>
//       </div>
//     </div>
//   )
// }

import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { loginUser } from '../api/api'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const { role } = useParams()
  const navigate = useNavigate()
  const { login } = useAuth()
  const [form, setForm] = useState({ username: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const roleLabel =
    role === 'tester' ? 'Tester' :
    role === 'developer' ? 'Developer' : 'Project Manager'

  const roleIcon =
    role === 'tester' ? '🧪' :
    role === 'developer' ? '💻' : '📊'

  const accentColor =
    role === 'tester' ? '#6366f1' :
    role === 'developer' ? '#22c55e' : '#8b5cf6'

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const res = await loginUser(form.username, form.password, role)
      login(res.data)
      if (role === 'tester') navigate('/submit')
      else if (role === 'developer') navigate('/dev-portal')
      else navigate('/dashboard')
    } catch (err) {
      setError(err.response?.data?.detail || 'Login failed. Check credentials.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f0f1a 0%, #1a1a2e 100%)',
      display: 'flex', alignItems: 'center', justifyContent: 'center'
    }}>
      <div style={{
        background: 'linear-gradient(135deg, rgba(26,26,46,0.95), rgba(15,15,30,0.98))',
        border: `1px solid ${accentColor}40`,
        borderRadius: '24px', padding: '40px',
        width: '100%', maxWidth: '400px',
        boxShadow: `0 0 60px ${accentColor}20`
      }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
          <div style={{
            fontSize: '48px', marginBottom: '12px',
            background: `linear-gradient(135deg, ${accentColor}30, ${accentColor}10)`,
            borderRadius: '16px', padding: '12px',
            display: 'inline-block'
          }}>
            {roleIcon}
          </div>
          <h2 style={{
            color: '#ffffff', fontSize: '24px',
            fontWeight: '700', marginBottom: '4px'
          }}>
            Welcome back
          </h2>
          <p style={{ color: '#64748b', fontSize: '14px' }}>
            Sign in as{' '}
            <span style={{ color: accentColor, fontWeight: '600' }}>
              {roleLabel}
            </span>
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Username */}
          <div style={{ marginBottom: '16px' }}>
            <label style={{
              color: '#94a3b8', fontSize: '13px',
              fontWeight: '500', display: 'block', marginBottom: '6px'
            }}>
              Username
            </label>
            <input
              type="text"
              value={form.username}
              onChange={e => setForm({ ...form, username: e.target.value })}
              placeholder={
                role === 'tester' ? 'e.g. tester1' :
                role === 'developer' ? 'e.g. dev1' : 'e.g. pm1'
              }
              required
              style={{
                width: '100%', padding: '12px 14px',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '10px', color: '#ffffff',
                fontSize: '14px', outline: 'none',
                boxSizing: 'border-box', transition: 'border 0.2s'
              }}
              onFocus={e => e.target.style.border = `1px solid ${accentColor}`}
              onBlur={e => e.target.style.border = '1px solid rgba(255,255,255,0.1)'}
            />
          </div>

          {/* Password */}
          <div style={{ marginBottom: '20px' }}>
            <label style={{
              color: '#94a3b8', fontSize: '13px',
              fontWeight: '500', display: 'block', marginBottom: '6px'
            }}>
              Password
            </label>
            <input
              type="password"
              value={form.password}
              onChange={e => setForm({ ...form, password: e.target.value })}
              placeholder="••••••••"
              required
              style={{
                width: '100%', padding: '12px 14px',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '10px', color: '#ffffff',
                fontSize: '14px', outline: 'none',
                boxSizing: 'border-box', transition: 'border 0.2s'
              }}
              onFocus={e => e.target.style.border = `1px solid ${accentColor}`}
              onBlur={e => e.target.style.border = '1px solid rgba(255,255,255,0.1)'}
            />
          </div>

          {/* Error */}
          {error && (
            <div style={{
              background: 'rgba(239,68,68,0.1)',
              border: '1px solid rgba(239,68,68,0.3)',
              borderRadius: '8px', padding: '10px 12px',
              marginBottom: '16px'
            }}>
              <p style={{ color: '#f87171', fontSize: '13px' }}>⚠️ {error}</p>
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            style={{
              width: '100%', padding: '13px',
              background: loading
                ? 'rgba(99,102,241,0.4)'
                : `linear-gradient(135deg, ${accentColor}, ${accentColor}cc)`,
              border: 'none', borderRadius: '10px',
              color: 'white', fontSize: '15px', fontWeight: '600',
              cursor: loading ? 'not-allowed' : 'pointer',
              transition: 'all 0.2s'
            }}
          >
            {loading ? '⏳ Signing in...' : `Sign In as ${roleLabel}`}
          </button>
        </form>

        <button
          onClick={() => navigate('/')}
          style={{
            width: '100%', marginTop: '16px', padding: '10px',
            background: 'transparent', border: 'none',
            color: '#475569', fontSize: '13px', cursor: 'pointer'
          }}
        >
          ← Back to role selection
        </button>
      </div>
    </div>
  )
}