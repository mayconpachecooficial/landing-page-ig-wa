'use client'

import { useState } from 'react'

export default function CTA() {
  const [email, setEmail] = useState('')

  const handleWhatsApp = () => {
    window.open('https://wa.me/5511999999999?text=Olá! Quero saber mais sobre o Extractor', '_blank')
  }

  return (
    <section className="py-20 px-4 bg-accent/10">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          Pronto para começar?
        </h2>
        <p className="text-muted mb-8">
          Cadastre-se e receba acesso antecipado + tutorial completo
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-md mx-auto">
          <input
            type="email"
            placeholder="Seu email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 bg-card border border-border rounded-lg focus:outline-none focus:border-accent text-foreground placeholder-muted"
          />
          <button
            onClick={handleWhatsApp}
            className="w-full sm:w-auto px-6 py-3 bg-accent text-background font-semibold rounded-lg hover:opacity-90 transition-opacity whitespace-nowrap"
          >
            Falar no WhatsApp
          </button>
        </div>
      </div>
    </section>
  )
}
