// import { useNavigate } from 'react-router-dom'
// import { useAuth } from '../context/AuthContext'
// import { useEffect } from 'react'

// export default function Landing() {
//   const navigate = useNavigate()
//   const { user } = useAuth()

//   // If already logged in, redirect to their page
//   useEffect(() => {
//     if (user?.role === 'tester') navigate('/submit')
//     if (user?.role === 'project_manager') navigate('/dashboard')
//   }, [user])

//   return (
//     <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-indigo-50 to-blue-100">
//       <div className="text-center mb-10">
//         <h1 className="text-4xl font-bold text-indigo-800">🐛 BugSense</h1>
//         <p className="text-gray-600 mt-2">LLM-powered Bug Severity Analyzer for Agile Teams</p>
//       </div>

//       <p className="text-gray-500 mb-6 text-sm">Select your role to continue</p>

//       <div className="flex gap-6">
//         {/* Tester Card */}
//         <div
//           onClick={() => navigate('/login/tester')}
//           className="cursor-pointer bg-white rounded-2xl shadow-lg p-8 w-52 text-center hover:shadow-xl hover:-translate-y-1 transition-all border-2 border-transparent hover:border-indigo-400"
//         >
//           <div className="text-5xl mb-3">🧪</div>
//           <h2 className="text-lg font-bold text-gray-800">Tester</h2>
//           <p className="text-xs text-gray-500 mt-1">Submit and track bug reports</p>
//         </div>

//         {/* Project Manager Card */}
//         <div
//           onClick={() => navigate('/login/project_manager')}
//           className="cursor-pointer bg-white rounded-2xl shadow-lg p-8 w-52 text-center hover:shadow-xl hover:-translate-y-1 transition-all border-2 border-transparent hover:border-purple-400"
//         >
//           <div className="text-5xl mb-3">📊</div>
//           <h2 className="text-lg font-bold text-gray-800">Project Manager</h2>
//           <p className="text-xs text-gray-500 mt-1">View dashboard & prioritize bugs</p>
//         </div>
//       </div>
//     </div>
//   )
// }

// import { useNavigate } from 'react-router-dom'
// import { useAuth } from '../context/AuthContext'
// import { useEffect } from 'react'

// export default function Landing() {
//   const navigate = useNavigate()
//   const { user } = useAuth()

//   useEffect(() => {
//     if (user?.role === 'tester') navigate('/submit')
//     if (user?.role === 'project_manager') navigate('/dashboard')
//   }, [user])

//   return (
//     <div style={{
//       minHeight: '100vh',
//       background: 'linear-gradient(135deg, #0f0f1a 0%, #1a1a2e 50%, #0f0f1a 100%)',
//       display: 'flex',
//       flexDirection: 'column',
//       alignItems: 'center',
//       justifyContent: 'center',
//       position: 'relative',
//       overflow: 'hidden'
//     }}>
//       {/* Glowing background orbs */}
//       <div style={{
//         position: 'absolute', width: '400px', height: '400px',
//         background: 'radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)',
//         top: '10%', left: '10%', borderRadius: '50%', pointerEvents: 'none'
//       }} />
//       <div style={{
//         position: 'absolute', width: '300px', height: '300px',
//         background: 'radial-gradient(circle, rgba(139,92,246,0.1) 0%, transparent 70%)',
//         bottom: '10%', right: '10%', borderRadius: '50%', pointerEvents: 'none'
//       }} />

//       {/* Header */}
//       <div className="text-center mb-12" style={{ zIndex: 1 }}>
//         <div style={{
//           display: 'inline-flex', alignItems: 'center', gap: '8px',
//           background: 'rgba(99,102,241,0.15)',
//           border: '1px solid rgba(99,102,241,0.3)',
//           borderRadius: '20px', padding: '6px 16px', marginBottom: '20px'
//         }}>
//           <span style={{ color: '#818cf8', fontSize: '12px', fontWeight: '600', letterSpacing: '1px' }}>
//             POWERED BY LOCAL AI · FREE & PRIVATE
//           </span>
//         </div>
//         <h1 style={{
//           fontSize: '56px', fontWeight: '800', lineHeight: '1.1',
//           background: 'linear-gradient(135deg, #ffffff 0%, #a5b4fc 50%, #8b5cf6 100%)',
//           WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
//           marginBottom: '16px'
//         }}>🐛 BugSense</h1>
//         <p style={{ color: '#94a3b8', fontSize: '18px', maxWidth: '480px', lineHeight: '1.6' }}>
//           AI-powered bug severity analyzer for Agile teams. Submit a bug, get instant analysis.
//         </p>
//       </div>

