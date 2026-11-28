import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, Loader2, LogOut, ShieldCheck, X } from 'lucide-react';
import { SpecularButton } from './ui/SpecularButton';

interface GoogleUser {
  sub: string;
  name: string;
  email: string;
  picture?: string;
  email_verified?: boolean;
}

interface GoogleTokenResponse {
  access_token?: string;
  error?: string;
  error_description?: string;
}

interface GoogleCredentialResponse {
  credential?: string;
}

interface GoogleIdentityApi {
  accounts: {
    id: {
      initialize: (config: {
        client_id: string;
        callback: (res: GoogleCredentialResponse) => void;
        auto_select?: boolean;
      }) => void;
      renderButton: (
        parent: HTMLElement,
        options: {
          theme?: 'outline' | 'filled_blue' | 'filled_black';
          size?: 'large' | 'medium' | 'small';
          shape?: 'pill' | 'rectangular' | 'circle' | 'square';
          text?: 'signin_with' | 'signup_with' | 'continue_with' | 'signin';
          width?: number;
        }
      ) => void;
      disableAutoSelect: () => void;
    };
    oauth2: {
      initTokenClient: (config: {
        client_id: string;
        scope: string;
        prompt?: '' | 'none' | 'consent' | 'select_account';
        callback: (res: GoogleTokenResponse) => void;
        error_callback?: (err: { type: string; message?: string }) => void;
      }) => {
        requestAccessToken: (overrideConfig?: { prompt?: string }) => void;
      };
      revoke: (token: string, done?: () => void) => void;
    };
  };
}

declare global {
  interface Window {
    google?: GoogleIdentityApi;
  }
}

const LEGACY_STORAGE_KEY = 'bstack_google_auth_user';
const RAW_GOOGLE_CLIENT_ID = (import.meta.env.VITE_GOOGLE_CLIENT_ID ?? '').trim();
const IS_CLIENT_SECRET_MISCONFIGURED = /^GOCSPX-/i.test(RAW_GOOGLE_CLIENT_ID);
const IS_VALID_CLIENT_ID =
  /^[a-zA-Z0-9._-]+\.apps\.googleusercontent\.com$/.test(RAW_GOOGLE_CLIENT_ID);
const GOOGLE_CLIENT_ID = IS_VALID_CLIENT_ID ? RAW_GOOGLE_CLIENT_ID : '';

function sanitizeAvatarUrl(url?: string): string | undefined {
  if (!url || typeof url !== 'string') return undefined;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' ? parsed.toString() : undefined;
  } catch {
    return undefined;
  }
}

interface GoogleJwtPayload {
  sub?: unknown;
  name?: unknown;
  email?: unknown;
  picture?: unknown;
  email_verified?: unknown;
  aud?: unknown;
  iss?: unknown;
  exp?: unknown;
}

function decodeAndValidateIdToken(token: string, expectedClientId: string): GoogleUser | null {
  try {
    const parts = token.split('.');
    if (parts.length !== 3 || !parts[1]) return null;
    const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    const payload = JSON.parse(jsonPayload) as GoogleJwtPayload;

    const validIssuers = new Set(['https://accounts.google.com', 'accounts.google.com']);
    if (typeof payload.iss !== 'string' || !validIssuers.has(payload.iss)) return null;
    if (payload.aud !== expectedClientId) return null;
    if (typeof payload.exp === 'number' && payload.exp * 1000 <= Date.now()) return null;
    if (typeof payload.sub !== 'string' || typeof payload.email !== 'string') return null;

    return {
      sub: payload.sub,
      name: typeof payload.name === 'string' && payload.name.trim() ? payload.name : payload.email,
      email: payload.email,
      picture: sanitizeAvatarUrl(typeof payload.picture === 'string' ? payload.picture : undefined),
      email_verified: payload.email_verified === true,
    };
  } catch {
    return null;
  }
}

