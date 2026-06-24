const testimonials = [
  {
    name: 'Carlos Silva',
    role: 'Growth Hacker',
    text: 'Encontrei 500 contatos qualificados em 10 minutos. Ferramenta indispensável.',
  },
  {
    name: 'Ana Santos',
    role: 'Social Media',
    text: 'Automatizei todo o processo de captação. Economizo horas por semana.',
  },
  {
    name: 'Pedro Costa',
    role: 'Empreendedor',
    text: 'Aumentei minhas vendas em 40% usando os contatos extraídos.',
  },
]

export default function Testimonials() {
  return (
    <section id="depoimentos" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Depoimentos
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="p-6 bg-card border border-border rounded-lg">
              <p className="text-muted mb-4 italic">&quot;{t.text}&quot;</p>
              <div>
                <div className="font-semibold">{t.name}</div>
                <div className="text-sm text-muted">{t.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
