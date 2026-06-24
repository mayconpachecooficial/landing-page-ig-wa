'use client'

import { useState } from 'react'

export default function Hero() {
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: Integrar com serviço de email
    console.log('Lead capturado:', { name, email })
  }

  return (
    <section className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-4xl text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          Extraia contatos do{' '}
          <span className="text-accent">Instagram</span> para{' '}
          <span className="text-accent">WhatsApp</span>
        </h1>
        <p className="text-xl text-muted mb-8 max-w-2xl mx-auto">
          Cruze sua lista de seguidores com números de WhatsApp automaticamente.
          Encontre clientes e contatos em minutos.
        </p>

        <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-4">
          <input
            type="text"
            placeholder="Seu nome"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-3 bg-card border border-border rounded-lg focus:outline-none focus:border-accent text-foreground placeholder-muted"
            required
          />
          <input
            type="email"
            placeholder="Seu email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 bg-card border border-border rounded-lg focus:outline-none focus:border-accent text-foreground placeholder-muted"
            required
          />
          <button
            type="submit"
            className="w-full py-3 bg-accent text-background font-semibold rounded-lg hover:opacity-90 transition-opacity"
          >
            Começar agora
          </button>
        </form>
      </div>
    </section>
  )
}