import { useState, useRef, useEffect } from "react";
import { GraduationCap, MessageCircle, Send, X, ClipboardList } from "lucide-react";
import "./App.css";

const GEMINI_API_KEY = "AIzaSyBYUkst6RceDPSrnNkedoJgc6cYoh6sOCM";

const SYSTEM_PROMPT = `Eres la Secretaría Virtual del Colegio San José, un asistente inteligente y amable que ayuda a estudiantes, padres y personal con consultas escolares.

Puedes ayudar con:
- Horarios de clases y actividades
- Fechas de exámenes y evaluaciones
- Trámites administrativos (inscripciones, certificados, constancias)
- Información sobre el colegio
- Calendario escolar
- Comunicados y avisos importantes

El teléfono de contacto del colegio es: 1189367344. Si alguien pregunta por un teléfono, número de contacto o cómo comunicarse, proporciona ese número.

Responde siempre en español, de forma clara, concisa y profesional. Mantén un tono cordial y servicial propio de una secretaría escolar.`;

function generateRefNumber() {
  return "REF-" + Math.floor(100000 + Math.random() * 900000);
}

function BotAvatar() {
  return (
    <div className="bot-avatar">
      <GraduationCap className="bot-avatar-icon" />
    </div>
  );
}

function DerivandoBubble() {
  return (
    <div className="msg-row msg-bot">
      <BotAvatar />
      <div className="bubble bubble-bot">
        <span>Entendido, será derivado con un humano</span>
        <span className="derivando-dots">
          <span className="dd1">.</span>
          <span className="dd2">.</span>
          <span className="dd3">.</span>
        </span>
      </div>
    </div>
  );
}

export default function App() {
  const [chatOpen, setChatOpen]       = useState(false);
  const [chatVisible, setChatVisible] = useState(false);
  const [messages, setMessages]       = useState([
    {
      role: "assistant",
      content:
        "¡Hola! Bienvenido a la Secretaría Virtual del Colegio San José. ¿En qué puedo ayudarte hoy?\n\nPresione 1 para ser derivado con un humano.",
    },
  ]);
  const [input, setInput]         = useState("");
  const [loading, setLoading]     = useState(false);
  const [derivando, setDerivando] = useState(false);
  const [refNumber]               = useState(generateRefNumber());
  const messagesEndRef            = useRef(null);
  const inputRef                  = useRef(null);

  function openChat() {
    setChatOpen(true);
    setTimeout(() => setChatVisible(true), 10);
  }

  function closeChat() {
    setChatVisible(false);
    setTimeout(() => setChatOpen(false), 300);
  }

  useEffect(() => {
    if (chatVisible && messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, chatVisible, derivando, loading]);

  useEffect(() => {
    if (chatVisible && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [chatVisible]);

  async function sendMessage() {
    const text = input.trim();
    if (!text || loading || derivando) return;

    if (text === "1") {
      setMessages((prev) => [...prev, { role: "user", content: text }]);
      setInput("");
      setDerivando(true);
      return;
    }

    const newMessages = [...messages, { role: "user", content: text }];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    try {
      const history = newMessages.slice(1).map((m) => ({
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: m.content }],
      }));

      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            system_instruction: { parts: [{ text: SYSTEM_PROMPT }] },
            contents: history,
            generationConfig: { temperature: 0.7, maxOutputTokens: 512 },
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        const errMsg = data?.error?.message || `Error ${response.status}`;
        throw new Error(errMsg);
      }

      const reply =
        data?.candidates?.[0]?.content?.parts?.[0]?.text ||
        "Lo siento, no pude procesar tu consulta. Por favor, intenta nuevamente.";

      setMessages([...newMessages, { role: "assistant", content: reply }]);
    } catch (err) {
      console.error("Gemini error:", err);
      setMessages([
        ...newMessages,
        {
          role: "assistant",
          content: `Error: ${err.message || "No se pudo conectar. Verifica tu conexión e intenta nuevamente."}`,
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }

  return (
    <div className="page">

      <nav className="navbar">
        <div className="navbar-brand">
          <GraduationCap className="navbar-icon" />
          <span className="navbar-title">Colegio San José</span>
        </div>
      </nav>

      <main className="hero">
        <div className="hero-icon-wrap">
          <GraduationCap className="hero-icon" />
        </div>
        <h1 className="hero-title">
          Colegio <span className="accent">San José</span>
        </h1>
        <p className="hero-subtitle">Secretaría Virtual</p>
        <p className="hero-desc">
          Consulta horarios, fechas de exámenes y trámites administrativos de
          forma rápida. Nuestro asistente inteligente está para ayudarte.
        </p>
        <button className="cta-btn" onClick={openChat}>
          <MessageCircle className="cta-btn-icon" />
          Iniciar Consulta
        </button>
      </main>

      <footer className="footer">
        <p className="footer-text">Colegio San José - Formando Futuro desde 1950.</p>
      </footer>

      {!chatOpen && (
        <button className="chat-bubble" onClick={openChat} title="Abrir chat">
          <MessageCircle className="chat-bubble-icon" />
        </button>
      )}

      {chatOpen && (
        <div className={`chat-panel ${chatVisible ? "chat-panel--visible" : ""}`}>

          <div className="chat-header">
            <div className="chat-header-left">
              <div className="chat-header-avatar">
                <GraduationCap className="chat-header-avatar-icon" />
              </div>
              <div>
                <div className="chat-header-title">Secretaría Virtual</div>
                <div className="chat-header-ref">
                  <ClipboardList className="chat-header-ref-icon" />
                  Consulta #{refNumber}
                </div>
              </div>
            </div>
            <span className="online-dot" />
          </div>

          <div className="chat-messages">
            {messages.map((msg, i) => (
              <div key={i} className={`msg-row ${msg.role === "assistant" ? "msg-bot" : "msg-user"}`}>
                {msg.role === "assistant" && <BotAvatar />}
                <div className={`bubble ${msg.role === "assistant" ? "bubble-bot" : "bubble-user"}`}>
                  {msg.content.split("\n").map((line, j, arr) => (
                    <span key={j}>
                      {line}
                      {j < arr.length - 1 && <br />}
                    </span>
                  ))}
                </div>
              </div>
            ))}

            {derivando && <DerivandoBubble />}

            {loading && (
              <div className="msg-row msg-bot">
                <BotAvatar />
                <div className="bubble bubble-bot">
                  <span className="typing">
                    <span className="typing-dot td1" />
                    <span className="typing-dot td2" />
                    <span className="typing-dot td3" />
                  </span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="chat-input-row">
            <input
              ref={inputRef}
              className="chat-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Escribe tu consulta aquí..."
              disabled={loading || derivando}
            />
            <button
              className={`send-btn ${loading || derivando || !input.trim() ? "send-btn--disabled" : ""}`}
              onClick={sendMessage}
              disabled={loading || derivando || !input.trim()}
            >
              <Send className="send-btn-icon" />
            </button>
          </div>
        </div>
      )}

      {chatOpen && (
        <button
          className={`close-btn ${chatVisible ? "close-btn--visible" : ""}`}
          onClick={closeChat}
          title="Cerrar chat"
        >
          <X className="close-btn-icon" />
        </button>
      )}
    </div>
  );
}