//       {/* Role Cards */}
//       <p style={{ color: '#64748b', marginBottom: '24px', fontSize: '14px', zIndex: 1 }}>
//         Select your role to continue
//       </p>

//       <div className="flex gap-6" style={{ zIndex: 1 }}>
//         {/* Tester Card */}
//         <div
//           onClick={() => navigate('/login/tester')}
//           style={{
//             background: 'linear-gradient(135deg, rgba(30,30,60,0.8) 0%, rgba(20,20,45,0.9) 100%)',
//             border: '1px solid rgba(99,102,241,0.2)',
//             borderRadius: '20px', padding: '36px 32px',
//             width: '220px', textAlign: 'center', cursor: 'pointer',
//             transition: 'all 0.3s ease',
//             backdropFilter: 'blur(10px)'
//           }}
//           onMouseOver={e => {
//             e.currentTarget.style.border = '1px solid rgba(99,102,241,0.7)'
//             e.currentTarget.style.transform = 'translateY(-6px)'
//             e.currentTarget.style.boxShadow = '0 20px 40px rgba(99,102,241,0.2)'
//           }}
//           onMouseOut={e => {
//             e.currentTarget.style.border = '1px solid rgba(99,102,241,0.2)'
//             e.currentTarget.style.transform = 'translateY(0)'
//             e.currentTarget.style.boxShadow = 'none'
//           }}
//         >
//           <div style={{
//             fontSize: '48px', marginBottom: '16px',
//             background: 'linear-gradient(135deg, rgba(99,102,241,0.2), rgba(139,92,246,0.2))',
//             borderRadius: '16px', padding: '12px', display: 'inline-block'
//           }}>🧪</div>
//           <h2 style={{ color: '#ffffff', fontSize: '20px', fontWeight: '700', marginBottom: '8px' }}>Tester</h2>
//           <p style={{ color: '#64748b', fontSize: '13px', lineHeight: '1.5' }}>
//             Submit and track bug reports with AI analysis
//           </p>
//           <div style={{
//             marginTop: '20px',
//             background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
//             borderRadius: '10px', padding: '8px 0',
//             color: 'white', fontSize: '13px', fontWeight: '600'
//           }}>
//             Login as Tester →
//           </div>
//         </div>

//         {/* Developer Card */}
//         <div
//           onClick={() => navigate('/login/developer')}
//           style={{
//             background: 'linear-gradient(135deg, rgba(30,30,60,0.8) 0%, rgba(20,20,45,0.9) 100%)',
//             border: '1px solid rgba(34,197,94,0.2)',
//             borderRadius: '20px', padding: '36px 32px',
//             width: '220px', textAlign: 'center', cursor: 'pointer',
//             transition: 'all 0.3s ease', backdropFilter: 'blur(10px)'
//           }}
//           onMouseOver={e => {
//             e.currentTarget.style.border = '1px solid rgba(34,197,94,0.7)'
//             e.currentTarget.style.transform = 'translateY(-6px)'
//             e.currentTarget.style.boxShadow = '0 20px 40px rgba(34,197,94,0.2)'
//           }}
//           onMouseOut={e => {
//             e.currentTarget.style.border = '1px solid rgba(34,197,94,0.2)'
//             e.currentTarget.style.transform = 'translateY(0)'
//             e.currentTarget.style.boxShadow = 'none'
//           }}
//         >
//           <div style={{
//             fontSize: '48px', marginBottom: '16px',
//             background: 'linear-gradient(135deg, rgba(34,197,94,0.2), rgba(16,185,129,0.2))',
//             borderRadius: '16px', padding: '12px', display: 'inline-block'
//           }}>💻</div>
//           <h2 style={{ color: '#ffffff', fontSize: '20px', fontWeight: '700', marginBottom: '8px' }}>
//             Developer
//           </h2>
//           <p style={{ color: '#64748b', fontSize: '13px', lineHeight: '1.5' }}>
//             View assigned bugs and submit fixes
//           </p>
//           <div style={{
//             marginTop: '20px',
//             background: 'linear-gradient(135deg, #22c55e, #10b981)',
//             borderRadius: '10px', padding: '8px 0',
//             color: 'white', fontSize: '13px', fontWeight: '600'
//           }}>
//             Login as Developer →
//           </div>
//         </div>

