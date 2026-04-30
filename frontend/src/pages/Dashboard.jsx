// import { useEffect, useState } from 'react'
// import { getAllBugs, getStats } from '../api/api'
// import BugCard from '../components/BugCard'
// import SeverityBadge from '../components/SeverityBadge'

// export default function Dashboard() {
//   const [bugs, setBugs] = useState([])
//   const [stats, setStats] = useState(null)
//   const [filter, setFilter] = useState('All')
//   const [loading, setLoading] = useState(true)

//   useEffect(() => {
//     Promise.all([getAllBugs(), getStats()]).then(([bugsRes, statsRes]) => {
//       setBugs(bugsRes.data)
//       setStats(statsRes.data)
//       setLoading(false)
//     })
//   }, [])

//   const severities = ['All', 'Critical', 'High', 'Medium', 'Low']
//   const filtered = filter === 'All' ? bugs : bugs.filter(b => b.severity === filter)

//   if (loading) return <div className="text-center mt-20 text-gray-400">Loading dashboard...</div>

//   return (
//     <div className="max-w-4xl mx-auto mt-8 px-4">
//       <h1 className="text-2xl font-bold text-gray-800 mb-1">📊 Project Manager Dashboard</h1>
//       <p className="text-sm text-gray-500 mb-6">Overview of all reported bugs and their severity.</p>

//       {/* Stats Row */}
//       {stats && (
//         <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
//           <StatCard label="Total Bugs" value={stats.total} color="indigo" />
//           <StatCard label="Critical" value={stats.by_severity?.Critical || 0} color="red" />
//           <StatCard label="High" value={stats.by_severity?.High || 0} color="orange" />
//           <StatCard label="Urgent Priority" value={stats.by_priority?.Urgent || 0} color="pink" />
//         </div>
//       )}

//       {/* Severity Filter */}
//       <div className="flex gap-2 mb-4 flex-wrap">
//         {severities.map(s => (
//           <button
//             key={s}
//             onClick={() => setFilter(s)}
//             className={`px-3 py-1 rounded-full text-sm border transition ${
//               filter === s
//                 ? 'bg-indigo-600 text-white border-indigo-600'
//                 : 'bg-white text-gray-600 border-gray-300 hover:border-indigo-400'
//             }`}
//           >
//             {s}
//           </button>
//         ))}
//       </div>

//       {/* Bug Cards Grid */}
//       {filtered.length === 0 ? (
//         <p className="text-gray-400 text-sm text-center mt-10">No bugs found for this filter.</p>
//       ) : (
//         <div className="grid md:grid-cols-2 gap-4">
//           {filtered.map(bug => <BugCard key={bug.id} bug={bug} />)}
//         </div>
//       )}
//     </div>
//   )
// }

// function StatCard({ label, value, color }) {
//   const colors = {
//     indigo: 'bg-indigo-50 text-indigo-700',
//     red: 'bg-red-50 text-red-700',
//     orange: 'bg-orange-50 text-orange-700',
//     pink: 'bg-pink-50 text-pink-700'
//   }
//   return (
//     <div className={`rounded-xl p-4 ${colors[color]}`}>
//       <p className="text-2xl font-bold">{value}</p>
//       <p className="text-xs font-medium mt-0.5">{label}</p>
//     </div>
//   )
// }

import { useEffect, useState } from 'react'
import { getAllBugs, getStats } from '../api/api'
import BugCard from '../components/BugCard'

const severities = ['All', 'Critical', 'High', 'Medium', 'Low']

