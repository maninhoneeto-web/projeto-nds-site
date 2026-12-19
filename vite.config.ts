import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig, loadEnv, Plugin} from 'vite';

function df360CanonicalHtmlPlugin(): Plugin {
  return {
    name: 'nds-df360-canonical-html',
    apply: 'build',
    closeBundle() {
      const distDir = path.resolve(__dirname, 'dist');
      const indexHtmlPath = path.join(distDir, 'index.html');
      if (!fs.existsSync(indexHtmlPath)) return;

      const df360Title = 'Adequação Técnica DF 360 em Brasília e DF | NDS CFTV Digital';
      const df360Desc =
        'Adequação técnica de câmeras e CFTV IP para integração ao programa DF 360 da SSP-DF em Brasília, Taguatinga e Águas Claras. Configuração RTSP/RTMP, 720p, 15 FPS e retenção de 7 dias.';
      const df360Url = 'https://www.ndscftvdigital.com.br/df-360-brasilia';

      let html = fs.readFileSync(indexHtmlPath, 'utf-8');
      html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${df360Title}</title>`);
      html = html.replace(
        /<meta name="description" content="[^"]*"\s*\/?>/,
        `<meta name="description" content="${df360Desc}" />`
      );
      html = html.replace(
        /<link rel="canonical" href="[^"]*"\s*\/?>/,
        `<link rel="canonical" href="${df360Url}" />`
      );
      html = html.replace(
        /<meta property="og:url" content="[^"]*"\s*\/?>/,
        `<meta property="og:url" content="${df360Url}" />`
      );
      html = html.replace(
        /<meta property="og:title" content="[^"]*"\s*\/?>/,
        `<meta property="og:title" content="${df360Title}" />`
      );
      html = html.replace(
        /<meta property="og:description" content="[^"]*"\s*\/?>/,
        `<meta property="og:description" content="${df360Desc}" />`
      );
      html = html.replace(
        /<meta name="twitter:title" content="[^"]*"\s*\/?>/,
        `<meta name="twitter:title" content="${df360Title}" />`
      );
      html = html.replace(
        /<meta name="twitter:description" content="[^"]*"\s*\/?>/,
        `<meta name="twitter:description" content="${df360Desc}" />`
      );

      const targetDir = path.join(distDir, 'df-360-brasilia');
      fs.mkdirSync(targetDir, {recursive: true});
      fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf-8');
    },
  };
}

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, '.', '');
  return {
    plugins: [react(), tailwindcss(), df360CanonicalHtmlPlugin()],
    define: {
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY),
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâ€”file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
    },
  };
});
