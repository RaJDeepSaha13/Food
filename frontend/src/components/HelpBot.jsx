import { useState } from "react";
import { MessageCircle, X, Send, Sparkles, Loader2 } from "lucide-react";
import { getGeminiChatReply } from "../services/geminiService";

// AI HelpBot logic handled via getGeminiChatReply

function HelpBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: "bot", text: "Hi! I'm here to help. Ask me anything about food donation, safety, pickup, registration, or waste reduction! 🌱" }
  ]);
  const [input, setInput] = useState("");

  const [isTyping, setIsTyping] = useState(false);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;
    const userMsg = input.trim();
    
    // Add user message to state
    const newMessages = [...messages, { role: "user", text: userMsg }];
    setMessages(newMessages);
    setInput("");
    setIsTyping(true);

    try {
      // Map current messages to Gemini history format (optional, simplified here)
      const reply = await getGeminiChatReply(userMsg);
      setMessages((prev) => [...prev, { role: "bot", text: reply }]);
    } catch (err) {
      console.error("Chat Error:", err);
      setMessages((prev) => [...prev, { role: "bot", text: "I'm having a bit of trouble thinking right now. Please try again!" }]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleQuickQuestion = (q) => {
    setInput(q);
    // Trigger send after a short delay to feel natural
    setTimeout(() => handleSend(), 100);
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 bg-gradient-to-r from-green-500 to-emerald-600 text-white p-4 rounded-full shadow-2xl hover:shadow-green-200 hover:scale-110 transition-all z-50"
        title="Need help?"
      >
        <MessageCircle size={24} />
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 w-96 max-h-[32rem] bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col z-50 overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white p-4 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <Sparkles size={18} />
          <h3 className="font-bold">Help & Support</h3>
        </div>
        <button onClick={() => setIsOpen(false)} className="hover:bg-white/20 rounded-full p-1 transition-colors">
          <X size={18} />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 max-h-64 min-h-40 scroll-smooth">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed shadow-sm ${
                m.role === "user"
                  ? "bg-green-600 text-white rounded-br-md"
                  : "bg-slate-100 text-slate-800 rounded-bl-md"
              }`}
            >
              {m.text}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-slate-100 px-4 py-2.5 rounded-2xl rounded-bl-md shadow-sm">
              <Loader2 size={16} className="animate-spin text-green-600" />
            </div>
          </div>
        )}
      </div>

      {/* Quick questions */}
      <div className="px-3 pt-2 pb-1 border-t border-slate-100 shrink-0">
        <div className="flex flex-wrap gap-1.5">
          {["What food can I donate?", "How does pickup work?", "How is food safety ensured?"].map((q) => (
            <button
              key={q}
              onClick={() => handleQuickQuestion(q)}
              className="text-xs bg-green-50 text-green-700 px-2.5 py-1 rounded-full hover:bg-green-100 transition-colors"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Input */}
      <div className="p-3 border-t border-slate-100 flex gap-2 shrink-0">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          placeholder="Ask a question..."
          className="flex-1 text-sm border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
        />
        <button
          onClick={handleSend}
          className="bg-green-600 text-white p-2.5 rounded-xl hover:bg-green-700 transition-colors shrink-0"
        >
          <Send size={16} />
        </button>
      </div>
    </div>
  );
}

export default HelpBot;
