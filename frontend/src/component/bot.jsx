import { useState, useEffect, useRef } from 'react';
import { FaUserCircle } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import api from '../service/api.js';

function Bot() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [openMenu, setOpenMenu] = useState(false);

  const messagesEndRef = useRef(null);
  const navigate = useNavigate();

  const isAuthenticated = Boolean(localStorage.getItem('token'));

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  useEffect(() => {
    const close = () => setOpenMenu(false);
    window.addEventListener('click', close);
    return () => window.removeEventListener('click', close);
  }, []);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    const text = input.trim();
    setInput('');
    setLoading(true);

    setMessages((prev) => [...prev, { text, sender: 'user' }]);

    try {
      const { data } = await api.post('/api/chat/message', { text });

      setMessages((prev) => [
        ...prev,
        { text: data.botMessage, sender: 'bot' },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { text: err || 'Bot error', sender: 'bot' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#0d0d0d] text-white">
      {/* HEADER */}
      <header className="fixed w-full top-0 border-b border-gray-800 bg-[#0d0d0d] z-10">
        <div className="flex justify-between items-center px-6 py-4 relative">
          <h1 className="font-bold">SagarBot</h1>

          <div className="relative">
            <FaUserCircle
              size={30}
              className="cursor-pointer"
              onClick={(e) => {
                e.stopPropagation();
                setOpenMenu((p) => !p);
              }}
            />

            {openMenu && (
              <div className="absolute right-0 mt-2 bg-gray-900 border border-gray-700 rounded w-36">
                {!isAuthenticated ? (
                  <>
                    <button
                      onClick={() => navigate('/login')}
                      className="block w-full px-4 py-2 hover:bg-gray-800 text-left"
                    >
                      Sign In
                    </button>
                    <button
                      onClick={() => navigate('/register')}
                      className="block w-full px-4 py-2 hover:bg-gray-800 text-left"
                    >
                      Sign Up
                    </button>
                  </>
                ) : (
                  <button
                    onClick={logout}
                    className="block w-full px-4 py-2 text-red-400 hover:bg-gray-800 text-left"
                  >
                    Logout
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </header>

      {/* CHAT */}
      <main className="flex-1 pt-20 pb-24 overflow-y-auto">
        <div className="max-w-4xl mx-auto px-4 flex flex-col gap-3">
          {messages.length === 0 && (
            <p className="text-center text-gray-400">
              Hi, I'm <span className="text-green-500">SagarBot</span>
            </p>
          )}

          {messages.map((m, i) => (
            <div
              key={i}
              className={`px-4 py-2 rounded-xl max-w-[70%] ${
                m.sender === 'user'
                  ? 'bg-blue-600 self-end'
                  : 'bg-gray-800 self-start'
              }`}
            >
              {m.text}
            </div>
          ))}

          {loading && (
            <div className="bg-gray-700 px-4 py-2 rounded-xl self-start">
              Bot typing...
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </main>

      {/* INPUT */}
      <footer className="fixed bottom-0 w-full border-t border-gray-800 bg-[#0d0d0d]">
        <div className="max-w-4xl mx-auto px-4 py-3">
          <div className="flex bg-gray-900 rounded-full px-4 py-2">
            <input
              className="flex-1 bg-transparent outline-none"
              placeholder={
                isAuthenticated ? 'Ask something...' : 'Login to chat'
              }
              value={input}
              disabled={!isAuthenticated}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
            />
            <button
              onClick={sendMessage}
              disabled={!isAuthenticated}
              className="bg-green-600 px-4 py-1 rounded-full disabled:opacity-50"
            >
              Send
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Bot;
