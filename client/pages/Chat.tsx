import { useState, useRef, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ChevronLeft, Send } from "lucide-react";
import { chefsData, mockMessages } from "@/data/chefs";

interface Message {
  id: number;
  sender: "chef" | "user";
  text: string;
  timestamp: Date;
}

export default function Chat() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Message[]>(mockMessages);
  const [inputText, setInputText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const chef = chefsData.find(c => c.id === Number(id));

  useEffect(() => {
    // Scroll to bottom when messages change
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  if (!chef) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">Chef no encontrado</p>
      </div>
    );
  }

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!inputText.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: messages.length + 1,
      sender: "user",
      text: inputText,
      timestamp: new Date()
    };

    setMessages([...messages, userMessage]);
    setInputText("");
    setIsLoading(true);

    // Simulate chef response after 1 second
    setTimeout(() => {
      const responses = [
        "¡Excelente! Déjame revisar eso.",
        "Perfecto, anotado. ¿Hay algo más que deba saber?",
        "Entendido. Me parece una gran idea.",
        "Gracias por la información. ¿Hay alguna preferencia especial?",
        "Claro, lo puedo hacer. ¿Algo más?",
        "Anotado. Cualquier cosa más, cuéntame."
      ];

      const randomResponse = responses[Math.floor(Math.random() * responses.length)];

      const chefMessage: Message = {
        id: messages.length + 2,
        sender: "chef",
        text: randomResponse,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, chefMessage]);
      setIsLoading(false);
    }, 1000);
  };

  const formatTime = (date: Date) => {
    return new Date(date).toLocaleTimeString('es-MX', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('es-MX', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
  };

  let lastDate = "";

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center gap-4">
          <button
            onClick={() => navigate(`/chef/${chef.id}`)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <div className="flex-1 flex items-center gap-3">
            <img
              src={chef.foto}
              alt={chef.nombre}
              className="w-10 h-10 rounded-full object-cover"
            />
            <div>
              <h1 className="text-lg font-bold text-gray-900">{chef.nombre}</h1>
              <p className="text-xs text-gray-600">{chef.especialidad}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4 max-w-4xl mx-auto w-full">
        {messages.map((message, index) => {
          const currentDate = formatDate(message.timestamp);
          const showDateDivider = currentDate !== lastDate;
          lastDate = currentDate;

          return (
            <div key={message.id}>
              {showDateDivider && (
                <div className="flex items-center gap-4 my-4">
                  <div className="flex-1 h-px bg-gray-300" />
                  <p className="text-xs text-gray-500 font-medium">{currentDate}</p>
                  <div className="flex-1 h-px bg-gray-300" />
                </div>
              )}

              <div
                className={`flex ${
                  message.sender === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl ${
                    message.sender === "user"
                      ? "bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-br-none"
                      : "bg-white border border-gray-200 text-gray-900 rounded-bl-none shadow-sm"
                  }`}
                >
                  <p className="text-sm">{message.text}</p>
                  <p
                    className={`text-xs mt-1 ${
                      message.sender === "user"
                        ? "text-orange-100"
                        : "text-gray-500"
                    }`}
                  >
                    {formatTime(message.timestamp)}
                  </p>
                </div>
              </div>
            </div>
          );
        })}

        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white border border-gray-200 text-gray-900 rounded-2xl rounded-bl-none px-4 py-3 shadow-sm">
              <div className="flex gap-2">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce animation-delay-100" />
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce animation-delay-200" />
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input area */}
      <div className="sticky bottom-0 bg-white border-t border-gray-200 px-4 py-4 max-w-4xl mx-auto w-full">
        <form onSubmit={handleSendMessage} className="flex gap-3">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Escribe tu mensaje..."
            disabled={isLoading}
            className="flex-1 px-4 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
          />
          <Button
            type="submit"
            disabled={!inputText.trim() || isLoading}
            className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 disabled:opacity-50 disabled:cursor-not-allowed text-white p-3 rounded-full flex items-center justify-center"
            size="icon"
          >
            <Send className="w-4 h-4" />
          </Button>
        </form>
        <p className="text-xs text-gray-500 mt-2 text-center">
          Chat simulado - Sin conexión a servidor
        </p>
      </div>
    </div>
  );
}
