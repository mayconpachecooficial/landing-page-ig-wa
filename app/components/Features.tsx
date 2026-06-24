const features = [
  { icon: '⚡', title: 'Extração automática', description: 'Processamento em lote com delays inteligentes' },
  { icon: '🔒', title: 'Modo anônimo', description: 'Funciona sem login do Instagram' },
  { icon: '📊', title: 'Exportação Excel', description: 'Resultados organizados em planilha' },
  { icon: '💾', title: 'Checkpoint', description: 'Retome de onde parou a qualquer momento' },
  { icon: '🛡️', title: 'Detecção de bloqueio', description: 'Pausa automática em challenges' },
  { icon: '🎯', title: 'Alta precisão', description: 'Validação de números em formato E.164' },
]

export default function Features() {
  return (
    <section id="recursos" className="py-20 px-4 bg-card/30">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Recursos
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div key={feature.title} className="p-6 bg-card border border-border rounded-lg">
              <div className="text-3xl mb-4">{feature.icon}</div>
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
