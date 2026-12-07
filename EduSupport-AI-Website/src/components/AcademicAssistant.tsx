import { useEffect, useRef, useState } from 'react';
import { Bot, Send, User, Info } from 'lucide-react';
import { getAcademicDemoResponse } from '@/lib/demoAI';

interface Message {
  id: number;
  role: 'user' | 'assistant';
  text: string;
  demo?: boolean;
}

const suggestions = [
  'What is Artificial Intelligence?',
  'Explain Python with a simple example',
  'Explain derivatives in mathematics',
  'Make a study plan for my AI exam',
];

let nextId = 1;

export default function AcademicAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: nextId++,
      role: 'assistant',
      text: 'Hello! I\u2019m your AI Academic Assistant (demo mode). Ask me about difficult subjects, study planning or exam preparation, and I\u2019ll do my best to help.',
      demo: true,
    },
  ]);
  const [input, setInput] = useState('');
  const [thinking, setThinking] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, thinking]);

  const send = (raw: string) => {
    const text = raw.trim();
    if (!text || thinking) return;
    setInput('');
    setMessages((prev) => [...prev, { id: nextId++, role: 'user', text }]);
    setThinking(true);
    // Simulated thinking delay so the demo feels like a live assistant.
    window.setTimeout(() => {
      const demo = getAcademicDemoResponse(text);
      setMessages((prev) => [
        ...prev,
        { id: nextId++, role: 'assistant', text: demo.answer, demo: true },
      ]);
      setThinking(false);
    }, 700);
  };

  return (
    <div>
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-navy-900">AI Academic Assistant</h1>
          <p className="mt-1 text-sm text-slate-600">
            Ask questions, get subject explanations and plan your studies.
          </p>
        </div>
        <span className="demo-badge">
          <Info className="h-3.5 w-3.5" />
          Demo response
        </span>
      </header>

      <div className="mt-6 flex h-[65vh] min-h-[480px] flex-col rounded-2xl border border-navy-100 bg-white shadow-card">
        <div className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-6">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex items-start gap-3 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                  m.role === 'assistant' ? 'bg-navy-900' : 'bg-sky-500'
                }`}
              >
                {m.role === 'assistant' ? (
                  <Bot className="h-5 w-5 text-sky-300" />
                ) : (
                  <User className="h-5 w-5 text-white" />
                )}
              </div>
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed sm:max-w-[70%] ${
                  m.role === 'assistant'
                    ? 'rounded-tl-sm bg-slate-100 text-slate-800'
                    : 'rounded-tr-sm bg-navy-900 text-white'
                }`}
              >
                {m.role === 'assistant' && m.demo && (
                  <span className="demo-badge mb-2">Demo response</span>
                )}
                <p className="whitespace-pre-line">{m.text}</p>
              </div>
            </div>
          ))}
          {thinking && (
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-navy-900">
                <Bot className="h-5 w-5 text-sky-300" />
              </div>
              <div className="flex items-center gap-1.5 rounded-2xl rounded-tl-sm bg-slate-100 px-4 py-3.5">
                <span className="h-2 w-2 animate-bounce rounded-full bg-navy-300 [animation-delay:-0.3s]" />
                <span className="h-2 w-2 animate-bounce rounded-full bg-navy-300 [animation-delay:-0.15s]" />
                <span className="h-2 w-2 animate-bounce rounded-full bg-navy-300" />
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        <div className="border-t border-navy-100 p-4 sm:px-6">
          <div className="mb-3 flex flex-wrap gap-2">
            {suggestions.map((s) => (
              <button
                key={s}
                onClick={() => send(s)}
                disabled={thinking}
                className="rounded-full border border-navy-100 bg-navy-50 px-3 py-1.5 text-xs font-medium text-navy-800 transition-colors duration-150 hover:border-sky-300 hover:bg-sky-100 disabled:opacity-50"
              >
                {s}
              </button>
            ))}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="flex gap-2"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask an academic question, e.g. explain recursion&hellip;"
              aria-label="Your question"
              className="flex-1 rounded-lg border border-navy-200 bg-white px-4 py-2.5 text-sm text-slate-800 outline-none transition-colors duration-150 placeholder:text-slate-400 focus:border-sky-400 focus:ring-2 focus:ring-sky-100"
            />
            <button
              type="submit"
              disabled={!input.trim() || thinking}
              aria-label="Send message"
              className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-navy-800 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Send className="h-4 w-4" />
              <span className="hidden sm:inline">Send</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
