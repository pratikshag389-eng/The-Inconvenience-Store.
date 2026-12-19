import { useState } from 'react';
import { ChevronDown, RefreshCw, Send, ShieldAlert } from 'lucide-react';
import {
  EXCUSES,
  FAQS,
  MANAGER_RESPONSES,
  SUPPORT_PRESETS,
} from '../data/siteContent';
import { FragileButton } from './ChaoticButtons';
import type { SoundEffectId } from '../lib/soundEffects';
import type { BotMood } from '../types/store';

interface ChatMessage {
  id: number;
  sender: 'user' | 'bot';
  text: string;
}

interface SupportPageProps {
  onBumpRage: (amount: number) => void;
  onNotify: (message: string, tone?: 'default' | 'warning' | 'success' | 'sass') => void;
  onBotSpeak: (message: string, mood: BotMood) => void;
  onPlayEffect: (effect: SoundEffectId) => void;
}

export function SupportPage({ onBumpRage, onNotify, onBotSpeak, onPlayEffect }: SupportPageProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      sender: 'bot',
      text: 'Welcome to Customer Support. Nobody here knows anything, including me. Ask away.',
    },
  ]);
  const [chatInput, setChatInput] = useState('');
  const [nextMsgId, setNextMsgId] = useState(2);

  const [excuseIdx, setExcuseIdx] = useState(0);
  const [managerStep, setManagerStep] = useState(0);
  const [managerQuote, setManagerQuote] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Complaint form state
  const [name, setName] = useState('');
  const [orderId, setOrderId] = useState('');
  const [urgency, setUrgency] = useState('Mildly Annoyed');
  const [complaint, setComplaint] = useState('');
  const [errors, setErrors] = useState<{ name?: string; complaint?: string }>({});
  const [ticket, setTicket] = useState<string | null>(null);

  const appendChat = (userText: string, botText: string) => {
    setMessages((prev) => [
      ...prev,
      { id: nextMsgId, sender: 'user', text: userText },
      { id: nextMsgId + 1, sender: 'bot', text: botText },
    ]);
    setNextMsgId((n) => n + 2);
  };

  const handlePreset = (question: string, answer: string) => {
    appendChat(question, answer);
    onBumpRage(4);
    onBotSpeak(answer, 'smug');
  };

  const handleCustomChat = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = chatInput.trim();
    if (!trimmed) {
      onNotify('Even a blank question deserves a blank answer.', 'warning');
      return;
    }

    const lower = trimmed.toLowerCase();
    let reply =
      'Interesting complaint. I have carefully forwarded it to my recycling bin.';
    if (lower.includes('order') || lower.includes('where') || lower.includes('track')) {
      reply = 'Somewhere between your expectations and reality.';
    } else if (lower.includes('refund') || lower.includes('money') || lower.includes('return')) {
      reply = 'We can offer emotional compensation. ₹0.';
    } else if (lower.includes('sorry') || lower.includes('help') || lower.includes('please')) {
      reply = 'Politeness confuses our servers. Try sounding mildly dramatic.';
    } else if (lower.includes('hi') || lower.includes('hello') || lower.includes('hey')) {
      reply = 'Oh, hello. Did you lose your patience already or are you just warming up?';
    } else if (lower.includes('coupon') || lower.includes('discount')) {
      reply = 'Fine: try REGRET100, WHYNOT, or NOREFUNDS. Tell nobody.';
    }

    appendChat(trimmed, reply);
    setChatInput('');
    onBumpRage(3);
  };

  const handleNextExcuse = () => {
    const next = (excuseIdx + 1) % EXCUSES.length;
    setExcuseIdx(next);
    onBumpRage(3);
    onNotify('Fresh excuse generated. Zero accountability included.', 'default');
  };

  const handleManager = () => {
    const response = MANAGER_RESPONSES[managerStep % MANAGER_RESPONSES.length];
    setManagerQuote(response);
    setManagerStep((s) => s + 1);
    onBumpRage(9);
    onBotSpeak(response, 'shocked');
    onNotify('Escalation level raised. Nobody picked up.', 'warning');
  };

  const handleComplaintSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { name?: string; complaint?: string } = {};
    if (!name.trim()) {
      nextErrors.name = 'We need to know who to politely ignore.';
    }
    if (complaint.trim().length < 10) {
      nextErrors.complaint = 'Give us at least 10 characters of dramatic frustration.';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      onBumpRage(5);
      return;
    }

    const code = `NOPE-${Math.floor(1000 + Math.random() * 9000)}`;
    setTicket(code);
    setName('');
    setOrderId('');
    setComplaint('');
    onBumpRage(8);
    onPlayEffect('celebration');
    onNotify(`Your confidence is impressive! Ticket ${code} filed safely in the void.`, 'sass');
    onBotSpeak(`Filed ${code}. Estimated reply time: never.`, 'judging');
  };

  return (
    <div className="w-full paper-surface border-b border-plum/15 py-14 lg:py-20">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 space-y-14">
        {/* Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="font-mono text-xs text-mocha uppercase tracking-wider">
              Page 04 · Customer Support — Nobody Knows Anything
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-plum">
              How can we mildly confuse you today?
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto">
            <FragileButton
              mode="crack"
              label="Instant Refund"
              brokenText="404: BUTTON NOT FOUND."
              stickerText="WHO GAVE YOU PERMISSION?"
              stickerExpression="angry"
              compact
              onPlayEffect={onPlayEffect}
              onBotSpeak={onBotSpeak}
              onBumpRage={onBumpRage}
              onNotify={onNotify}
            />
            <button
              type="button"
              onClick={handleManager}
              className="inline-flex items-center justify-center gap-2 bg-coral hover:bg-coral-deep text-plum hover:text-cream-light border-2 border-plum sticker-shadow-sm px-5 py-3 rounded-md font-display text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
            >
              <ShieldAlert className="w-4 h-4 shrink-0" />
              <span>SPEAK TO THE MANAGER</span>
            </button>
          </div>
        </div>

        {managerQuote && (
          <div className="bg-mustard/40 border-2 border-plum rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase text-mocha">
                Manager Escalation #{managerStep}
              </p>
              <p className="font-display text-lg font-bold text-plum mt-1">
                &ldquo;{managerQuote}&rdquo;
              </p>
            </div>
            <button
              type="button"
              onClick={handleManager}
              className="px-4 py-2 rounded-md border-2 border-plum bg-cream text-xs font-mono font-semibold text-plum hover:bg-coral/40 cursor-pointer shrink-0"
            >
              Escalate Harder
            </button>
          </div>
        )}

        {/* Chatbot + Excuse Generator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Fake Chatbot */}
          <div className="lg:col-span-7 bg-cream-light border-2 border-plum rounded-xl overflow-hidden sticker-shadow">
            <div className="bg-plum text-cream px-5 py-4 flex items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-bold text-cream">
                  REGRET BOT Support Desk
                </h2>
                <p className="font-mono text-[11px] text-mustard">
                  Zero empathy · Instant sarcasm
                </p>
              </div>
              <span className="font-mono text-xs text-cream/65">
                {messages.length} msgs
              </span>
            </div>

            <div className="p-5 space-y-4">
              <div className="bg-cream border border-plum/25 rounded-lg p-4 h-64 overflow-y-auto space-y-3">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${
                      msg.sender === 'user' ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    <div
                      className={`max-w-[82%] px-3.5 py-2.5 rounded-lg text-sm leading-snug border border-plum/30 ${
                        msg.sender === 'user'
                          ? 'bg-teal text-plum font-medium'
                          : 'bg-cream-light text-plum'
                      }`}
                    >
                      <span className="block font-mono text-[10px] uppercase text-mocha mb-0.5">
                        {msg.sender === 'user' ? 'You' : 'Regret Bot'}
                      </span>
                      {msg.text}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-2">
                {SUPPORT_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handlePreset(preset.question, preset.answer)}
                    className="px-3 py-1.5 rounded-md border border-plum/40 bg-cream hover:bg-mustard/50 text-xs font-medium text-plum transition-colors cursor-pointer"
                  >
                    {preset.question}
                  </button>
                ))}
              </div>

              <form onSubmit={handleCustomChat} className="flex gap-2">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Type a complaint nobody will read..."
                  className="flex-1 min-w-0 bg-cream border-2 border-plum/40 focus:border-plum rounded-md px-3.5 py-2.5 text-sm text-plum placeholder:text-plum/40"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-plum hover:bg-mocha text-cream px-4 py-2.5 rounded-md text-xs font-display font-semibold cursor-pointer shrink-0"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send</span>
                </button>
              </form>
            </div>
          </div>

          {/* Right column: Excuse generator + Complaint Form */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-teal/25 border-2 border-plum rounded-xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-bold text-plum">
                  Random Excuse Generator
                </h2>
                <span className="font-mono text-xs text-mocha tabular-nums">
                  {excuseIdx + 1}/{EXCUSES.length}
                </span>
              </div>
              <p className="bg-cream-light border border-plum/30 rounded-lg p-4 text-sm font-medium text-plum leading-relaxed min-h-[76px]">
                &ldquo;{EXCUSES[excuseIdx]}&rdquo;
              </p>
              <button
                type="button"
                onClick={handleNextExcuse}
                className="w-full inline-flex items-center justify-center gap-2 bg-plum hover:bg-mocha text-cream py-2.5 px-4 rounded-md font-display text-xs sm:text-sm font-semibold cursor-pointer transition-colors"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Generate Another Excuse</span>
              </button>
            </div>

            <form
              onSubmit={handleComplaintSubmit}
              className="bg-cream-light border-2 border-plum rounded-xl p-6 space-y-4 sticker-shadow"
            >
              <h2 className="font-display text-xl font-bold text-plum">
                Official Complaint Form
              </h2>

              {ticket && (
                <div className="bg-olive/30 border border-plum/40 rounded-md p-3 text-xs text-plum">
                  Ticket <span className="font-mono font-bold">{ticket}</span>{' '}
                  logged successfully. Our team promises not to read it.
                </div>
              )}

              <label className="block space-y-1">
                <span className="font-mono text-[11px] font-semibold text-plum">
                  Your Name *
                </span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                  }}
                  placeholder="Who is mildly upset?"
                  className="w-full bg-cream border border-plum/40 focus:border-plum rounded-md px-3 py-2 text-sm text-plum"
                />
                {errors.name && (
                  <span className="block text-xs text-coral-deep font-medium">
                    {errors.name}
                  </span>
                )}
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="block space-y-1">
                  <span className="font-mono text-[11px] font-semibold text-plum">
                    Fake Order ID
                  </span>
                  <input
                    type="text"
                    value={orderId}
                    onChange={(e) => setOrderId(e.target.value)}
                    placeholder="INC-0000-NOPE"
                    className="w-full bg-cream border border-plum/40 focus:border-plum rounded-md px-3 py-2 font-mono text-xs text-plum"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="font-mono text-[11px] font-semibold text-plum">
                    Drama Level
                  </span>
                  <select
                    value={urgency}
                    onChange={(e) => setUrgency(e.target.value)}
                    className="w-full bg-cream border border-plum/40 focus:border-plum rounded-md px-3 py-2 text-xs text-plum cursor-pointer"
                  >
                    <option>Mildly Annoyed</option>
                    <option>Sighing Audibly</option>
                    <option>Dramatically Exhausted</option>
                    <option>Calling My Mom</option>
                  </select>
                </label>
              </div>

              <label className="block space-y-1">
                <span className="font-mono text-[11px] font-semibold text-plum">
                  Your Grievance *
                </span>
                <textarea
                  rows={3}
                  value={complaint}
                  onChange={(e) => {
                    setComplaint(e.target.value);
                    if (errors.complaint) {
                      setErrors((p) => ({ ...p, complaint: undefined }));
                    }
                  }}
                  placeholder="Describe your completely understandable frustration..."
                  className="w-full bg-cream border border-plum/40 focus:border-plum rounded-md px-3 py-2 text-sm text-plum resize-none"
                />
                {errors.complaint && (
                  <span className="block text-xs text-coral-deep font-medium">
                    {errors.complaint}
                  </span>
                )}
              </label>

              <button
                type="submit"
                className="w-full bg-mustard hover:bg-coral text-plum border-2 border-plum py-2.5 px-4 rounded-md font-display text-sm font-bold cursor-pointer transition-colors"
              >
                Submit Complaint ({urgency})
              </button>
            </form>
          </div>
        </div>

        {/* Fake FAQ accordion */}
        <div className="space-y-5">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-plum">
            Frequently Avoided Questions
          </h2>
          <div className="divide-y-2 divide-plum/15 border-2 border-plum rounded-xl overflow-hidden bg-cream-light">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-cream transition-colors cursor-pointer"
                  >
                    <span className="font-display text-base font-bold text-plum">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-plum shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-plum/80 leading-relaxed bg-cream/60">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
