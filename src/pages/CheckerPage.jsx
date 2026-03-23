import { useState } from 'react'
import { demoPlatforms } from '../lib/demoData'

const analyzeText = (text) => {
  const cringeWords = { 'fellow kids': { type: 'cringe', reason: 'Meme de auto-sabotaje. Las marcas que dicen esto se vuelven meme.' }, 'lit': { type: 'outdated', reason: '"Lit" peaked en 2019. Usarlo en 2026 = desconexión.' }, 'bussin': { type: 'outdated', reason: 'Tendencia de 2021. Ahora suena corporativo forzado.' }, 'yolo': { type: 'cringe', reason: 'Término de 2012. Señal de falta de actualización cultural.' }, 'slay': { type: 'outdated', reason: 'Oversaturado. Cada marca lo usa, ha perdido autenticidad.' }, 'no cap': { type: 'outdated', reason: 'Era fresco en 2020. Ahora suena a marca intentando ser cool.' }, 'disruptivo': { type: 'buzzword', reason: 'Jerga startup genérica. La Gen Z valora claridad, no hype.' }, 'game-changing': { type: 'buzzword', reason: 'Vacío sin evidencia concreta.' }, 'millennials': { type: 'cringe', reason: 'No agrupes generaciones en tu copy. Suena a PowerPoint corporativo.' }, }
  const issues = []; const lower = text.toLowerCase()
  Object.entries(cringeWords).forEach(([word, data]) => { if (lower.includes(word)) issues.push({ word, ...data }) })
  if (lower.includes('sostenib') && !lower.includes('dato') && !lower.includes('%')) issues.push({ word: 'sostenible', type: 'warning', reason: 'Posible greenwashing. La Gen Z exige datos concretos, no declaraciones genéricas.' })
  if (lower.includes('oferta') && (lower.includes('expira') || lower.includes('últim'))) issues.push({ word: 'urgencia artificial', type: 'cringe', reason: 'Las tácticas de presión generan rechazo en la Gen Z. Valoran transparencia, no presión.' })
  const cringe = Math.min(95, Math.max(5, issues.length * 18 + Math.floor(Math.random() * 15)))
  const authenticity = Math.max(5, 95 - cringe + Math.floor(Math.random() * 10) - 5)
  const vibe = Math.round((authenticity * 0.6 + (100 - cringe) * 0.4))
  const rewrite = issues.length > 2 ? 'Menos slang, más verdad. Muestra resultados reales. La Gen Z huele el marketing falso a kilómetros. Sé directo, sé honesto, sé real. 💬' : issues.length > 0 ? 'Casi, pero ajusta las palabras señaladas. Recuerda: la autenticidad siempre gana al hype. ✅' : '¡Tu copy pasa el vibe check! Suena auténtico y conecta sin forzar. 🔥'
  return { vibe_score: vibe, authenticity, cringe, cultural_fit: Math.round(vibe * 0.9 + Math.random() * 10), issues, rewrite }
}

