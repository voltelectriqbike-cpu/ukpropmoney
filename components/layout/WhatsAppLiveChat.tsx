'use client';

import { useEffect, useState } from 'react';
import { MessageCircle, Send, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { siteConfig } from '@/config/site';

const QUICK_PROMPTS = [
  'Hi, I would like to order realistic British Pounds prop money (£5–£50).',
  'Hi, I need Euro prop banknotes (€5–€500) for an upcoming shoot.',
  'Hi, can you confirm same-day or next-day UK courier availability?',
] as const;

export function WhatsAppLiveChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState<string>(QUICK_PROMPTS[0]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const trimmed = message.trim() || QUICK_PROMPTS[0];
  const whatsappUrl = `${siteConfig.contact.whatsappHref}?text=${encodeURIComponent(trimmed)}`;

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      <AnimatePresence>
        {isOpen ? (
          <motion.section
            key="whatsapp-chat-panel"
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            aria-label="WhatsApp Live Chat"
            className="w-[calc(100vw-2.5rem)] max-w-sm overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl"
          >
            <div className="flex items-start justify-between gap-3 bg-zinc-900 px-5 py-4 text-white border-b border-zinc-800">
              <div>
                <p className="font-serif text-base font-bold leading-snug">
                  WhatsApp Live Chat
                </p>
                <p className="mt-0.5 text-xs text-yellow-400">
                  {siteConfig.name} ·{' '}
                  <span className="font-mono tabular-nums">{siteConfig.contact.whatsapp}</span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close WhatsApp live chat"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-zinc-300 transition-colors hover:bg-zinc-800 hover:text-yellow-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-4 p-4">
              <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-3 text-xs leading-relaxed text-zinc-700">
                Direct studio &amp; customer desk on WhatsApp. Ask about pack pricing, bulk
                denominations, or UK courier dispatch ({siteConfig.contact.hours}).
              </div>

              <div className="space-y-1.5">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-zinc-500">
                  Quick topics
                </p>
                <div className="flex flex-col gap-1.5">
                  {QUICK_PROMPTS.map((prompt) => {
                    const isSelected = message === prompt;
                    return (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => setMessage(prompt)}
                        className={`rounded-lg border px-3 py-2 text-left text-xs transition-colors ${
                          isSelected
                            ? 'border-yellow-700 bg-yellow-50 font-medium text-yellow-900'
                            : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300 hover:bg-zinc-50'
                        }`}
                      >
                        {prompt}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="whatsapp-livechat-message"
                  className="mb-1 block text-xs font-semibold text-zinc-700"
                >
                  Your WhatsApp message
                </label>
                <textarea
                  id="whatsapp-livechat-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Type your prop money order question..."
                  className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-yellow-700 focus:outline-none focus:ring-2 focus:ring-yellow-700/20"
                />
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-yellow-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-yellow-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-700"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Chat on WhatsApp ({siteConfig.contact.whatsapp})</span>
              </a>
            </div>
          </motion.section>
        ) : null}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Close WhatsApp Live Chat' : 'Open WhatsApp Live Chat'}
        className="inline-flex h-12 items-center gap-2.5 rounded-full bg-yellow-700 px-4 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-yellow-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-700"
      >
        {isOpen ? (
          <X className="h-5 w-5" aria-hidden="true" />
        ) : (
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
        )}
        <span>WhatsApp Live Chat</span>
      </button>
    </div>
  );
}