function loadGisScript(): Promise<GoogleIdentityApi> {
  if (window.google?.accounts) {
    return Promise.resolve(window.google);
  }
  return new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      'script[src*="accounts.google.com/gsi/client"]'
    );
    if (existing) {
      const check = window.setInterval(() => {
        if (window.google?.accounts) {
          window.clearInterval(check);
          resolve(window.google);
        }
      }, 50);
      window.setTimeout(() => {
        window.clearInterval(check);
        if (window.google?.accounts) resolve(window.google);
        else reject(new Error('Google Identity Services failed to load.'));
      }, 6000);
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.onload = () => {
      if (window.google?.accounts) resolve(window.google);
      else reject(new Error('Google Identity Services unavailable after load.'));
    };
    script.onerror = () => reject(new Error('Failed to load Google Sign-In script.'));
    document.head.appendChild(script);
  });
}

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
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [user, setUser] = useState<GoogleUser | null>(null);

  const accessTokenRef = useRef<string | null>(null);
  const googleBtnHostRef = useRef<HTMLDivElement | null>(null);

  // Clear any legacy token data previously persisted in localStorage
  useEffect(() => {
    try {
      window.localStorage.removeItem(LEGACY_STORAGE_KEY);
    } catch {
      // ignore storage access errors
    }
  }, []);

  const updateSession = useCallback((nextUser: GoogleUser | null, token?: string | null) => {
    accessTokenRef.current = token ?? null;
    setUser(nextUser);
  }, []);

  // Close modal on Escape
  useEffect(() => {
    if (!modalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalOpen]);

  // Initialize official Google Sign-In button inside modal when valid client ID is present
  useEffect(() => {
    if (!modalOpen || user || !GOOGLE_CLIENT_ID) return;
    let cancelled = false;

    loadGisScript()
      .then((google) => {
        if (cancelled) return;
        google.accounts.id.initialize({
          client_id: GOOGLE_CLIENT_ID,
          callback: (res) => {
            if (!res.credential) return;
            const profile = decodeAndValidateIdToken(res.credential, GOOGLE_CLIENT_ID);
            if (profile) {
              updateSession(profile, null);
              setError(null);
              setModalOpen(false);
            } else {
              setError('Unable to verify Google sign-in token.');
            }
          },
        });
        if (googleBtnHostRef.current) {
          googleBtnHostRef.current.replaceChildren();
          google.accounts.id.renderButton(googleBtnHostRef.current, {
            theme: 'filled_black',
            size: 'large',
            shape: 'pill',
            text: 'continue_with',
            width: 320,
          });
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Google Sign-In unavailable.');
        }
      });

    return () => {
      cancelled = true;
    };
  }, [modalOpen, user, updateSession]);

  // Trigger real Google OAuth 2.0 popup directly via SpecularButton
  const handleGoogleOAuthPopup = async () => {
    setError(null);
    if (IS_CLIENT_SECRET_MISCONFIGURED) {
      setError(
        'A Google Client Secret (GOCSPX-...) was provided instead of a Client ID. Please replace VITE_GOOGLE_CLIENT_ID with your OAuth 2.0 Client ID ending in .apps.googleusercontent.com and rotate that secret in Google Cloud Console.'
      );
      return;
    }
    if (!GOOGLE_CLIENT_ID) {
      setError(
        'VITE_GOOGLE_CLIENT_ID is not configured with a valid Google OAuth Client ID (*.apps.googleusercontent.com). Set it in your environment variables to enable Google sign-in.'
      );
      return;
    }

    setLoading(true);
    try {
      const google = await loadGisScript();
      const tokenClient = google.accounts.oauth2.initTokenClient({
        client_id: GOOGLE_CLIENT_ID,
        scope: 'openid email profile',
        prompt: 'select_account',
        callback: async (tokenRes) => {
          if (tokenRes.error || !tokenRes.access_token) {
            setLoading(false);
            setError(tokenRes.error_description || tokenRes.error || 'Google sign-in was cancelled.');
            return;
          }

          try {
            const resp = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
              headers: {
                Authorization: `Bearer ${tokenRes.access_token}`,
              },
            });
            if (!resp.ok) throw new Error('Failed to fetch Google user profile.');
            const rawProfile = (await resp.json()) as Partial<GoogleUser>;
            if (typeof rawProfile.sub !== 'string' || typeof rawProfile.email !== 'string') {
              throw new Error('Incomplete Google user profile returned.');
            }
            updateSession(
              {
                sub: rawProfile.sub,
                name:
                  typeof rawProfile.name === 'string' && rawProfile.name.trim()
                    ? rawProfile.name
                    : rawProfile.email,
                email: rawProfile.email,
                picture: sanitizeAvatarUrl(rawProfile.picture),
                email_verified: rawProfile.email_verified === true,
              },
              tokenRes.access_token
            );
            setError(null);
            setModalOpen(false);
          } catch (fetchErr) {
            setError(
              fetchErr instanceof Error ? fetchErr.message : 'Failed to verify Google account.'
            );
          } finally {
            setLoading(false);
          }
        },
        error_callback: (err) => {
          setLoading(false);
          if (err.type !== 'popup_closed') {
            setError(err.message || 'Google authentication popup failed.');
          }
        },
      });

      tokenClient.requestAccessToken({ prompt: 'select_account' });
    } catch (err) {
      setLoading(false);
      setError(err instanceof Error ? err.message : 'Failed to initialize Google OAuth.');
    }
  };

  const handleSignOut = () => {
    const token = accessTokenRef.current;
    if (token && window.google?.accounts?.oauth2) {
      window.google.accounts.oauth2.revoke(token);
    }
    window.google?.accounts?.id?.disableAutoSelect();
    updateSession(null, null);
    setError(null);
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
            className="!px-2.5 sm:!px-3.5 !py-1.5 text-xs sm:text-[13px] font-medium"
          >
            {user.picture ? (
              <img
                src={user.picture}
                alt=""
                referrerPolicy="no-referrer"
                className="w-5 h-5 rounded-full object-cover border border-white/25 shrink-0"
              />
            ) : (
              <GoogleLogo className="w-3.5 h-3.5 shrink-0" />
            )}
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
            onClick={() => {
              setError(null);
              setModalOpen(true);
            }}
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

              <div className="flex items-center gap-3 mb-5">
                {/* Bosscoder logo or user avatar */}
                <div className="w-11 h-11 rounded-xl overflow-hidden shrink-0 flex items-center justify-center bg-white shadow-md">
                  {user?.picture ? (
                    <img
                      src={user.picture}
                      alt={user.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <img
                      src="/bosscoder-logo.png"
                      alt="Bosscoder School of Technology"
                      className="w-full h-full object-contain p-0.5"
                    />
                  )}
                </div>
                <div>
                  <h3 className="font-bstack-display font-bold text-lg text-white leading-tight">
                    {user ? 'Google Account' : 'Sign in with Google'}
                  </h3>
                  <p className="text-xs text-[#9A9CA6]">
                    Bosscoder School of Technology
                  </p>
                </div>
              </div>

              {user ? (
                <div className="space-y-4">
                  <div className="rounded-xl border border-white/[0.1] bg-white/[0.04] p-4 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-white truncate">{user.name}</div>
                      <div className="text-xs text-[#9A9CA6] mt-0.5 truncate">{user.email}</div>
                    </div>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#19DC84]/15 text-[#19DC84] text-[11px] font-semibold shrink-0">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Verified</span>
                    </span>
                  </div>

                  <div className="flex items-center justify-end gap-3 pt-1">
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
                <div className="space-y-4">
                  <p className="text-sm text-[#A1A6B3] leading-relaxed">
                    Authenticate securely using your Google account via Google Identity Services.
                  </p>

                  {error && (
                    <div
                      role="alert"
                      className="rounded-xl border border-amber-400/30 bg-amber-400/10 px-3.5 py-2.5 text-xs text-amber-200 leading-relaxed"
                    >
                      {error}
                    </div>
                  )}

                  {!GOOGLE_CLIENT_ID && (
                    <div className="rounded-xl border border-white/[0.1] bg-white/[0.03] px-3.5 py-3 text-xs text-[#9A9CA6] flex items-start gap-2.5">
                      <ShieldCheck className="w-4 h-4 text-[#67E8F9] shrink-0 mt-0.5" />
                      <span>
                        {IS_CLIENT_SECRET_MISCONFIGURED ? (
                          <>
                            <code className="text-white">VITE_GOOGLE_CLIENT_ID</code> appears to contain a Client Secret (<code className="text-amber-300">GOCSPX-...</code>). Replace it with your public OAuth Client ID ending in <code className="text-white">.apps.googleusercontent.com</code>.
                          </>
                        ) : (
                          <>
                            Set <code className="text-white">VITE_GOOGLE_CLIENT_ID</code> in environment variables to your Google OAuth Web Client ID (<code className="text-white">*.apps.googleusercontent.com</code>) to activate Google Sign-In.
                          </>
                        )}
                      </span>
                    </div>
                  )}

                  {/* Official SpecularButton triggering Google OAuth Popup */}
                  <SpecularButton
                    size="md"
                    radius={999}
                    tint="#ffffff"
                    tintOpacity={0.08}
                    lineColor="#ffffff"
                    baseColor="#525252"
                    disabled={loading}
                    onClick={handleGoogleOAuthPopup}
                    className="w-full font-semibold text-sm"
                  >
                    {loading ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <GoogleLogo className="w-4 h-4" />
                    )}
                    <span>{loading ? 'Connecting to Google…' : 'Continue with Google'}</span>
                  </SpecularButton>

                  {/* Native Google Sign-In Fallback Widget when Client ID is configured */}
                  {GOOGLE_CLIENT_ID && (
                    <div className="pt-2 flex flex-col items-center gap-2">
                      <span className="text-[11px] uppercase tracking-wider text-white/40">
                        or use Google One-Click
                      </span>
                      <div ref={googleBtnHostRef} className="min-h-[40px] flex justify-center" />
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
