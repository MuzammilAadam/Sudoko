import { useState } from 'react';
import { Bot, Send, X, Loader2 } from 'lucide-react';
import { sendSudokuChat } from '../services/sudokuApi';

export default function SudokuChatbot({ gameId }) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'assistant', text: 'Hi! I can explain Sudoku, analyze a cell, or give a gentle hint. हिंदी, اردو یا Hinglish mein bhi pooch sakte hain.' },
  ]);
  const [conversationId] = useState(() => `game-${gameId}-${Date.now()}`);
  const suggestions = ['Give me a gentle hint', 'What are the candidates for the selected cell?', 'Explain Naked Singles'];

  async function send(text = input) {
    const message = text.trim();
    if (!message || !gameId || busy) return;
    setInput('');
    setMessages((items) => [...items, { role: 'user', text: message }]);
    setBusy(true);
    try {
      const response = await sendSudokuChat({ conversationId, gameId, message });
      setMessages((items) => [...items, { role: 'assistant', text: response.message }]);
    } catch (error) {
      setMessages((items) => [...items, { role: 'assistant', text: error.message || 'I could not reach the Sudoku coach.' }]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      {open && (
        <section className="sudoku-chat-panel neo-card" aria-label="Sudoku AI assistant">
          <header className="sudoku-chat-header">
            <div><Bot size={20} /> <strong>Sudoku Coach</strong><small>Powered by local AI</small></div>
            <button className="sudoku-chat-close" onClick={() => setOpen(false)} aria-label="Close"><X size={18} /></button>
          </header>
          <div className="sudoku-chat-messages">
            {messages.map((item, index) => <div key={index} className={`sudoku-chat-message ${item.role}`}>{item.text}</div>)}
            {busy && <div className="sudoku-chat-message assistant"><Loader2 size={16} className="animate-spin" /> Thinking…</div>}
          </div>
          <div className="sudoku-chat-suggestions">{suggestions.map((suggestion) => <button key={suggestion} onClick={() => send(suggestion)} disabled={busy}>{suggestion}</button>)}</div>
          <form className="sudoku-chat-form" onSubmit={(event) => { event.preventDefault(); send(); }}>
            <input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask your Sudoku coach…" disabled={busy || !gameId} />
            <button className='items-center justify-center' type="submit" aria-label="Send" disabled={busy || !input.trim() || !gameId}><Send size={18} /></button>
          </form>
        </section>
      )}
      <button className="sudoku-chat-fab neo-btn neo-btn-pink" onClick={() => setOpen((value) => !value)} aria-label="Open Sudoku AI assistant"><Bot size={22} /> <span>AI Coach</span></button>
    </>
  );
}
