export const demoUser = { id: 'demo-001', email: 'demo@vibecheck.ai', role: 'pro' }

export const demoHistory = [
  {
    id: 'vc-001', platform: 'TikTok', original: 'Hey fellow kids! 🤙 Our brand is totally lit and we slay! Come check out our bussin products that are no cap the GOAT. Use code YOLO for 10% off! #relatable',
    vibe_score: 23, authenticity: 15, cringe: 89, cultural_fit: 18,
    issues: [
      { word: 'fellow kids', type: 'cringe', reason: 'Meme que se usa para burlarse de las marcas que intentan ser "cool". Auto-sabotaje de credibilidad.' },
      { word: 'totally lit', type: 'outdated', reason: '"Lit" peaked en 2019. Usarlo en 2026 comunica desconexión generacional.' },
      { word: 'bussin', type: 'outdated', reason: 'Tendencia de 2021. Actualmente se asocia con contenido corporativo forzado.' },
      { word: 'YOLO', type: 'cringe', reason: 'Término de 2012. Transmite falta de actualización cultural grave.' },
    ],
    rewrite: '¿Buscas algo diferente? 👀 Creamos productos que realmente funcionan (sin marketing vacío). 10% off con el código HONEST. Link en bio.',
    created_at: '2026-03-20T10:00:00Z',
  },
  {
    id: 'vc-002', platform: 'Instagram Reels', original: 'Nuestra startup está disrupting el mercado con soluciones game-changing para millennials y genz',
    vibe_score: 38, authenticity: 32, cringe: 71, cultural_fit: 40,
    issues: [
      { word: 'disrupting', type: 'buzzword', reason: 'Jerga startup sobreutilizada. La Gen Z valora la claridad sobre el hype.' },
      { word: 'game-changing', type: 'buzzword', reason: 'Término vacío sin evidencia. Mejor mostrar resultados concretos.' },
      { word: 'millennials y genz', type: 'cringe', reason: 'Nunca agrupes generaciones. Suena a presentación de PowerPoint corporativa.' },
    ],
    rewrite: 'Hicimos algo nuevo. Sin buzz, sin hype. Solo algo que funciona para ti. ¿Lo pruebas? 💬',
    created_at: '2026-03-19T14:00:00Z',
  },
  {
    id: 'vc-003', platform: 'TikTok', original: 'Nos importa tu privacidad y trabajamos para ser más sostenibles cada día. Únete a nuestra comunidad de cambio.',
    vibe_score: 72, authenticity: 78, cringe: 22, cultural_fit: 68,
    issues: [
      { word: 'sostenibles', type: 'warning', reason: 'Cuidado con greenwashing. La Gen Z exige pruebas concretas, no declaraciones genéricas.' },
    ],
    rewrite: 'Nos importa tu privacidad (de verdad, aquí están nuestros datos). Y estamos reduciendo packaging un 30% este año. Dato real, no slogan.🌱',
    created_at: '2026-03-18T09:00:00Z',
  },
]

export const demoPlatforms = ['TikTok', 'Instagram Reels', 'YouTube Shorts', 'SMS/Push']
export const demoStats = { totalChecks: 34, avgVibe: 52, avgCringe: 48, improvedCopies: 28 }
