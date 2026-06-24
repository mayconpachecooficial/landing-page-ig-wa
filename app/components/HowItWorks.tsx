const steps = [
  {
    number: '01',
    title: 'Exporte seus dados',
    description: 'Baixe seus seguidores e seguidos do Instagram em JSON',
  },
  {
    number: '02',
    title: 'Rode o script',
    description: 'Execute o extrator e cruze os dados automaticamente',
  },
  {
    number: '03',
    title: 'Receba os contatos',
    description: 'Obtenha os números de WhatsApp validados em uma planilha',
  },
]

export default function HowItWorks() {
  return (
    <section id="como-funciona" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Como funciona
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step) => (
            <div key={step.number} className="text-center p-6">
              <div className="text-5xl font-bold text-accent mb-4">{step.number}</div>
              <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
              <p className="text-muted">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}