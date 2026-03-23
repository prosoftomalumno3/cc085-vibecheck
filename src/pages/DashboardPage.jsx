import { Link } from 'react-router-dom'
import { demoStats, demoHistory } from '../lib/demoData'
export default function DashboardPage() {
  const vibeColor = (s) => s >= 70 ? 'text-success' : s >= 50 ? 'text-warning' : 'text-danger'
  return (
    <div className="stagger">
      <div className="flex items-center justify-between mb-8"><div><h1 className="text-2xl font-bold text-text-primary tracking-tight">Dashboard</h1><p className="text-sm text-text-secondary mt-1">Tu pulso de autenticidad Gen Z</p></div><Link to="/checker" className="btn-primary text-sm">✨ Nuevo VibeCheck</Link></div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { icon: '✨', label: 'Checks totales', value: demoStats.totalChecks },
          { icon: '🎯', label: 'Vibe Score medio', value: demoStats.avgVibe, change: vibeColor(demoStats.avgVibe) === 'text-warning' ? '⚠️ Mejorable' : '' },
          { icon: '😬', label: 'Cringe medio', value: `${demoStats.avgCringe}%`, change: '↓ Bajar' },
          { icon: '✅', label: 'Copies mejorados', value: demoStats.improvedCopies },
        ].map((s, i) => (
          <div key={i} className="glass glass-hover p-5"><div className="flex items-start justify-between mb-3"><span className="text-2xl">{s.icon}</span>{s.change && <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-warning/10 text-warning">{s.change}</span>}</div><p className="text-2xl font-bold text-text-primary">{s.value}</p><p className="text-xs text-text-secondary mt-1">{s.label}</p></div>
        ))}
      </div>
      <div className="glass p-6"><h2 className="text-sm font-semibold text-text-primary mb-4">📋 Últimos checks</h2><div className="space-y-3">{demoHistory.map((h) => (
        <div key={h.id} className="p-4 rounded-xl bg-surface-primary/50 border border-border-subtle"><div className="flex items-center justify-between mb-2"><div className="flex items-center gap-2"><span className="badge badge-active text-xs">{h.platform}</span></div><div className="flex items-center gap-4"><div className="text-right"><p className={`text-xl font-bold ${vibeColor(h.vibe_score)}`}>{h.vibe_score}</p><p className="text-[0.6rem] text-text-muted">Vibe</p></div><div className="text-right"><p className="text-xl font-bold text-danger">{h.cringe}%</p><p className="text-[0.6rem] text-text-muted">Cringe</p></div></div></div><p className="text-xs text-text-secondary italic truncate">"{h.original}"</p></div>
      ))}</div></div>
    </div>
  )
}