//         {/* Project Manager Card */}
//         <div
//           onClick={() => navigate('/login/project_manager')}
//           style={{
//             background: 'linear-gradient(135deg, rgba(30,30,60,0.8) 0%, rgba(20,20,45,0.9) 100%)',
//             border: '1px solid rgba(139,92,246,0.2)',
//             borderRadius: '20px', padding: '36px 32px',
//             width: '220px', textAlign: 'center', cursor: 'pointer',
//             transition: 'all 0.3s ease',
//             backdropFilter: 'blur(10px)'
//           }}
//           onMouseOver={e => {
//             e.currentTarget.style.border = '1px solid rgba(139,92,246,0.7)'
//             e.currentTarget.style.transform = 'translateY(-6px)'
//             e.currentTarget.style.boxShadow = '0 20px 40px rgba(139,92,246,0.2)'
//           }}
//           onMouseOut={e => {
//             e.currentTarget.style.border = '1px solid rgba(139,92,246,0.2)'
//             e.currentTarget.style.transform = 'translateY(0)'
//             e.currentTarget.style.boxShadow = 'none'
//           }}
//         >
//           <div style={{
//             fontSize: '48px', marginBottom: '16px',
//             background: 'linear-gradient(135deg, rgba(139,92,246,0.2), rgba(167,139,250,0.2))',
//             borderRadius: '16px', padding: '12px', display: 'inline-block'
//           }}>📊</div>
//           <h2 style={{ color: '#ffffff', fontSize: '20px', fontWeight: '700', marginBottom: '8px' }}>Project Manager</h2>
//           <p style={{ color: '#64748b', fontSize: '13px', lineHeight: '1.5' }}>
//             View dashboard and prioritize sprint bugs
//           </p>
//           <div style={{
//             marginTop: '20px',
//             background: 'linear-gradient(135deg, #8b5cf6, #a78bfa)',
//             borderRadius: '10px', padding: '8px 0',
//             color: 'white', fontSize: '13px', fontWeight: '600'
//           }}>
//             Login as PM →
//           </div>
//         </div>
//       </div>

//       {/* Bottom tag */}
//       <p style={{ color: '#334155', fontSize: '12px', marginTop: '48px', zIndex: 1 }}>
//         SEPM Project · Agile Methodology · Built with Ollama + Llama3
//       </p>
//     </div>
//   )
// }

import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useEffect } from 'react'

const roles = [
  {
    key: 'tester',
    icon: '🧪',
    label: 'Tester',
    desc: 'Submit and track bug reports with AI analysis',
    btn: 'Login as Tester →',
    accent: '#6366f1',
    glow: 'rgba(99,102,241,0.2)'
  },
  {
    key: 'developer',
    icon: '💻',
    label: 'Developer',
    desc: 'View assigned bugs and submit fixes',
    btn: 'Login as Developer →',
    accent: '#22c55e',
    glow: 'rgba(34,197,94,0.2)'
  },
  {
    key: 'project_manager',
    icon: '📊',
    label: 'Project Manager',
    desc: 'View dashboard and prioritize sprint bugs',
    btn: 'Login as PM →',
    accent: '#8b5cf6',
    glow: 'rgba(139,92,246,0.2)'
  }
]

