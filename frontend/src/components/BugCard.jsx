// import SeverityBadge from './SeverityBadge'
// import { useNavigate } from 'react-router-dom'

// export default function BugCard({ bug }) {
//   const navigate = useNavigate()

//   return (
//     <div
//       onClick={() => navigate(`/bug/${bug.id}`)}
//       className="bg-white border rounded-lg p-4 shadow-sm hover:shadow-md cursor-pointer transition"
//     >
//       <div className="flex justify-between items-start">
//         <h3 className="font-semibold text-gray-800">{bug.title}</h3>
//         <span className="text-xs text-gray-400">#{bug.id}</span>
//       </div>
//       <p className="text-sm text-gray-500 mt-1 line-clamp-2">{bug.description}</p>
//       <div className="flex gap-2 mt-3">
//         <SeverityBadge label={bug.severity} />
//         <SeverityBadge label={bug.priority} />
//       </div>
//       <div className="text-xs text-gray-400 mt-2">
//         Submitted by: {bug.submitted_by} · {new Date(bug.created_at).toLocaleDateString()}
//       </div>
//     </div>
//   )
// }

import SeverityBadge from './SeverityBadge'
import { useNavigate } from 'react-router-dom'

export default function BugCard({ bug }) {
  const navigate = useNavigate()

  return (
    <div
      onClick={() => navigate(`/bug/${bug.id}`)}
      style={{
        background: 'linear-gradient(135deg, rgba(26,26,46,0.95), rgba(15,15,30,0.98))',
        border: '1px solid rgba(99,102,241,0.15)',
        borderRadius: '16px', padding: '20px', cursor: 'pointer',
        transition: 'all 0.25s ease'
      }}
      onMouseOver={e => {
        e.currentTarget.style.border = '1px solid rgba(99,102,241,0.5)'
        e.currentTarget.style.transform = 'translateY(-3px)'
        e.currentTarget.style.boxShadow = '0 12px 30px rgba(99,102,241,0.12)'
      }}
      onMouseOut={e => {
        e.currentTarget.style.border = '1px solid rgba(99,102,241,0.15)'
        e.currentTarget.style.transform = 'translateY(0)'
        e.currentTarget.style.boxShadow = 'none'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
        <h3 style={{ color: '#e2e8f0', fontSize: '15px', fontWeight: '600', flex: 1, marginRight: '8px' }}>
          {bug.title}
        </h3>
        <span style={{ color: '#334155', fontSize: '11px', fontWeight: '600' }}>#{bug.id}</span>
      </div>
      <p style={{ color: '#475569', fontSize: '13px', marginBottom: '14px', lineHeight: '1.5',
        overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical'
      }}>
        {bug.description}
      </p>
      <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
        <SeverityBadge label={bug.severity} />
        <SeverityBadge label={bug.priority} />
      </div>
      <div style={{ color: '#334155', fontSize: '11px', display: 'flex', justifyContent: 'space-between' }}>
        <span>👤 {bug.submitted_by}</span>
        <span>{new Date(bug.created_at + 'Z').toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}</span>
      </div>
    </div>
  )
}