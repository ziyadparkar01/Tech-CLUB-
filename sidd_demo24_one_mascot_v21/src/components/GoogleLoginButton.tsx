import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { LogOut, X } from 'lucide-react';
import { SpecularButton } from './ui/SpecularButton';

interface MemberUser {
  name: string;
  email: string;
}

const STORAGE_KEY = 'bstack_google_member';

function GoogleLogo({ className = 'w-4 h-4 shrink-0' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  );
}

export default function GoogleLoginButton() {
  const [modalOpen, setModalOpen] = useState(false);
  const [user, setUser] = useState<MemberUser | null>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as MemberUser) : null;
    } catch {
      return null;
    }
  });
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  useEffect(() => {
    if (!modalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalOpen]);

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanEmail = email.trim();
    if (!cleanEmail) return;
    const cleanName = name.trim() || cleanEmail.split('@')[0];
    const nextUser = { name: cleanName, email: cleanEmail };
    setUser(nextUser);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextUser));
    } catch {
      // ignore storage errors
    }
    setModalOpen(false);
  };

  const handleSignOut = () => {
    setUser(null);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
  };

  return (
    <>
      <div
        className="fixed top-2 right-2.5 sm:top-2.5 sm:right-5 z-50 flex items-center"
        style={{ paddingTop: 'env(safe-area-inset-top, 0px)' }}
      >
        {user ? (
          <SpecularButton
            size="sm"
            radius={999}
            tint="#ffffff"
            tintOpacity={0.07}
            blur={12}
            textColor="#f5f5f5"
            lineColor="#67E8F9"
            baseColor="#525252"
            onClick={() => setModalOpen(true)}
            aria-label={`Signed in as ${user.name}`}
            className="!px-3 sm:!px-4 !py-2 text-xs sm:text-[13px] font-medium"
          >
            <GoogleLogo className="w-3.5 h-3.5 shrink-0" />
            <span className="max-w-[84px] sm:max-w-[130px] truncate">{user.name}</span>
          </SpecularButton>
        ) : (
          <SpecularButton
            size="sm"
            radius={999}
            tint="#ffffff"
            tintOpacity={0.07}
            blur={12}
            textColor="#f5f5f5"
            lineColor="#ffffff"
            baseColor="#525252"
            intensity={1}
            idleIntensity={0.4}
            shineSize={10}
            shineFade={34}
            thickness={1.2}
            glow={1}
            followMouse
            proximity={250}
            onClick={() => setModalOpen(true)}
            aria-label="Login with Google"
            className="!px-3 sm:!px-4 !py-2 text-xs sm:text-[13px] font-medium"
          >
            <GoogleLogo className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
            <span className="sm:hidden">Login</span>
            <span className="hidden sm:inline">Login with Google</span>
          </SpecularButton>
        )}
      </div>

      <AnimatePresence>
        {modalOpen && (
          <motion.div
            key="google-login-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setModalOpen(false)}
            className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          >
            <motion.div
              key="google-login-card"
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 360, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-2xl border border-white/[0.14] bg-[#0B0D14]/95 p-6 sm:p-7 text-white shadow-[0_28px_70px_rgba(0,0,0,0.95)]"
            >
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close login modal"
                className="absolute top-4 right-4 p-2 rounded-full bg-white/[0.08] hover:bg-white/[0.16] text-white/80 cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm">
                  <GoogleLogo className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bstack-display font-bold text-lg text-white leading-tight">
                    {user ? 'Member Profile' : 'Sign in with Google'}
                  </h3>
                  <p className="text-xs text-[#9A9CA6]">
                    B/Stack · Bosscoder School of Technology
                  </p>
                </div>
              </div>

              {user ? (
                <div className="space-y-4 pt-2">
                  <div className="rounded-xl border border-white/[0.1] bg-white/[0.04] p-4">
                    <div className="text-sm font-semibold text-white">{user.name}</div>
                    <div className="text-xs text-[#9A9CA6] mt-0.5">{user.email}</div>
                  </div>

                  <div className="flex items-center justify-end gap-3 pt-2">
                    <SpecularButton
                      size="sm"
                      radius={999}
                      tint="#ffffff"
                      tintOpacity={0.05}
                      lineColor="#EF4444"
                      onClick={handleSignOut}
                      className="text-xs font-semibold"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Sign out</span>
                    </SpecularButton>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSignIn} className="space-y-3.5 pt-1">
                  <div>
                    <label htmlFor="google-name" className="block text-xs font-medium text-[#A7A3C7] mb-1.5">
                      Full Name
                    </label>
                    <input
                      id="google-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Aarav Sharma"
                      className="w-full rounded-xl border border-white/[0.14] bg-black/60 px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#4285F4]"
                    />
                  </div>
                  <div>
                    <label htmlFor="google-email" className="block text-xs font-medium text-[#A7A3C7] mb-1.5">
                      Google Email
                    </label>
                    <input
                      id="google-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@gmail.com"
                      className="w-full rounded-xl border border-white/[0.14] bg-black/60 px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#4285F4]"
                    />
                  </div>
                  <div className="pt-2 flex justify-end">
                    <SpecularButton
                      type="submit"
                      size="md"
                      radius={999}
                      tint="#ffffff"
                      tintOpacity={0.08}
                      lineColor="#ffffff"
                      baseColor="#525252"
                      className="w-full font-semibold text-sm"
                    >
                      <GoogleLogo className="w-4 h-4" />
                      <span>Continue with Google</span>
                    </SpecularButton>
                  </div>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
