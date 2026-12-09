import { useState, useRef, useEffect } from 'react';
import { portfolioData } from '../data/portfolioData';
import { X, Sparkles, User, Bot, CornerDownLeft } from 'lucide-react';

interface JadeAssistantProps {
  isOpen: boolean;
  onClose: () => void;
}

interface Message {
  sender: 'user' | 'jade';
  text: string;
  time: string;
}

export function JadeAssistant({ isOpen, onClose }: JadeAssistantProps) {
  const { jadeKnowledge } = portfolioData;

  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'jade',
      text: jadeKnowledge.greeting,
      time: 'Just now',
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = (textToSend?: string) => {
    const query = (textToSend || inputValue).trim();
    if (!query) return;

    const userMsg: Message = {
      sender: 'user',
      text: query,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputValue('');
    setIsTyping(true);

    setTimeout(() => {
      const q = query.toLowerCase();
      let reply = '';

      if (q.includes('hackathon') || q.includes('25k') || q.includes('appointment') || q.includes('prize') || q.includes('award')) {
        reply =
          'Jagan won 1st Prize and a ₹25,000 cash grant at the state-level IBM Naan Mudhalvan Hackathon 2026. He built the Smart Appointment Scheduling System using React.js, Node.js, Express, and MongoDB with secure role-based access.';
      } else if (q.includes('ar') || q.includes('earthquake') || q.includes('unity') || q.includes('disaster')) {
        reply =
          '"Earthquake Awareness Using AR" is a mobile spatial simulation Jagan built with Unity3D, Google ARCore, and C#. It detects real-world room planes and simulates Richter-scale structural stress and emergency hazards for practical public safety education.';
      } else if (q.includes('sensor') || q.includes('bos') || q.includes('surveillance') || q.includes('yolo') || q.includes('opencv')) {
        reply =
          '"Brain of Sensors (BoS)" is an offline-first AI surveillance system built with Python, YOLOv11, OpenCV, Flask, SQLite, and Chart.js. It detects objects in real time, classifies incidents by urgency, and exports 7-day PDF reports.';
      } else if (q.includes('skill') || q.includes('stack') || q.includes('tech') || q.includes('technologies')) {
        reply =
          'Jagan’s toolkit spans: Languages (Python, Java, C#, JS, SQL), Full-Stack (React, Node, Express, Flask, MongoDB, Supabase, MySQL), AI/CV (YOLOv11, OpenCV, scikit-learn), and Spatial (Unity3D, ARCore).';
      } else if (q.includes('cgpa') || q.includes('college') || q.includes('education') || q.includes('degree') || q.includes('btech')) {
        reply =
          'Jagan is pursuing a B.Tech in Artificial Intelligence & Data Science (2023–2027) at Chettinad College of Engineering and Technology (CCET) with an 8.2 CGPA.';
      } else if (q.includes('contact') || q.includes('email') || q.includes('hire') || q.includes('phone') || q.includes('reach')) {
        reply =
          'You can email Jagan at vasujagan382@gmail.com, text via WhatsApp at +91 9345591948, or connect on LinkedIn (linkedin.com/in/jagan2406).';
      } else {
        reply =
          `I am tuned to Jagan's engineering portfolio. I can detail his ₹25,000 IBM Hackathon win, the AR Earthquake project, Brain of Sensors (BoS), or his technical toolkit!`;
      }

      setMessages((prev) => [
        ...prev,
        {
          sender: 'jade',
          text: reply,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
      setIsTyping(false);
    }, 450);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-xs transition-opacity">
      <div className="w-full max-w-md h-full bg-[var(--surface)] border-l border-[var(--border)] flex flex-col shadow-2xl animate-in slide-in-from-right duration-300">
        {/* Header */}
        <div className="p-4 border-b border-[var(--border)] flex items-center justify-between bg-[var(--elevated)]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-[var(--accent)]/15 border border-[var(--accent)] text-[var(--accent)] flex items-center justify-center">
              <Bot size={16} />
            </div>
            <div>
              <div className="flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--text)]">
                <span>JADE</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              </div>
              <span className="font-mono text-[10px] text-[var(--text-secondary)]">
                Jagan's AI Portfolio Guide
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-md text-[var(--text-secondary)] hover:text-[var(--text)] hover:bg-[var(--surface)] transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Message Log */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`flex gap-2.5 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {m.sender === 'jade' && (
                <div className="w-6 h-6 rounded-full bg-[var(--accent)]/20 text-[var(--accent)] flex items-center justify-center shrink-0 mt-1">
                  <Sparkles size={12} />
                </div>
              )}
              <div
                className={`max-w-[85%] rounded-lg p-3 text-xs leading-relaxed ${
                  m.sender === 'user'
                    ? 'bg-[var(--accent)] text-[var(--color-dark-bg)] font-medium font-sans'
                    : 'bg-[var(--elevated)] border border-[var(--border)] text-[var(--text)] font-sans'
                }`}
              >
                {m.text}
                <div
                  className={`text-[9px] font-mono mt-1 ${
                    m.sender === 'user' ? 'text-[var(--color-dark-bg)]/70' : 'text-[var(--text-secondary)]'
                  }`}
                >
                  {m.time}
                </div>
              </div>
              {m.sender === 'user' && (
                <div className="w-6 h-6 rounded-full bg-[var(--elevated)] text-[var(--text)] flex items-center justify-center shrink-0 mt-1">
                  <User size={12} />
                </div>
              )}
            </div>
          ))}

          {isTyping && (
            <div className="flex gap-2 items-center text-[var(--text-secondary)] font-mono text-[11px] pl-8">
              <span className="animate-pulse">Jade is typing...</span>
            </div>
          )}
        </div>

        {/* Suggested Quick Question Pills */}
        <div className="p-3 border-t border-[var(--border)] bg-[var(--surface)]">
          <span className="font-mono text-[10px] text-[var(--text-secondary)] uppercase tracking-wider block mb-2">
            Suggested Prompts:
          </span>
          <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto scrollbar-hide">
            {jadeKnowledge.suggestedQuestions.map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(q)}
                className="px-2.5 py-1 rounded bg-[var(--elevated)] hover:bg-[var(--accent)]/15 border border-[var(--border)] text-[11px] font-mono text-[var(--text-secondary)] hover:text-[var(--accent)] transition-all text-left"
              >
                {q}
              </button>
            ))}
          </div>
        </div>

        {/* Input Bar */}
        <div className="p-3 border-t border-[var(--border)] bg-[var(--elevated)]">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask anything about Jagan's work..."
              className="flex-1 bg-[var(--surface)] border border-[var(--border)] rounded-md px-3 py-2 text-xs text-[var(--text)] placeholder-[var(--text-secondary)] focus:outline-none focus:border-[var(--accent)] font-sans"
            />
            <button
              type="submit"
              disabled={!inputValue.trim()}
              className="p-2 rounded-md bg-[var(--accent)] text-[var(--color-dark-bg)] disabled:opacity-40 hover:opacity-90 transition-opacity"
            >
              <CornerDownLeft size={14} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
export default JadeAssistant;