export default function Landing() {
  const navigate = useNavigate()
  const { user } = useAuth()

  useEffect(() => {
    if (user?.role === 'tester') navigate('/submit')
    if (user?.role === 'project_manager') navigate('/dashboard')
    if (user?.role === 'developer') navigate('/dev-portal')
  }, [user])

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0f0f1a 0%, #1a1a2e 50%, #0f0f1a 100%)',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      position: 'relative', overflow: 'hidden', padding: '20px'
    }}>
      {/* Glow orbs */}
      <div style={{
        position: 'absolute', width: '400px', height: '400px',
        background: 'radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)',
        top: '5%', left: '5%', borderRadius: '50%', pointerEvents: 'none'
      }} />
      <div style={{
        position: 'absolute', width: '300px', height: '300px',
        background: 'radial-gradient(circle, rgba(139,92,246,0.08) 0%, transparent 70%)',
        bottom: '5%', right: '5%', borderRadius: '50%', pointerEvents: 'none'
      }} />

      {/* Badge */}
      <div style={{
        background: 'rgba(99,102,241,0.15)',
        border: '1px solid rgba(99,102,241,0.3)',
        borderRadius: '20px', padding: '6px 16px', marginBottom: '20px', zIndex: 1
      }}>
        <span style={{ color: '#818cf8', fontSize: '12px', fontWeight: '600', letterSpacing: '1px' }}>
          POWERED BY LOCAL AI · FREE & PRIVATE
        </span>
      </div>

      {/* Title */}
      <h1 style={{
        fontSize: '52px', fontWeight: '800', lineHeight: '1.1',
        background: 'linear-gradient(135deg, #ffffff 0%, #a5b4fc 50%, #8b5cf6 100%)',
        WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
        marginBottom: '12px', textAlign: 'center', zIndex: 1
      }}>
        🐛 BugSense
      </h1>
      <p style={{
        color: '#94a3b8', fontSize: '16px', textAlign: 'center',
        marginBottom: '40px', maxWidth: '440px', lineHeight: '1.6', zIndex: 1
      }}>
        AI-powered bug severity analyzer for Agile teams.<br />
        Submit a bug, get instant analysis.
      </p>

      <p style={{ color: '#64748b', marginBottom: '24px', fontSize: '14px', zIndex: 1 }}>
        Select your role to continue
      </p>

      {/* Role Cards */}
      <div style={{
        display: 'flex', gap: '20px', flexWrap: 'wrap',
        justifyContent: 'center', zIndex: 1
      }}>
        {roles.map(r => (
          <div
            key={r.key}
            onClick={() => navigate(`/login/${r.key}`)}
            style={{
              background: 'linear-gradient(135deg, rgba(30,30,60,0.8), rgba(20,20,45,0.9))',
              border: `1px solid ${r.accent}30`,
              borderRadius: '20px', padding: '32px 28px',
              width: '200px', textAlign: 'center', cursor: 'pointer',
              transition: 'all 0.3s ease', backdropFilter: 'blur(10px)'
            }}
            onMouseOver={e => {
              e.currentTarget.style.border = `1px solid ${r.accent}90`
              e.currentTarget.style.transform = 'translateY(-6px)'
              e.currentTarget.style.boxShadow = `0 20px 40px ${r.glow}`
            }}
            onMouseOut={e => {
              e.currentTarget.style.border = `1px solid ${r.accent}30`
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.boxShadow = 'none'
            }}
          >
            <div style={{
              fontSize: '44px', marginBottom: '14px',
              background: `linear-gradient(135deg, ${r.accent}30, ${r.accent}10)`,
              borderRadius: '14px', padding: '10px', display: 'inline-block'
            }}>
              {r.icon}
            </div>
            <h2 style={{
              color: '#ffffff', fontSize: '18px',
              fontWeight: '700', marginBottom: '8px'
            }}>
              {r.label}
            </h2>
            <p style={{ color: '#64748b', fontSize: '12px', lineHeight: '1.5', marginBottom: '18px' }}>
              {r.desc}
            </p>
            <div style={{
              background: `linear-gradient(135deg, ${r.accent}, ${r.accent}cc)`,
              borderRadius: '10px', padding: '8px 0',
              color: 'white', fontSize: '13px', fontWeight: '600'
            }}>
              {r.btn}
            </div>
          </div>
        ))}
      </div>

      <p style={{ color: '#1e293b', fontSize: '12px', marginTop: '40px', zIndex: 1 }}>
        SEPM Project · Agile Methodology · Ollama + Llama3
      </p>
    </div>
  )
}