export default function Dashboard() {
  const [bugs, setBugs] = useState([])
  const [stats, setStats] = useState(null)
  const [filter, setFilter] = useState('All')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([getAllBugs(), getStats()]).then(([b, s]) => {
      setBugs(b.data); setStats(s.data); setLoading(false)
    })
  }, [])

  // const filtered = filter === 'All' ? bugs : bugs.filter(b => b.severity === filter)
  const severityOrder = { Critical: 1, High: 2, Medium: 3, Low: 4 }
  const filtered = (filter === 'All' ? bugs : bugs.filter(b => b.severity === filter))
  .sort((a, b) => (severityOrder[a.severity] || 5) - (severityOrder[b.severity] || 5))

  if (loading) return (
    <div style={{ minHeight: '100vh', background: '#0f0f1a', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <p style={{ color: '#475569' }}>Loading dashboard...</p>
    </div>
  )

  const statCards = [
    { label: 'Total Bugs', value: stats?.total || 0, color: '#6366f1', glow: 'rgba(99,102,241,0.2)' },
    { label: 'Critical', value: stats?.by_severity?.Critical || 0, color: '#ef4444', glow: 'rgba(239,68,68,0.2)' },
    { label: 'High', value: stats?.by_severity?.High || 0, color: '#f97316', glow: 'rgba(249,115,22,0.2)' },
    { label: 'Urgent Priority', value: stats?.by_priority?.Urgent || 0, color: '#ec4899', glow: 'rgba(236,72,153,0.2)' },
  ]

  return (
    <div style={{
      minHeight: 'calc(100vh - 65px)',
      background: 'linear-gradient(135deg, #0f0f1a 0%, #1a1a2e 100%)',
      padding: '40px 20px'
    }}>
      <div style={{ maxWidth: '960px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ marginBottom: '28px' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            background: 'rgba(139,92,246,0.1)', border: '1px solid rgba(139,92,246,0.2)',
            borderRadius: '20px', padding: '4px 12px', marginBottom: '12px'
          }}>
            <span style={{ color: '#a78bfa', fontSize: '12px', fontWeight: '600' }}>PROJECT MANAGER PORTAL</span>
          </div>
          <h1 style={{ color: '#ffffff', fontSize: '28px', fontWeight: '800', marginBottom: '6px' }}>
            📊 Bug Dashboard
          </h1>
          <p style={{ color: '#64748b', fontSize: '14px' }}>
            Overview of all reported bugs. Use filters to prioritize your sprint.
          </p>
        </div>

        {/* Stat Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '28px' }}>
          {statCards.map(s => (
            <div key={s.label} style={{
              background: 'linear-gradient(135deg, rgba(26,26,46,0.95), rgba(15,15,30,0.98))',
              border: `1px solid ${s.color}30`,
              borderRadius: '16px', padding: '20px',
              boxShadow: `0 0 30px ${s.glow}`
            }}>
              <p style={{ color: s.color, fontSize: '32px', fontWeight: '800', marginBottom: '4px' }}>{s.value}</p>
              <p style={{ color: '#64748b', fontSize: '12px', fontWeight: '600' }}>{s.label}</p>
            </div>
          ))}
        </div>

        {/* Filter Tabs */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '20px', flexWrap: 'wrap' }}>
          {severities.map(s => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              style={{
                padding: '7px 16px', borderRadius: '20px',
                fontSize: '13px', fontWeight: '600', cursor: 'pointer',
                transition: 'all 0.2s',
                background: filter === s ? 'linear-gradient(135deg, #6366f1, #8b5cf6)' : 'rgba(255,255,255,0.04)',
                border: filter === s ? '1px solid #6366f1' : '1px solid rgba(255,255,255,0.08)',
                color: filter === s ? '#ffffff' : '#64748b'
              }}
            >
              {s}
            </button>
          ))}
          <span style={{ color: '#334155', fontSize: '13px', alignSelf: 'center', marginLeft: '4px' }}>
            {filtered.length} bug{filtered.length !== 1 ? 's' : ''}
          </span>
        </div>

        {/* Bug Grid */}
        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px', color: '#334155' }}>
            <p style={{ fontSize: '32px', marginBottom: '8px' }}>🎉</p>
            <p style={{ fontSize: '15px' }}>No bugs with this severity level.</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '16px' }}>
            {filtered.map(bug => <BugCard key={bug.id} bug={bug} />)}
          </div>
        )}
      </div>
    </div>
  )
}