import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig, loadEnv } from 'vite';

function resolvePublicGoogleClientId(env: Record<string, string | undefined>): string {
  const candidates = [env.VITE_GOOGLE_CLIENT_ID, env.GOOGLE_CLIENT_ID];
  for (const raw of candidates) {
    if (!raw) continue;
    const cleaned = raw.trim().replace(/^["']|["']$/g, '').trim();
    if (!cleaned || /^GOCSPX-/i.test(cleaned)) continue;
    if (cleaned.endsWith('.apps.googleusercontent.com')) {
      return cleaned;
    }
  }
  const fallbackRaw = (env.VITE_GOOGLE_CLIENT_ID ?? '').trim().replace(/^["']|["']$/g, '').trim();
  // Never expose a GOCSPX client secret to the browser bundle
  return /^GOCSPX-/i.test(fallbackRaw) ? 'GOCSPX-REDACTED' : fallbackRaw;
}

export default defineConfig(({ mode }) => {
  const rootDir = path.resolve(__dirname, '..');
  const mergedEnv: Record<string, string | undefined> = {
    ...loadEnv(mode, rootDir, ''),
    ...loadEnv(mode, __dirname, ''),
    ...process.env,
  };
  const publicGoogleClientId = resolvePublicGoogleClientId(mergedEnv);

  return {
    envDir: rootDir,
    define: {
      'import.meta.env.VITE_GOOGLE_CLIENT_ID': JSON.stringify(publicGoogleClientId),
    },
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      outDir: path.resolve(__dirname, 'dist'),
      emptyOutDir: true,
    },
    server: {
      host: '0.0.0.0',
      port: 3000,
      allowedHosts: true as const,
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
