"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Send, Bot, User } from "lucide-react"

interface Message {
  role: "bot" | "user"
  content: string
  menu?: string[]
}

interface ChatState {
  phase: number
  option: string | null
}

export default function CessyChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "bot",
      content: "Welcome to Cessy! I help you practice TO BE verb structures.\nType 'start' to begin the conversation.",
    },
  ])
  const [input, setInput] = useState("")
  const [chatState, setChatState] = useState<ChatState>({ phase: 0, option: null })
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    // <CHANGE> Only scroll to bottom after initial load, not on first render
    if (messages.length > 1) {
      scrollToBottom()
    }
  }, [messages])

  const handleMessage = (text: string) => {
    // ---------- Utilities ----------
    function startsWithUpperNoWeirdStart(s: string) {
      if (!s || typeof s !== "string") return false
      if (/^[0-9¿¡]/.test(s)) return false
      return /^[A-Z]/.test(s)
    }
    function noInvertedPunctuation(s: string) {
      return !/[¿¡]/.test(s)
    }
    function normalizeSpaces(s: string) {
      return (s || "").replace(/\s+/g, " ").trim()
    }

    // Tiny "non-English" heuristic (Spanish hints)
    const spanishHints = [
      /[áéíóúñÁÉÍÓÚÑ]/,
      /\b(el|la|los|las|de|del|al|que|y|o|pero|porque|para|con|sin|como|cuando|donde|por|sobre|entre)\b/i,
      /\b(hola|buenos días|buenas tardes|buenas noches|gracias|por favor)\b/i,
      /[¿¡]/,
    ]
    function looksNonEnglish(s: string) {
      if (!s) return false
      return spanishHints.some((r) => r.test(s))
    }

    // Basic autocorrections - MEJORADO PARA CONTRACCIONES
    function basicCorrections(input: string, { expectQuestion = false } = {}) {
      if (!input || typeof input !== "string") return input
      let s = normalizeSpaces(input).replace(/[¿¡]/g, "")

      const contr = [
        [/(\b)i(\b)/g, "$1I$2"],
        // Contracciones existentes mejoradas
        [/\bim\b/gi, "I'm"],
        [/\bive\b/gi, "I've"],
        [/\bid\b/gi, "I'd"],
        [/\byoure\b/gi, "you're"],
        [/\bwere\b/gi, "we're"],
        [/\btheyre\b/gi, "they're"],
        [/\bhes\b/gi, "he's"],
        [/\bshes\b/gi, "she's"],
        [/\bits\b/gi, "it's"],
        [/\bdoesnt\b/gi, "doesn't"],
        [/\bdont\b/gi, "don't"],
        [/\bdidnt\b/gi, "didn't"],
        [/\bisnt\b/gi, "isn't"],
        [/\baren't\b/gi, "aren't"],
        [/\barent\b/gi, "aren't"],
        [/\bwasnt\b/gi, "wasn't"],
        [/\bwerent\b/gi, "weren't"],
        [/\bcant\b/gi, "can't"],
        [/\bcouldnt\b/gi, "couldn't"],
        [/\bwont\b/gi, "won't"],
        [/\bwouldnt\b/gi, "wouldn't"],
        [/\bshouldnt\b/gi, "shouldn't"],
        [/\bmustnt\b/gi, "mustn't"],
        [/\bhavent\b/gi, "haven't"],
        [/\bhasnt\b/gi, "hasn't"],
        [/\bhadnt\b/gi, "hadn't"],
      ]
      for (const [re, rep] of contr) s = s.replace(re, rep)

      // Capitalize pronoun I
      s = s.replace(/\bi\b/g, "I")

      // Capitalize first letter
      if (!/^[A-Z]/.test(s) && s.length) s = s.charAt(0).toUpperCase() + s.slice(1)

      // Add ? if clearly a question
      const looksQuestion =
        /^(Who|What|When|Where|Why|How|Which|Whom|Whose)\b/i.test(s) ||
        /^(Do|Does|Did|Is|Are|Am|Was|Were|Can|Could|Will|Would|Shall|Should|May|Might|Must|Have|Has|Had)\b/i.test(s)

      if ((expectQuestion || looksQuestion) && !/\?\s*$/.test(s)) {
        s = s.replace(/[.!\s]*$/, "") + "?"
      }
      return s
    }

    // ---------- TO BE Regexes - MEJORADOS PARA CONTRACCIONES ----------
    const RE = {
      // TO BE Present Affirmative: I am/I'm, You/We/They are/you're/we're/they're, He/She/It is/he's/she's/it's
      toBePresentAff:
        /^(?:I (?:am|'m)|You (?:are|'re)|We (?:are|'re)|They (?:are|'re)|He (?:is|'s)|She (?:is|'s)|It (?:is|'s)|\w+(?:\s+\w+)* (?:is|are|'s|'re))\b(?!.*\b(?:not|n't)\b).*[^?]$/i,

      // TO BE Present Negative: I am not, You/We/They are not/aren't, He/She/It is not/isn't
      toBePresentNeg:
        /^(?:I am not|You (?:are not|aren't)|We (?:are not|aren't)|They (?:are not|aren't)|He (?:is not|isn't)|She (?:is not|isn't)|It (?:is not|isn't)|\w+(?:\s+\w+)* (?:is not|isn't|are not|aren't))\b.*[^?]$/i,

      // TO BE Present Question: Am I?, Are you/we/they?, Is he/she/it? - REQUIERE ?
      toBePresentQ: /^(?:Am I|Are (?:you|we|they)|Is (?:he|she|it)|\w+(?:\s+\w+)*)\b.*\?$/i,

      // TO BE Past Affirmative: I/He/She/It was, You/We/They were
      toBePastAff:
        /^(?:I was|You were|We were|They were|He was|She was|It was|\w+(?:\s+\w+)* (?:was|were))\b(?!.*\b(?:not|n't)\b).*[^?]$/i,

      // TO BE Past Negative: I/He/She/It was not/wasn't, You/We/They were not/weren't
      toBePastNeg:
        /^(?:I (?:was not|wasn't)|You (?:were not|weren't)|We (?:were not|weren't)|They (?:were not|weren't)|He (?:was not|wasn't)|She (?:was not|wasn't)|It (?:was not|wasn't)|\w+(?:\s+\w+)* (?:was not|wasn't|were not|weren't))\b.*[^?]$/i,

      // TO BE Past Question: Was I/he/she/it?, Were you/we/they? - REQUIERE ?
      toBePastQ: /^(?:Was (?:I|he|she|it)|Were (?:you|we|they))\b.*\?$/i,

      // WH Questions with TO BE - TODOS REQUIEREN ?: Más flexibles con nombres propios
      whToBePresentAff:
        /^(?:Who|What|When|Where|Why|How|Which) (?:am I|are (?:you|we|they|[A-Z]\w+(?:\s+[A-Z]\w+)*)|is (?:he|she|it|[A-Z]\w+(?:\s+[A-Z]\w+)*))\b(?!.*\b(?:not|n't)\b).*\?$/i,
      whToBePresentNeg:
        /^(?:Who|What|When|Where|Why|How|Which) (?:am I not|are (?:you|we|they|[A-Z]\w+(?:\s+[A-Z]\w+)*) not|aren't (?:you|we|they|[A-Z]\w+(?:\s+[A-Z]\w+)*)|is (?:he|she|it|[A-Z]\w+(?:\s+[A-Z]\w+)*) not|isn't (?:he|she|it|[A-Z]\w+(?:\s+[A-Z]\w+)*))\b.*\?$/i,
      whToBePastAff:
        /^(?:Who|What|When|Where|Why|How|Which) (?:was (?:I|he|she|it|[A-Z]\w+(?:\s+[A-Z]\w+)*)|were (?:you|we|they|[A-Z]\w+(?:\s+[A-Z]\w+)*))\b(?!.*\b(?:not|n't)\b).*\?$/i,
      whToBePastNeg:
        /^(?:Who|What|When|Where|Why|How|Which) (?:was (?:I|he|she|it|[A-Z]\w+(?:\s+[A-Z]\w+)*) not|wasn't (?:I|he|she|it|[A-Z]\w+(?:\s+[A-Z]\w+)*)|were (?:you|we|they|[A-Z]\w+(?:\s+[A-Z]\w+)*) not|weren't (?:you|we|they|[A-Z]\w+(?:\s+[A-Z]\w+)*))\b.*\?$/i,

      name: /^(?:I am|I'm)\s+([A-Z][a-z]+(?:\s+[A-Z][a-z]+)*)$/,
    }

    // ---------- Grammar Examples ----------
    const EXAMPLES = {
      "1A": "What am I doing?", // Affirmative - WH Question
      "1B": "What am I doing?", // Affirmative - WH Question
      "1C": "I am happy.", // Affirmative - Simple Present
      "1D": "I am going to study.", // Affirmative - Future (be going to)
      "1E": "I was at home yesterday.", // Affirmative - Past

      "2A": "Why am I not ready?", // Negative - WH Question
      "2B": "I am not tired.", // Negative - Simple Present
      "2C": "I am not going to work.", // Negative - Future
      "2D": "I wasn't at the party.", // Negative - Past
      structures: {
        "1A": "Structure: WH-word + TO BE + subject + complement + ?",
        "1B": "Structure: WH-word + TO BE + subject + complement + ?",
        "1C": "Structure: Subject + TO BE (am/is/are) + complement + .",
        "1D": "Structure: Subject + TO BE (contractions allowed) + going to + verb + .",
        "1E": "Structure: Subject + TO BE (past) + complement + .",

        "2A": "Structure: WH-word + TO BE + subject + NOT + complement + ?",
        "2B": "Structure: Subject + TO BE + NOT + complement + .",
        "2C": "Structure: Subject + TO BE + NOT + going to + verb + .",
        "2D": "Structure: Subject + TO BE (past) + NOT + complement + .",
      },
    }

    // ---------- Menus ----------
    function mainMenu() {
      return ["1) Affirmative sentences", "2) Negative sentences", "0) Exit conversation"]
    }

    function subMenuAff() {
      return [
        "A) WH Question",
        "B) Simple Present",
        "C) Future (be going to)",
        "D) Past",
        "9) Return to main menu",
        "0) Exit conversation",
      ]
    }

    function subMenuNeg() {
      return [
        "A) WH Question",
        "B) Simple Present",
        "C) Future (be going to)",
        "D) Past",
        "9) Return to main menu",
        "0) Exit conversation",
      ]
    }

    // ---------- State machine ----------
    const phase = Number.isInteger(chatState?.phase) ? chatState.phase : 0
    const rawText = normalizeSpaces(text || "")
    let option = chatState?.option || null

    const out = { phase, message: "", menu: undefined as string[] | undefined, option }

    // Phase 0: greeting (English-only) - Must type "start" exactly
    if (phase === 0) {
      if (rawText.toLowerCase() === "start") {
        out.phase = 1
        out.message = "Hi! I'm Cessy, your TO BE grammar validator. What's your name?"
        setChatState({ phase: 1, option: null })
        return out
      } else {
        out.phase = 0
        out.message = "Welcome! Type exactly 'start' to begin the conversation."
        setChatState({ phase: 0, option: null })
        return out
      }
    }

    // Exit option - FUNCIONA EN CUALQUIER FASE
    if (rawText === "0") {
      out.phase = 0
      out.message = "Goodbye! Thanks for practicing with me. Type 'start' to begin again."
      setChatState({ phase: 0, option: null })
      return out
    }

    // Opción 9 para volver al menú principal desde la validación
    if (rawText === "9") {
      out.phase = 2
      out.message = "Returning to main menu. Choose an option:"
      out.menu = mainMenu()
      out.option = null
      setChatState({ phase: 2, option: null })
      return out
    }

    // Back option
    if (rawText.toLowerCase() === "back") {
      if (phase === 21 || phase === 22) {
        out.phase = 2
        out.message = "Back to main menu. Choose an option:"
        out.menu = mainMenu()
        out.option = null
        setChatState({ phase: 2, option: null })
        return out
      }
    }

    // Language check (always English)
    if (phase >= 1 && rawText && looksNonEnglish(rawText)) {
      out.phase = phase
      out.message = "I'm sorry, I only understand English."
      if (phase === 1) out.message += " Please tell me your name like: `I am John` or `I'm John`."
      return out
    }

    // Phase 1: name
    if (phase === 1) {
      const m = rawText.match(RE.name)
      if (!m) {
        const suggestion = basicCorrections(rawText, { expectQuestion: false })
        const ok = RE.name.test(suggestion)
        out.phase = 1
        out.message = ok
          ? `Invalid format, but I think you meant: \`${suggestion}\`.`
          : "Invalid format. Please answer like: `I am John` or `I'm John` (start with capital letter)."
        return out
      } else {
        const name = m[1]
        out.phase = 2
        out.message = `Nice to meet you, ${name}! I'll help you practice TO BE verb structures. Choose an option by number:`
        out.menu = mainMenu()
        setChatState({ phase: 2, option: null })
        return out
      }
    }

    // Phase 2: main menu
    if (phase === 2) {
      const pick = rawText.replace(/\s+/g, "")
      if (/^1$/.test(pick)) {
        out.phase = 21
        out.message = "Choose the affirmative structure type:"
        out.menu = subMenuAff()
        option = "1"
        setChatState({ phase: 21, option: "1" })
      } else if (/^2$/.test(pick)) {
        out.phase = 22
        out.message = "Choose the negative structure type:"
        out.menu = subMenuNeg()
        option = "2"
        setChatState({ phase: 22, option: "2" })
      } else {
        out.phase = 2
        out.message = "Invalid option. Please send 1 (Affirmative) or 2 (Negative), or 0 to exit."
        out.menu = mainMenu()
      }
      out.option = option
      return out
    }

    // Phase 21: Affirmative suboptions (A/B/C/D)
    if (phase === 21) {
      const pick = rawText.trim().toUpperCase()
      if (pick === "A") {
        option = "1A"
        out.phase = 3
        out.message = `Send an *Affirmative WH-question with TO BE*.\nExample: "${EXAMPLES["1A"]}"\n${EXAMPLES.structures["1A"]}\n\n⚠️ Remember: WH Questions MUST end with '?'`
        setChatState({ phase: 3, option: "1A" })
      } else if (pick === "B") {
        option = "1C"
        out.phase = 3
        out.message = `Send an *Affirmative Simple Present with TO BE*.\nExample: "${EXAMPLES["1C"]}"\n${EXAMPLES.structures["1C"]}\n\n`
        setChatState({ phase: 3, option: "1C" })
      } else if (pick === "C") {
        option = "1D"
        out.phase = 3
        out.message = `Send an *Affirmative Future with BE GOING TO*.\nExample: "${EXAMPLES["1D"]}"\n${EXAMPLES.structures["1D"]}\n\n`
        setChatState({ phase: 3, option: "1D" })
      } else if (pick === "D") {
        option = "1E"
        out.phase = 3
        out.message = `Send an *Affirmative Past with TO BE*.\nExample: "${EXAMPLES["1E"]}"\n${EXAMPLES.structures["1E"]}`
        setChatState({ phase: 3, option: "1E" })
      } else {
        out.phase = 21
        out.message = "Invalid option. Send `A`, `B`, `C`, `D`, `9`, or `0`."
        out.menu = subMenuAff()
      }
      out.option = option
      return out
    }

    // Phase 22: Negative suboptions (A/B/C/D)
    if (phase === 22) {
      const pick = rawText.trim().toUpperCase()
      if (pick === "A") {
        option = "2A"
        out.phase = 3
        out.message = `Send a *Negative WH-question with TO BE*.\nExample: "${EXAMPLES["2A"]}"\n${EXAMPLES.structures["2A"]}\n\n⚠️ Remember: WH Questions MUST end with '?'`
        setChatState({ phase: 3, option: "2A" })
      } else if (pick === "B") {
        option = "2B"
        out.phase = 3
        out.message = `Send a *Negative Simple Present with TO BE*.\nExample: "${EXAMPLES["2B"]}"\n${EXAMPLES.structures["2B"]}\n\n`
        setChatState({ phase: 3, option: "2B" })
      } else if (pick === "C") {
        option = "2C"
        out.phase = 3
        out.message = `Send a *Negative Future with BE GOING TO*.\nExample: "${EXAMPLES["2C"]}"\n${EXAMPLES.structures["2C"]}\n\n`
        setChatState({ phase: 3, option: "2C" })
      } else if (pick === "D") {
        option = "2D"
        out.phase = 3
        out.message = `Send a *Negative Past with TO BE*.\nExample: "${EXAMPLES["2D"]}"\n${EXAMPLES.structures["2D"]}\n\n`
        setChatState({ phase: 3, option: "2D" })
      } else {
        out.phase = 22
        out.message = "Invalid option. Send `A`, `B`, `C`, `D`, `9`, or `0`."
        out.menu = subMenuNeg()
      }
      out.option = option
      return out
    }

    // Phase 3: validation
    if (phase === 3) {
      let text = rawText
      const isWHQuestion = /^(1A|2A)$/.test(option || "")

      // STEP 1: Check for question mark FIRST if it's a WH Question
      if (isWHQuestion && !/\?\s*$/.test(text)) {
        out.phase = 3
        out.option = option
        out.message =
          "❌ WH Questions must end with '?' Try again.\n\nExample: 'What are you doing?'\n\nType '9' to return to menu or '0' to exit."
        return out
      }

      // STEP 2: Global format checks + soft fix
      if (!startsWithUpperNoWeirdStart(text) || !noInvertedPunctuation(text)) {
        const corrected = basicCorrections(text, { expectQuestion: isWHQuestion })
        const checksOk = startsWithUpperNoWeirdStart(corrected) && noInvertedPunctuation(corrected)
        if (!checksOk) {
          out.phase = 3
          out.option = option
          out.message =
            "❌ Start with a capital letter and do not begin with a number or '¿'/'¡'. Try again.\nType '9' to return to menu or '0' to exit."
          return out
        } else {
          text = corrected
        }
      }

      // STEP 3: Grammar validation
      let ok = false,
        hint = "",
        structure = ""
      switch (option) {
        case "1A": // Affirmative WH-question
          ok = RE.whToBePresentAff.test(text) || RE.whToBePastAff.test(text)
          hint =
            "Affirmative WH-question with TO BE: start with Who/What/When/Where/Why/How, use correct TO BE form, must end with '?'"
          structure = EXAMPLES.structures["1A"]
          break
        case "1C": // Affirmative Present
          ok = RE.toBePresentAff.test(text)
          hint = "Affirmative Simple Present with TO BE: use am/is/are no negation, no question mark"
          structure = EXAMPLES.structures["1C"]
          break
        case "1D": // Affirmative Future - MEJORADO PARA CONTRACCIONES
          ok =
            /^(?:I (?:am|'m)|You (?:are|'re)|We (?:are|'re)|They (?:are|'re)|He (?:is|'s)|She (?:is|'s)|It (?:is|'s)|\w+(?:\s+\w+)* (?:is|are|'s|'re))\s+going to\s+\w+.*[^?]$/i.test(
              text,
            )
          hint =
            "Affirmative Future with BE GOING TO: use correct TO BE (contractions allowed) + 'going to' + verb, no question mark"
          structure = EXAMPLES.structures["1D"]
          break
        case "1E": // Affirmative Past
          ok = RE.toBePastAff.test(text)
          hint = "Affirmative Past with TO BE: use was/were correctly, no negation, no question mark"
          structure = EXAMPLES.structures["1E"]
          break
        case "2A": // Negative WH-question
          ok = RE.whToBePresentNeg.test(text) || RE.whToBePastNeg.test(text)
          hint =
            "Negative WH-question with TO BE: include 'not' or contractions (isn't, aren't, wasn't, weren't), must end with '?'"
          structure = EXAMPLES.structures["2A"]
          break
        case "2B": // Negative Present
          ok = RE.toBePresentNeg.test(text)
          hint = "Negative Simple Present with TO BE: use am not/isn't/aren't correctly, no question mark"
          structure = EXAMPLES.structures["2B"]
          break
        case "2C": // Negative Future - MEJORADO PARA CONTRACCIONES
          ok =
            /^(?:I (?:am not|'m not)|You (?:are not|aren't|'re not)|We (?:are not|aren't|'re not)|They (?:are not|aren't|'re not)|He (?:is not|isn't|'s not)|She (?:is not|isn't|'s not)|It (?:is not|isn't|'s not)|\w+(?:\s+\w+)* (?:is not|isn't|are not|aren't))\s+going to\s+\w+.*[^?]$/i.test(
              text,
            )
          hint = "Negative Future with BE GOING TO: use correct TO BE + not/n't + 'going to' + verb, no question mark"
          structure = EXAMPLES.structures["2C"]
          break
        case "2D": // Negative Past
          ok = RE.toBePastNeg.test(text)
          hint = "Negative Past with TO BE: use was not/wasn't or were not/weren't correctly, no question mark"
          structure = EXAMPLES.structures["2D"]
          break
        default:
          out.phase = 2
          out.message = "I lost the option. Choose again:"
          out.menu = mainMenu()
          setChatState({ phase: 2, option: null })
          return out
      }

      // STEP 4: Result - Go back to main menu
      out.phase = 2
      out.option = null
      setChatState({ phase: 2, option: null })
      if (ok) {
        out.message = `✅ CORRECT: "${text}"\n\n🎉 Excellent! Your sentence follows the correct TO BE structure.\n\nChoose another option:`
      } else {
        const corrected = basicCorrections(text, { expectQuestion: isWHQuestion })
        const ok2 = (() => {
          switch (option) {
            case "1A":
              return RE.whToBePresentAff.test(corrected) || RE.whToBePastAff.test(corrected)
            case "1C":
              return RE.toBePresentAff.test(corrected)
            case "1D":
              return /^(?:I (?:am|'m)|You (?:are|'re)|We (?:are|'re)|They (?:are|'re)|He (?:is|'s)|She (?:is|'s)|It (?:is|'s)|\w+(?:\s+\w+)* (?:is|are|'s|'re))\s+going to\s+\w+.*[^?]$/i.test(
                corrected,
              )
            case "1E":
              return RE.toBePastAff.test(corrected)
            case "2A":
              return RE.whToBePresentNeg.test(corrected) || RE.whToBePastNeg.test(corrected)
            case "2B":
              return RE.toBePresentNeg.test(corrected)
            case "2C":
              return /^(?:I (?:am not|'m not)|You (?:are not|aren't|'re not)|We (?:are not|aren't|'re not)|They (?:are not|aren't|'re not)|He (?:is not|isn't|'s not)|She (?:is not|isn't|'s not)|It (?:is not|isn't|'s not)|\w+(?:\s+\w+)* (?:is not|isn't|are not|aren't))\s+going to\s+\w+.*[^?]$/i.test(
                corrected,
              )
            case "2D":
              return RE.toBePastNeg.test(corrected)
            default:
              return false
          }
        })()

        out.message = ok2
          ? `❌ INVALID format, but try: "${corrected}"\n\n💡 This follows the correct TO BE structure!\n\n${hint}\n${structure}\n\nChoose another option:`
          : `❌ INVALID sentence structure.\n\n💡 ${hint}\n${structure}\n📝 Example: "${EXAMPLES[option] || "Check the example above"}"\n\nChoose another option:`
      }
      out.menu = mainMenu()
      return out
    }

    // Fallback
    out.phase = 0
    out.message = "Session ended. Type 'start' to begin again."
    setChatState({ phase: 0, option: null })
    return out
  }

  const sendMessage = async () => {
    if (!input.trim() || isLoading) return

    const userMessage = input.trim()
    setInput("")
    setIsLoading(true)

    // Add user message
    setMessages((prev) => [...prev, { role: "user", content: userMessage }])

    // Process message
    const response = handleMessage(userMessage)

    // Add bot response
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          content: response.message,
          menu: response.menu,
        },
      ])
      setIsLoading(false)
    }, 500)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  return (
    <Card className="w-full max-w-2xl mx-auto h-[600px] flex flex-col bg-card border-border">
      <div className="p-4 border-b border-border bg-primary text-primary-foreground rounded-t-lg">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-primary-foreground/20 flex items-center justify-center">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-semibold">Cessy</h3>
            <p className="text-sm opacity-90">TO BE Grammar Validator</p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message, index) => (
          <div key={index} className={`flex gap-3 ${message.role === "user" ? "justify-end" : "justify-start"}`}>
            {message.role === "bot" && (
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                <Bot className="w-4 h-4 text-primary-foreground" />
              </div>
            )}
            <div
              className={`max-w-[80%] rounded-lg p-3 ${message.role === "user"
                  ? "bg-primary text-primary-foreground ml-auto"
                  : "bg-muted text-muted-foreground"
                }`}
            >
              <p className="whitespace-pre-wrap text-sm leading-relaxed">{message.content}</p>
              {message.menu && (
                <div className="mt-3 pt-3 border-t border-border/20">
                  <div className="text-xs font-medium mb-2 opacity-75">Menu:</div>
                  <ul className="text-xs space-y-1">
                    {message.menu.map((item, i) => (
                      <li key={i} className="opacity-90">
                        • {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
            {message.role === "user" && (
              <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
                <User className="w-4 h-4 text-accent-foreground" />
              </div>
            )}
          </div>
        ))}
        {isLoading && (
          <div className="flex gap-3 justify-start">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
              <Bot className="w-4 h-4 text-primary-foreground" />
            </div>
            <div className="bg-muted text-muted-foreground rounded-lg p-3">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-current rounded-full animate-bounce"></div>
                <div
                  className="w-2 h-2 bg-current rounded-full animate-bounce"
                  style={{ animationDelay: "0.1s" }}
                ></div>
                <div
                  className="w-2 h-2 bg-current rounded-full animate-bounce"
                  style={{ animationDelay: "0.2s" }}
                ></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 border-t border-border">
        <div className="flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your message..."
            className="flex-1"
            disabled={isLoading}
          />
          <Button onClick={sendMessage} disabled={isLoading || !input.trim()} size="icon">
            <Send className="w-4 h-4" />
          </Button>
        </div>
        <p className="text-xs text-muted-foreground mt-2">
          <strong>Controls:</strong> Type "0" to exit • "9" to return to main menu • "Back" to return to previous menu •
          "start" to begin
        </p>
      </div>
    </Card>
  )
}
