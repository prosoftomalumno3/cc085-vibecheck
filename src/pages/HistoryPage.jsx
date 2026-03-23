import { demoHistory } from '../lib/demoData'
export default function HistoryPage() {
  const vibeColor = (s) => s >= 70 ? 'text-success' : s >= 50 ? 'text-warning' : 'text-danger'
  return (
    <div className="stagger">
      <div className="mb-8"><h1 className="text-2xl font-bold text-text-primary tracking-tight">Historial</h1><p className="text-sm text-text-secondary mt-1">Todos tus vibe checks</p></div>
      <div className="space-y-4">{demoHistory.map((h) => (
        <div key={h.id} className="glass p-6">
          <div className="flex items-center justify-between mb-3"><span className="badge badge-active text-xs">{h.platform}</span><div className="flex gap-4"><div className="text-center"><p className={`text-xl font-bold ${vibeColor(h.vibe_score)}`}>{h.vibe_score}</p><p className="text-[0.6rem] text-text-muted">Vibe</p></div><div className="text-center"><p className="text-xl font-bold text-danger">{h.cringe}%</p><p className="text-[0.6rem] text-text-muted">Cringe</p></div></div></div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="p-3 rounded-xl bg-surface-primary border border-border-subtle"><p className="text-[0.6rem] text-text-muted uppercase mb-1">ORIGINAL</p><p className="text-xs text-text-secondary italic">"{h.original}"</p></div>
            <div className="p-3 rounded-xl bg-success/5 border border-success/15"><p className="text-[0.6rem] text-success uppercase mb-1">REWRITE SUGERIDO</p><p className="text-xs text-text-primary">"{h.rewrite}"</p></div>
          </div>
          {h.issues.length > 0 && <div className="flex flex-wrap gap-1 mt-3">{h.issues.map((i, idx) => (<span key={idx} className="text-[0.6rem] px-2 py-0.5 rounded-full bg-danger/10 text-danger">😬 {i.word}</span>))}</div>}
        </div>
      ))}</div>
    </div>
  )
}
