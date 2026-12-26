'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { RotateCw, Send, ShoppingCart, Sparkles, X } from 'lucide-react';
import api, { getErrorMessage } from '@/lib/api';
import { useAddToCart } from '@/hooks/useAddToCart';
import { formatPrice } from '@/lib/format';
import { Button } from '@/components/ui/button';

const SUGGESTIONS = ['Plan a healthy dinner under ৳500', 'What deals are on right now?', 'Breakfast ideas for the family', 'What do I need for chicken curry?'];
const WELCOME = {
  id: 'welcome',
  role: 'assistant',
  text: "Hi! I'm GreenBasket's shopping assistant. Ask me for meal ideas, a shopping list or the best deals, and I will suggest products from our stores.",
};

let counter = 0;
const nextId = () => `m${++counter}`;

function MiniProduct({ p, onAdd }) {
  return (
    <div className="flex items-center gap-2 rounded-xl border bg-card p-2">
      <Link href={`/shop/${p._id}`} className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-muted">
        <Image src={p.image} alt="" fill sizes="48px" className="object-cover" />
      </Link>
      <div className="min-w-0 flex-1">
        <Link href={`/shop/${p._id}`} className="block truncate text-sm font-medium hover:text-primary">{p.name}</Link>
        <p className="text-xs text-muted-foreground">{p.unit} · <span className="font-semibold text-primary">{formatPrice(p.finalPrice)}</span></p>
      </div>
      <Button size="icon" className="h-8 w-8 shrink-0" onClick={() => onAdd(p, 1)} aria-label={`Add ${p.name} to cart`}><ShoppingCart className="h-4 w-4" /></Button>
    </div>
  );
}

export default function AIChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([WELCOME]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);
  const inputRef = useRef(null);
  const addToCart = useAddToCart();

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, loading, open]);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const send = async (raw, base = messages) => {
    const text = raw.trim();
    if (!text || loading) return;

    const history = base.filter((m) => m.id !== 'welcome' && !m.error).slice(-8).map((m) => ({ role: m.role, text: m.text }));
    setMessages([...base, { id: nextId(), role: 'user', text }]);
    setInput('');
    setLoading(true);
    try {
      const { data } = await api.post('/ai/chat', { message: text, history }, { timeout: 45000 });
      setMessages((cur) => [...cur, { id: nextId(), role: 'assistant', text: data.reply, products: data.products }]);
    } catch (err) {
      setMessages((cur) => [
        ...cur,
        { id: nextId(), role: 'assistant', error: true, retryText: text, text: getErrorMessage(err, 'Something went wrong. Please try again.') },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const retry = (m) => {
    const i = messages.findIndex((x) => x.id === m.id);
    send(m.retryText, messages.slice(0, Math.max(i - 1, 0))); // drop the failed question and its error
  };

  const onSubmit = (e) => {
    e.preventDefault();
    send(input);
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 print:hidden">
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="GreenBasket shopping assistant"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="mb-3 flex h-[32rem] max-h-[75vh] w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border bg-background shadow-2xl sm:w-96"
          >
            <header className="flex items-center justify-between bg-primary px-4 py-3 text-primary-foreground">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5" />
                <div className="leading-tight">
                  <p className="font-semibold">Shopping assistant</p>
                  <p className="text-xs text-primary-foreground/80">Powered by Gemini</p>
                </div>
              </div>
              <button onClick={() => setOpen(false)} aria-label="Close assistant" className="rounded-full p-1 hover:bg-white/15"><X className="h-5 w-5" /></button>
            </header>

            <div className="flex-1 space-y-3 overflow-y-auto p-4" aria-live="polite">
              {messages.map((m) => (
                <div key={m.id} className={m.role === 'user' ? 'flex justify-end' : 'flex justify-start'}>
                  <div className={`max-w-[88%] space-y-2 ${m.role === 'user' ? '' : 'w-full'}`}>
                    <div
                      className={`whitespace-pre-wrap rounded-2xl px-3.5 py-2 text-sm ${
                        m.role === 'user'
                          ? 'ml-auto w-fit bg-primary text-primary-foreground'
                          : m.error
                            ? 'bg-destructive/10 text-destructive'
                            : 'bg-muted'
                      }`}
                    >
                      {m.text}
                      {m.error && (
                        <button onClick={() => retry(m)} disabled={loading} className="mt-2 flex items-center gap-1.5 text-xs font-semibold underline disabled:opacity-50">
                          <RotateCw className="h-3 w-3" /> Try again
                        </button>
                      )}
                    </div>
                    {m.products?.length > 0 && (
                      <div className="space-y-2">{m.products.map((p) => <MiniProduct key={p._id} p={p} onAdd={addToCart} />)}</div>
                    )}
                  </div>
                </div>
              ))}

              {messages.length === 1 && !loading && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {SUGGESTIONS.map((s) => (
                    <button key={s} onClick={() => send(s)} className="rounded-full border bg-card px-3 py-1.5 text-xs font-medium transition hover:border-primary hover:text-primary">{s}</button>
                  ))}
                </div>
              )}

              {loading && (
                <div className="flex justify-start">
                  <div className="flex items-center gap-1 rounded-2xl bg-muted px-4 py-3" role="status">
                    <span className="sr-only">The assistant is typing</span>
                    {[0, 1, 2].map((i) => (
                      <span key={i} className="h-2 w-2 animate-bounce rounded-full bg-primary/60" style={{ animationDelay: `${i * 0.15}s` }} />
                    ))}
                  </div>
                </div>
              )}
              <div ref={endRef} />
            </div>

            <form onSubmit={onSubmit} className="border-t p-3">
              <div className="flex items-center gap-2">
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  maxLength={500}
                  placeholder="Ask about meals, deals or budgets..."
                  aria-label="Message the assistant"
                  className="h-10 flex-1 rounded-full border bg-background px-4 text-sm outline-none focus-visible:ring-2 focus-visible:ring-primary"
                />
                <Button type="submit" size="icon" className="h-10 w-10 shrink-0 rounded-full" disabled={loading || !input.trim()} aria-label="Send message"><Send className="h-4 w-4" /></Button>
              </div>
              <p className="mt-1.5 text-center text-[10px] text-muted-foreground">AI suggestions can be wrong. Check prices before you order.</p>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex justify-end">
        <motion.button
          onClick={() => setOpen((o) => !o)}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.95 }}
          aria-label={open ? 'Close shopping assistant' : 'Open shopping assistant'}
          aria-expanded={open}
          className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg"
        >
          {open ? <X className="h-6 w-6" /> : <Sparkles className="h-6 w-6" />}
        </motion.button>
      </div>
    </div>
  );
}
