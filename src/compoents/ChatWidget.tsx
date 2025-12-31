import React, { useState, useEffect, useRef } from "react";
import { Send, MessageSquare, X, Minimize2 } from "lucide-react";
import { getMessage } from "../services/message";
import type { ChatState, Message } from "../types/types";

const ChatWidget = () => {
  const [state, setState] = useState<ChatState>({
    messages: [],
    isLoading: false,
    error: null,
    sessionId: null,
    isOpen: false,
    isMinimized: false,
  });

  const [inputValue, setInputValue] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const MAX_MESSAGE_LENGTH = 2000; // Character limit for messages

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [state.messages]);

  // Focus input when chat opens
  useEffect(() => {
    if (state.isOpen && !state.isMinimized) {
      inputRef.current?.focus();
    }
  }, [state.isOpen, state.isMinimized]);

  // Auto-resize textarea
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.style.height = "auto";
      inputRef.current.style.height = `${Math.min(
        inputRef.current.scrollHeight,
        150
      )}px`;
    }
  }, [inputValue]);

  // Initialize with welcome message
  useEffect(() => {
    if (state.isOpen && state.messages.length === 0) {
      setState((prev) => ({
        ...prev,
        messages: [
          {
            id: "welcome",
            role: "assistant",
            content:
              "Hi! I'm your support assistant. I can help you with questions about shipping, returns, product information, and more. How can I help you today?",
            timestamp: new Date(),
          },
        ],
      }));
    }
  }, [state.isOpen]);

  const handleSendMessage = async () => {
    const trimmedInput = inputValue.trim();
    if (
      !trimmedInput ||
      state.isLoading ||
      trimmedInput.length > MAX_MESSAGE_LENGTH
    )
      return;

    const userMessage: Message = {
      id: `user_${Date.now()}`,
      role: "user",
      content: trimmedInput,
      timestamp: new Date(),
    };

    setState((prev) => ({
      ...prev,
      messages: [...prev.messages, userMessage],
      isLoading: true,
      error: null,
    }));

    setInputValue("");

    try {
      const { reply, sessionId } = await getMessage(
        trimmedInput,
        state.sessionId
      );

      const assistantMessage: Message = {
        id: `assistant_${Date.now()}`,
        role: "assistant",
        content: reply,
        timestamp: new Date(),
      };

      setState((prev) => ({
        ...prev,
        messages: [...prev.messages, assistantMessage],
        isLoading: false,
        sessionId,
      }));
    } catch (error) {
      setState((prev) => ({
        ...prev,
        isLoading: false,
        error: "Sorry, I encountered an error. Please try again.",
      }));
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
    // Shift+Enter will naturally create a new line (default textarea behavior)
  };

  const toggleChat = () => {
    setState((prev) => ({ ...prev, isOpen: !prev.isOpen, isMinimized: false }));
  };

  const toggleMinimize = () => {
    setState((prev) => ({ ...prev, isMinimized: !prev.isMinimized }));
  };

  if (!state.isOpen) {
    return (
      <button
        onClick={toggleChat}
        className="fixed bottom-6 right-6 bg-blue-600 hover:bg-blue-700 text-white rounded-full p-4 shadow-lg transition-all duration-200 hover:scale-110 z-50"
        aria-label="Open chat"
      >
        <MessageSquare size={24} />
      </button>
    );
  }

  return (
    <div
      className="fixed bottom-6 right-6 z-50 flex flex-col"
      style={{ width: "384px", maxHeight: "700px" }}
    >
      <div className="bg-white rounded-lg shadow-2xl flex flex-col overflow-hidden border border-gray-200">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MessageSquare size={20} />
            <div>
              <h3 className="font-semibold text-sm">Support Chat</h3>
              <p className="text-xs text-blue-100">
                We typically reply instantly
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={toggleMinimize}
              className="hover:bg-blue-800 p-1 rounded transition-colors"
              aria-label="Minimize chat"
            >
              <Minimize2 size={18} />
            </button>
            <button
              onClick={toggleChat}
              className="hover:bg-blue-800 p-1 rounded transition-colors"
              aria-label="Close chat"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {!state.isMinimized && (
          <>
            {/* Messages Area */}
            <div
              className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50"
              style={{ height: "400px" }}
            >
              {state.messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${
                    message.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[80%] rounded-lg px-4 py-2 ${
                      message.role === "user"
                        ? "bg-blue-600 text-white"
                        : "bg-white text-gray-800 border border-gray-200"
                    }`}
                  >
                    <p className="text-sm whitespace-pre-wrap">
                      {message.content}
                    </p>
                    <p
                      className={`text-xs mt-1 ${
                        message.role === "user"
                          ? "text-blue-100"
                          : "text-gray-500"
                      }`}
                    >
                      {message.timestamp.toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>
                </div>
              ))}

              {state.isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white border border-gray-200 rounded-lg px-4 py-2">
                    <div className="flex gap-1">
                      <div
                        className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: "0ms" }}
                      ></div>
                      <div
                        className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: "150ms" }}
                      ></div>
                      <div
                        className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: "300ms" }}
                      ></div>
                    </div>
                  </div>
                </div>
              )}

              {state.error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-2 rounded-lg text-sm">
                  {state.error}
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="border-t border-gray-200 p-4 bg-white">
              <div className="flex gap-2 items-end">
                <textarea
                  ref={inputRef}
                  value={inputValue}
                  onChange={(e) => {
                    const newValue = e.target.value;
                    if (newValue.length <= MAX_MESSAGE_LENGTH) {
                      setInputValue(newValue);
                    }
                  }}
                  onKeyDown={handleKeyPress}
                  placeholder="Type your message..."
                  disabled={state.isLoading}
                  rows={1}
                  className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed resize-none overflow-y-auto"
                  style={{ maxHeight: "150px", minHeight: "40px" }}
                />
                <button
                  onClick={handleSendMessage}
                  disabled={
                    !inputValue.trim() ||
                    state.isLoading ||
                    inputValue.trim().length > MAX_MESSAGE_LENGTH
                  }
                  className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-4 py-2 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center gap-1"
                  aria-label="Send message"
                >
                  <Send size={18} />
                </button>
              </div>
              <div className="flex justify-between items-center mt-2">
                <p className="text-xs text-gray-500">
                  Enter to send • Shift+Enter for new line
                </p>
                <p
                  className={`text-xs ${
                    inputValue.length > MAX_MESSAGE_LENGTH * 0.9
                      ? "text-red-600 font-semibold"
                      : "text-gray-500"
                  }`}
                >
                  {inputValue.length}/{MAX_MESSAGE_LENGTH}
                </p>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ChatWidget;
