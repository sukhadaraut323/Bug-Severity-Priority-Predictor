// import { useAuth } from '../context/AuthContext'
// import { useNavigate } from 'react-router-dom'

// export default function Navbar() {
//   const { user, logout } = useAuth()
//   const navigate = useNavigate()

//   const handleLogout = () => {
//     logout()
//     navigate('/')
//   }

//   return (
//     <nav className="bg-indigo-700 text-white px-6 py-3 flex justify-between items-center shadow">
//       <span className="font-bold text-xl tracking-wide">🐛 BugSense</span>
//       {user && (
//         <div className="flex items-center gap-4">
//           <span className="text-sm text-indigo-200">
//             {user.username} · <span className="capitalize">{user.role.replace('_', ' ')}</span>
//           </span>
//           <button
//             onClick={handleLogout}
//             className="bg-indigo-500 hover:bg-indigo-400 px-3 py-1 rounded text-sm"
//           >
//             Logout
//           </button>
//         </div>
//       )}
//     </nav>
//   )
// }

import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <nav style={{
      background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
      borderBottom: '1px solid rgba(99, 102, 241, 0.3)'
    }} className="px-6 py-4 flex justify-between items-center sticky top-0 z-50 backdrop-blur-sm">
      <div className="flex items-center gap-3">
        <div style={{
          background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
          borderRadius: '10px',
          padding: '6px 10px',
          fontSize: '18px'
        }}>🐛</div>
        <div>
          <span className="font-bold text-xl text-white tracking-wide">BugSense</span>
          <span style={{ color: '#6366f1' }} className="text-xs ml-2 font-medium">AI-Powered</span>
        </div>
      </div>

      {user?.role === 'tester' && (
        <button
          onClick={() => navigate('/retest')}
          style={{
            background: 'rgba(249,115,22,0.15)',
            border: '1px solid rgba(249,115,22,0.3)',
            color: '#fb923c', borderRadius: '8px',
            padding: '6px 12px', fontSize: '13px',
            cursor: 'pointer', fontWeight: '600'
          }}>
          🔁 Retest Queue
        </button>
      )}
      {user?.role === 'developer' && (
        <button
          onClick={() => navigate('/dev-portal')}
          style={{
            background: 'rgba(34,197,94,0.15)',
            border: '1px solid rgba(34,197,94,0.3)',
            color: '#4ade80', borderRadius: '8px',
            padding: '6px 12px', fontSize: '13px',
            cursor: 'pointer', fontWeight: '600'
          }}>
          💻 My Bugs
        </button>
      )}

      {user && (
        <div className="flex items-center gap-4">
          <div style={{
            background: 'rgba(99, 102, 241, 0.15)',
            border: '1px solid rgba(99, 102, 241, 0.3)',
            borderRadius: '20px',
            padding: '6px 14px'
          }} className="flex items-center gap-2">
            <div style={{
              width: '28px', height: '28px',
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '12px', fontWeight: 'bold'
            }}>
              {user.username[0].toUpperCase()}
            </div>
            <div>
              <p className="text-white text-sm font-medium leading-none">{user.username}</p>
              <p style={{ color: '#818cf8' }} className="text-xs capitalize leading-none mt-0.5">
                {user.role.replace('_', ' ')}
              </p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            style={{
              background: 'rgba(239, 68, 68, 0.15)',
              border: '1px solid rgba(239, 68, 68, 0.3)',
              color: '#f87171',
              borderRadius: '8px',
              padding: '6px 14px',
              fontSize: '13px',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
            onMouseOver={e => e.target.style.background = 'rgba(239, 68, 68, 0.25)'}
            onMouseOut={e => e.target.style.background = 'rgba(239, 68, 68, 0.15)'}
          >
            Logout
          </button>
        </div>
      )}
    </nav>
  )
}