export default function CheckerPage() {
  const [text, setText] = useState('')
  const [platform, setPlatform] = useState('TikTok')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)

  const handleCheck = async () => {
    if (!text.trim()) return
    setLoading(true); setResult(null)
    await new Promise(r => setTimeout(r, 1500 + Math.random() * 2000))
    setResult(analyzeText(text)); setLoading(false)
  }

  const vibeColor = (s) => s >= 70 ? 'text-success' : s >= 50 ? 'text-warning' : 'text-danger'
  const vibeBg = (s) => s >= 70 ? 'from-success/20 to-success/5' : s >= 50 ? 'from-warning/20 to-warning/5' : 'from-danger/20 to-danger/5'
  const typeEmoji = { cringe: '😬', outdated: '📅', buzzword: '💨', warning: '⚠️' }
  const typeLabel = { cringe: 'Cringe', outdated: 'Desactualizado', buzzword: 'Buzzword vacío', warning: 'Alerta ética' }

  return (
    <div className="stagger">
      <div className="mb-8"><h1 className="text-2xl font-bold text-text-primary tracking-tight">✨ VibeCheck</h1><p className="text-sm text-text-secondary mt-1">Pega tu copy y descubre si pasa el filtro Gen Z</p></div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="glass p-6">
            <label className="block text-xs font-medium text-text-secondary mb-2">📝 Tu copy / guion</label>
            <textarea value={text} onChange={(e) => setText(e.target.value)} className="input-field resize-none" rows={5} placeholder='Pega tu texto de campaña, guion de TikTok o copy de anuncio...' />
            <p className="text-[0.65rem] text-text-muted mt-1">{text.length} caracteres</p>
          </div>
          <div className="glass p-6">
            <label className="block text-xs font-medium text-text-secondary mb-3">📱 Plataforma destino</label>
            <div className="grid grid-cols-2 gap-2">{demoPlatforms.map((p) => (<button key={p} onClick={() => setPlatform(p)} className={`p-2.5 rounded-xl text-xs font-medium transition-all ${platform === p ? 'bg-prosoftom-red/10 border border-prosoftom-red/25 text-prosoftom-red-light' : 'bg-surface-primary border border-border-subtle text-text-secondary hover:border-border-default'}`}>{p}</button>))}</div>
          </div>
          <button onClick={handleCheck} disabled={!text.trim() || loading} className="btn-primary w-full py-4 text-base disabled:opacity-50">{loading ? '✨ Analizando vibes...' : '✨ Run VibeCheck'}</button>
        </div>

        <div>
          {loading ? (
            <div className="glass p-8 space-y-3 animate-pulse"><div className="skeleton h-20 w-full rounded-xl" /><div className="skeleton h-4 w-3/4" /><div className="skeleton h-4 w-1/2" /><div className="skeleton h-16 w-full rounded-xl" /></div>
          ) : result ? (
            <div className="space-y-4 animate-fade-in-up">
              <div className="grid grid-cols-2 gap-3">
                <div className={`glass p-5 text-center bg-gradient-to-br ${vibeBg(result.vibe_score)}`}><p className="text-xs text-text-muted mb-1">VIBE SCORE</p><p className={`text-4xl font-bold ${vibeColor(result.vibe_score)}`}>{result.vibe_score}</p></div>
                <div className={`glass p-5 text-center bg-gradient-to-br ${vibeBg(100 - result.cringe)}`}><p className="text-xs text-text-muted mb-1">😬 CRINGE</p><p className={`text-4xl font-bold ${vibeColor(100 - result.cringe)}`}>{result.cringe}%</p></div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="glass p-4 text-center"><p className="text-xs text-text-muted mb-1">Autenticidad</p><p className={`text-2xl font-bold ${vibeColor(result.authenticity)}`}>{result.authenticity}</p></div>
                <div className="glass p-4 text-center"><p className="text-xs text-text-muted mb-1">Cultural Fit</p><p className={`text-2xl font-bold ${vibeColor(result.cultural_fit)}`}>{result.cultural_fit}</p></div>
              </div>

              {result.issues.length > 0 && (
                <div className="glass p-6"><h3 className="text-sm font-semibold text-text-primary mb-3">🚨 Palabras señaladas</h3><div className="space-y-2">{result.issues.map((i, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-danger/5 border border-danger/15"><div className="flex items-center gap-2 mb-1"><span>{typeEmoji[i.type]}</span><code className="text-sm font-bold text-danger">"{i.word}"</code><span className="text-[0.6rem] px-1.5 py-0.5 rounded-full bg-danger/10 text-danger">{typeLabel[i.type]}</span></div><p className="text-xs text-text-secondary ml-6">{i.reason}</p></div>
                ))}</div></div>
              )}

              <div className="glass p-6 bg-gradient-to-br from-success/5 to-success/0"><h3 className="text-sm font-semibold text-text-primary mb-2">✅ Sugerencia de rewrite</h3><p className="text-sm text-text-secondary leading-relaxed italic">{result.rewrite}</p></div>
            </div>
          ) : (
            <div className="glass p-8"><div className="empty-state py-12"><div className="empty-state-icon">✨</div><div className="empty-state-title">¿Tu copy pasa el vibe check?</div><div className="empty-state-description">Pega tu texto, selecciona la plataforma y descubre si tu mensaje conecta con la Gen Z o genera cringe.</div></div></div>
          )}
        </div>
      </div>
    </div>
  )
}
