import { useState, useEffect } from 'react';
import { Mail, User, Clock, MapPin, Monitor, Globe, LogOut, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const API_BASE = 'https://vhs.erpvidyasetu.com';
//  const API_BASE = 'http://0.0.0.0:5000'

interface IpMeta {
  ip?: string;
  isp?: string;
  city?: string;
  region?: string;
  country?: string;
  latitude?: number;
  longitude?: number;
}

interface Message {
  id: string;
  name: string;
  email: string;
  subject: string | null;
  message: string;
  device_id: string;
  type: string;
  user_agent: string;
  network_type: string;
  platform: string;
  language: string;
  screen: string;
  ip_meta: IpMeta;
  created_at: string;
}

const Admin = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Check session on mount
  useEffect(() => {
    const storedUser = sessionStorage.getItem('admin_username');
    const storedPass = sessionStorage.getItem('admin_password');
    if (storedUser && storedPass) {
      setIsAuthenticated(true);
      fetchMessages(storedUser, storedPass);
    }
  }, []);

  const fetchMessages = async (user: string, pass: string) => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`${API_BASE}/api/portfolio/messages`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username: user, password: pass }),
      });
      if (!res.ok) {
        if (res.status === 401) {
          setError('Invalid credentials');
          handleLogout();
          return;
        }
        throw new Error('Failed to fetch messages');
      }
      const data = await res.json();
      setMessages(Array.isArray(data.data) ? data.data : data.data || []);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to load messages');
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      setError('Please enter username and password');
      return;
    }
    sessionStorage.setItem('admin_username', username);
    sessionStorage.setItem('admin_password', password);
    setIsAuthenticated(true);
    fetchMessages(username, password);
  };

  const handleLogout = () => {
    sessionStorage.removeItem('admin_username');
    sessionStorage.removeItem('admin_password');
    setIsAuthenticated(false);
    setMessages([]);
    setUsername('');
    setPassword('');
  };

  // ─── Login Screen ──────────────────────────────────────────────────────────
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-dark flex items-center justify-center px-4">
        <div className="w-full max-w-md">
          <div className="bg-dark-card border border-white/10 rounded-3xl p-8 shadow-2xl">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-coral/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Lock className="w-8 h-8 text-coral" />
              </div>
              <h1 className="font-heading text-2xl font-semibold text-white">Admin Access</h1>
              <p className="text-gray-500 text-sm mt-2">Enter credentials to view messages</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-5">
              <div>
                <label htmlFor="admin-user" className="block text-sm text-gray-400 mb-2">
                  Username
                </label>
                <Input
                  id="admin-user"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="admin"
                  className="bg-dark border-white/10 text-white placeholder:text-gray-600 focus:border-coral focus:ring-coral/20 rounded-xl h-12"
                />
              </div>
              <div>
                <label htmlFor="admin-pass" className="block text-sm text-gray-400 mb-2">
                  Password
                </label>
                <Input
                  id="admin-pass"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="bg-dark border-white/10 text-white placeholder:text-gray-600 focus:border-coral focus:ring-coral/20 rounded-xl h-12"
                />
              </div>

              {error && (
                <p className="text-red-400 text-sm text-center">{error}</p>
              )}

              <Button
                type="submit"
                className="w-full btn-gradient text-white font-medium py-6 rounded-xl hover:brightness-110 transition-all duration-300"
              >
                Login
              </Button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  // ─── Messages Dashboard ────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-dark">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-dark/90 backdrop-blur-lg border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <h1 className="font-heading text-xl font-semibold text-white">
            Messages <span className="text-coral">({messages.length})</span>
          </h1>
          <div className="flex items-center gap-4">
            <Button
              onClick={() => fetchMessages(
                sessionStorage.getItem('admin_username') || '',
                sessionStorage.getItem('admin_password') || ''
              )}
              variant="outline"
              className="border-white/20 text-white hover:bg-white/10 rounded-lg"
              disabled={loading}
            >
              {loading ? 'Loading...' : 'Refresh'}
            </Button>
            <Button
              onClick={handleLogout}
              variant="outline"
              className="border-red-500/30 text-red-400 hover:bg-red-500/10 rounded-lg"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 mb-6 text-red-400 text-center">
            {error}
          </div>
        )}

        {loading && messages.length === 0 && (
          <div className="text-center py-20">
            <div className="animate-spin w-8 h-8 border-2 border-coral border-t-transparent rounded-full mx-auto mb-4" />
            <p className="text-gray-500">Loading messages...</p>
          </div>
        )}

        {!loading && messages.length === 0 && !error && (
          <div className="text-center py-20">
            <Mail className="w-12 h-12 text-gray-600 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">No messages yet</p>
          </div>
        )}

        {/* Messages Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {messages.map((msg, index) => (
            <div
              key={msg.id || index}
              className="bg-dark-card border border-white/5 rounded-2xl p-6 hover:border-coral/20 transition-all duration-300"
            >
              {/* Type Badge */}
              {msg.type && (
                <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium mb-3 ${
                  msg.type === 'ghost'
                    ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20'
                    : 'bg-green-500/10 text-green-400 border border-green-500/20'
                }`}>
                  {msg.type === 'ghost' ? '👻 Ghost' : '✉️ Submitted'}
                </span>
              )}

              {/* Name & Email */}
              <div className="flex items-start gap-3 mb-3">
                <User className="w-4 h-4 text-coral mt-1 shrink-0" />
                <div className="min-w-0">
                  <p className="text-white font-medium truncate">{msg.name}</p>
                  <p className="text-gray-500 text-sm truncate">{msg.email}</p>
                </div>
              </div>

              {/* Subject */}
              {msg.subject && (
                <p className="text-gray-300 text-sm font-medium mb-2 truncate">
                  📌 {msg.subject}
                </p>
              )}

              {/* Message */}
              <p className="text-gray-400 text-sm leading-relaxed mb-4 line-clamp-3">
                {msg.message}
              </p>

              {/* Meta Info */}
              <div className="border-t border-white/5 pt-3 space-y-2">
                {/* Timestamp */}
                {msg.created_at && (
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <Clock className="w-3 h-3 shrink-0" />
                    <span>{new Date(msg.created_at).toLocaleString()}</span>
                  </div>
                )}

                {/* Location */}
                {msg.ip_meta && (msg.ip_meta.city || msg.ip_meta.country) && (
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <MapPin className="w-3 h-3 shrink-0" />
                    <span>{[msg.ip_meta.city, msg.ip_meta.region, msg.ip_meta.country].filter(Boolean).join(', ')}</span>
                  </div>
                )}

                {/* IP & ISP */}
                {msg.ip_meta?.ip && (
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <Globe className="w-3 h-3 shrink-0" />
                    <span className="truncate">{msg.ip_meta.ip}{msg.ip_meta.isp ? ` • ${msg.ip_meta.isp}` : ''}</span>
                  </div>
                )}

                {/* Device */}
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <Monitor className="w-3 h-3 shrink-0" />
                  <span className="truncate">{msg.platform} • {msg.screen} • {msg.network_type}</span>
                </div>

                {/* Device ID */}
                {msg.device_id && (
                  <div className="flex items-center gap-2 text-xs text-gray-600">
                    <span className="text-[10px] font-mono truncate opacity-50">{msg.device_id}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Admin;
