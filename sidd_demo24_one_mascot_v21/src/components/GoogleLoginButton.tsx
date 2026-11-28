import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, Loader2, LogOut, X } from 'lucide-react';
import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth';
import { doc, getDoc, serverTimestamp, setDoc, updateDoc } from 'firebase/firestore';
import { auth, db, googleProvider, handleFirestoreError, OperationType } from '../firebase';
import { SpecularButton } from './ui/SpecularButton';

interface AuthProfile {
  uid: string;
  name: string;
  email: string;
  picture?: string;
  emailVerified: boolean;
}

const LEGACY_STORAGE_KEY = 'bstack_google_auth_user';
const UID_PATTERN = /^[a-zA-Z0-9_-]{1,128}$/;

function sanitizeAvatarUrl(url?: string | null): string | undefined {
  if (!url || typeof url !== 'string') return undefined;
  const trimmed = url.trim();
  if (trimmed.length < 8 || trimmed.length > 2048) return undefined;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' ? parsed.toString() : undefined;
  } catch {
    return undefined;
  }
}

function toAuthProfile(firebaseUser: User): AuthProfile {
  const email = (firebaseUser.email ?? '').trim().slice(0, 254);
  const rawName = (firebaseUser.displayName ?? '').trim() || email || 'B/Stack Member';
  return {
    uid: firebaseUser.uid,
    name: rawName.slice(0, 120),
    email,
    picture: sanitizeAvatarUrl(firebaseUser.photoURL),
    emailVerified: firebaseUser.emailVerified,
  };
}

async function syncUserProfileToFirestore(firebaseUser: User): Promise<void> {
  if (!firebaseUser.emailVerified || !firebaseUser.email) return;
  if (!UID_PATTERN.test(firebaseUser.uid)) return;

  const profilePath = `users/${firebaseUser.uid}`;
  const userRef = doc(db, 'users', firebaseUser.uid);
  const displayName = ((firebaseUser.displayName ?? '').trim() || firebaseUser.email).slice(0, 120);
  const email = firebaseUser.email.trim().slice(0, 254);
  const photoURL = sanitizeAvatarUrl(firebaseUser.photoURL);

  let existingSnap;
  try {
    existingSnap = await getDoc(userRef);
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, profilePath);
  }

  if (!existingSnap.exists()) {
    const createPayload: Record<string, unknown> = {
      uid: firebaseUser.uid,
      displayName,
      email,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    if (photoURL) {
      createPayload.photoURL = photoURL;
    }
    try {
      await setDoc(userRef, createPayload);
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, profilePath);
    }
  } else {
    const updatePayload: Record<string, unknown> = {
      displayName,
      email,
      updatedAt: serverTimestamp(),
    };
    if (photoURL) {
      updatePayload.photoURL = photoURL;
    }
    try {
      await updateDoc(userRef, updatePayload);
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, profilePath);
    }
  }
}

function formatAuthError(err: unknown): string {
  const code =
    typeof err === 'object' && err !== null && 'code' in err
      ? String((err as { code?: unknown }).code)
      : '';

  switch (code) {
    case 'auth/popup-closed-by-user':
    case 'auth/cancelled-popup-request':
      return 'Google sign-in popup was closed before completing.';
    case 'auth/popup-blocked':
      return 'Your browser blocked the sign-in popup. Please allow popups for this site and try again.';
    case 'auth/unauthorized-domain':
      return 'This domain is not authorized in Firebase Authentication settings yet.';
    case 'auth/network-request-failed':
      return 'Network error while connecting to Google. Please check your connection and try again.';
    default:
      return err instanceof Error ? err.message : 'Google sign-in failed. Please try again.';
  }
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
  const [authReady, setAuthReady] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [user, setUser] = useState<AuthProfile | null>(null);

  // Clear any legacy token data previously persisted in localStorage
  useEffect(() => {
    try {
      window.localStorage.removeItem(LEGACY_STORAGE_KEY);
    } catch {
      // ignore storage access errors
    }
  }, []);

  // Subscribe to Firebase Authentication state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        setUser(toAuthProfile(firebaseUser));
      } else {
        setUser(null);
      }
      setAuthReady(true);
    });
    return () => unsubscribe();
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

  const handleGoogleSignIn = async () => {
    setError(null);
    setLoading(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      setUser(toAuthProfile(result.user));
      setModalOpen(false);

      // Sync verified user profile to Firestore in the background
      syncUserProfileToFirestore(result.user).catch((syncErr) => {
        console.error('Profile sync failed:', syncErr);
      });
    } catch (err) {
      setError(formatAuthError(err));
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    setError(null);
    setLoading(true);
    try {
      await signOut(auth);
      setUser(null);
      setModalOpen(false);
    } catch (err) {
      setError(formatAuthError(err));
    } finally {
      setLoading(false);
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
            disabled={!authReady}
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
                    {user.emailVerified && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#19DC84]/15 text-[#19DC84] text-[11px] font-semibold shrink-0">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Verified</span>
                      </span>
                    )}
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="rounded-xl border border-amber-400/30 bg-amber-400/10 px-3.5 py-2.5 text-xs text-amber-200 leading-relaxed"
                    >
                      {error}
                    </div>
                  )}

                  <div className="flex items-center justify-end gap-3 pt-1">
                    <SpecularButton
                      size="sm"
                      radius={999}
                      tint="#ffffff"
                      tintOpacity={0.05}
                      lineColor="#EF4444"
                      disabled={loading}
                      onClick={handleSignOut}
                      className="text-xs font-semibold"
                    >
                      {loading ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <LogOut className="w-3.5 h-3.5" />
                      )}
                      <span>Sign out</span>
                    </SpecularButton>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <p className="text-sm text-[#A1A6B3] leading-relaxed">
                    Sign in with your Google account to access your B/Stack member profile.
                  </p>

                  {error && (
                    <div
                      role="alert"
                      className="rounded-xl border border-amber-400/30 bg-amber-400/10 px-3.5 py-2.5 text-xs text-amber-200 leading-relaxed"
                    >
                      {error}
                    </div>
                  )}

                  <SpecularButton
                    size="md"
                    radius={999}
                    tint="#ffffff"
                    tintOpacity={0.08}
                    lineColor="#ffffff"
                    baseColor="#525252"
                    disabled={loading}
                    onClick={handleGoogleSignIn}
                    className="w-full font-semibold text-sm"
                  >
                    {loading ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <GoogleLogo className="w-4 h-4" />
                    )}
                    <span>{loading ? 'Connecting to Google…' : 'Continue with Google'}</span>
                  </SpecularButton>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
