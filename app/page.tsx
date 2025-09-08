"use client"

import type React from "react"

import { useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Bot, MessageSquare, CheckCircle, Users, ArrowDown, Sparkles } from "lucide-react"
import CessyChat from "@/components/cessy-chat"

export default function HomePage() {
  const heroRef = useRef<HTMLElement>(null)
  const explanationRef = useRef<HTMLElement>(null)
  const chatRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate-fade-in-up")
        }
      })
    }, observerOptions)

    const sections = [heroRef.current, explanationRef.current, chatRef.current]
    sections.forEach((section) => {
      if (section) observer.observe(section)
    })

    return () => observer.disconnect()
  }, [])

  const scrollToSection = (ref: React.RefObject<HTMLElement>) => {
    ref.current?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section ref={heroRef} className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5"></div>
        <div className="container max-w-4xl mx-auto text-center relative z-10">
          <div className="mb-8 animate-slide-in-left">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-6">
              <Bot className="w-10 h-10 text-primary" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4 text-balance">
              ¡Hola, soy <span className="text-primary">Cessy</span>!
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 text-pretty">
              Tu asistente de gramática especializado en el verbo <strong className="text-primary">TO BE</strong>
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button size="lg" className="text-lg px-8 py-6" onClick={() => scrollToSection(chatRef)}>
              <MessageSquare className="w-5 h-5 mr-2" />
              Comenzar a Practicar
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="text-lg px-8 py-6 bg-transparent"
              onClick={() => scrollToSection(explanationRef)}
            >
              Conocer Más
            </Button>
          </div>

          <div className="animate-bounce">
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full"
              onClick={() => scrollToSection(explanationRef)}
            >
              <ArrowDown className="w-6 h-6" />
            </Button>
          </div>
        </div>
      </section>

      {/* Explanation Section */}
      <section ref={explanationRef} className="py-20 px-4 bg-muted/30">
        <div className="container max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
              ¿Cómo funciona <span className="text-primary">Cessy</span>?
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              Cessy es un chatbot inteligente que te ayuda a dominar el uso correcto del verbo TO BE en inglés a través
              de práctica interactiva y retroalimentación instantánea.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Práctica Estructurada</h3>
                <p className="text-muted-foreground text-pretty">
                  Aprende diferentes estructuras: afirmativas, negativas, preguntas WH, presente, pasado y futuro con
                  "going to".
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Validación Inteligente</h3>
                <p className="text-muted-foreground text-pretty">
                  Cessy analiza tus oraciones usando patrones avanzados y te da retroalimentación específica sobre
                  errores gramaticales.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Aprendizaje Personalizado</h3>
                <p className="text-muted-foreground text-pretty">
                  Cada sesión se adapta a tu nivel, ofreciendo ejemplos claros y correcciones constructivas para mejorar
                  tu inglés.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="bg-card rounded-2xl p-8 md:p-12 border border-border">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-3xl font-bold text-foreground mb-4">Ejemplo de Corrección</h3>
                <div className="space-y-4">
                  <div className="p-4 bg-destructive/10 rounded-lg border-l-4 border-destructive">
                    <p className="text-sm font-medium text-destructive mb-1">❌ Incorrecto:</p>
                    <p className="text-foreground">"i are a student"</p>
                  </div>
                  <div className="p-4 bg-primary/10 rounded-lg border-l-4 border-primary">
                    <p className="text-sm font-medium text-primary mb-1">✅ Correcto:</p>
                    <p className="text-foreground">"I am a student."</p>
                  </div>
                </div>
              </div>
              <div className="text-center md:text-left">
                <p className="text-lg text-muted-foreground mb-6 text-pretty">
                  Cessy detecta errores comunes como la falta de mayúsculas, artículos faltantes, y estructuras
                  incorrectas del verbo TO BE.
                </p>
                <Button size="lg" onClick={() => scrollToSection(chatRef)}>
                  <MessageSquare className="w-5 h-5 mr-2" />
                  Probar Ahora
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Chat Section */}
      <section ref={chatRef} className="py-20 px-4">
        <div className="container max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
              Practica con <span className="text-primary">Cessy</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Comienza tu sesión de práctica escribiendo "start" en el chat. Cessy te guiará paso a paso para mejorar tu
              gramática.
            </p>
          </div>

          <div className="flex justify-center">
            <CessyChat />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-sidebar border-t border-sidebar-border py-12 px-4">
        <div className="container max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Bot className="w-6 h-6 text-sidebar-primary" />
            <span className="text-xl font-bold text-sidebar-foreground">Cessy</span>
          </div>
          <p className="text-sidebar-foreground/70 mb-6">
            Tu compañero de aprendizaje para dominar el verbo TO BE en inglés.
          </p>
          <div className="flex justify-center gap-6 text-sm text-sidebar-foreground/60">
            <span>Desarrollado con ❤️ para estudiantes de inglés</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
