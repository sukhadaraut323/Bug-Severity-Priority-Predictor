// const colors = {
//   Critical: 'bg-red-100 text-red-700 border border-red-300',
//   High:     'bg-orange-100 text-orange-700 border border-orange-300',
//   Medium:   'bg-yellow-100 text-yellow-700 border border-yellow-300',
//   Low:      'bg-green-100 text-green-700 border border-green-300',
//   Urgent:   'bg-red-100 text-red-700 border border-red-300',
//   Normal:   'bg-blue-100 text-blue-700 border border-blue-300',
// }

// export default function SeverityBadge({ label }) {
//   const style = colors[label] || 'bg-gray-100 text-gray-600'
//   return (
//     <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${style}`}>
//       {label}
//     </span>
//   )
// }

const colors = {
  Critical: { bg: 'rgba(239,68,68,0.15)',  border: 'rgba(239,68,68,0.4)',  text: '#f87171' },
  High:     { bg: 'rgba(249,115,22,0.15)', border: 'rgba(249,115,22,0.4)', text: '#fb923c' },
  Medium:   { bg: 'rgba(234,179,8,0.15)',  border: 'rgba(234,179,8,0.4)',  text: '#facc15' },
  Low:      { bg: 'rgba(34,197,94,0.15)',  border: 'rgba(34,197,94,0.4)',  text: '#4ade80' },
  Urgent:   { bg: 'rgba(239,68,68,0.15)',  border: 'rgba(239,68,68,0.4)',  text: '#f87171' },
  Normal:   { bg: 'rgba(99,102,241,0.15)', border: 'rgba(99,102,241,0.4)', text: '#818cf8' },
}

export default function SeverityBadge({ label }) {
  const c = colors[label] || { bg: 'rgba(100,116,139,0.15)', border: 'rgba(100,116,139,0.4)', text: '#94a3b8' }
  return (
    <span style={{
      background: c.bg, border: `1px solid ${c.border}`,
      color: c.text, borderRadius: '20px',
      padding: '3px 10px', fontSize: '11px', fontWeight: '700',
      letterSpacing: '0.5px'
    }}>
      {label}
    </span>
  )
}