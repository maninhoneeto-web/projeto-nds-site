import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig, loadEnv, Plugin} from 'vite';

interface StaticRouteMeta {
  route: string;
  title: string;
  description: string;
}

const CANONICAL_ORIGIN = 'https://www.ndscftvdigital.com.br';

const STATIC_ROUTE_METAS: StaticRouteMeta[] = [
  {
    route: 'df-360-brasilia',
    title: 'Adequação Técnica DF 360 em Brasília e DF | NDS CFTV Digital',
    description:
      'Adequação técnica de câmeras e CFTV IP para integração ao programa DF 360 da SSP-DF em Brasília, Taguatinga e Águas Claras. Configuração RTSP/RTMP, 720p, 15 FPS e retenção de 7 dias.',
  },
  {
    route: 'linha-mibo',
    title: 'Linha Mibo Intelbras em Brasília | Câmeras Wi-Fi iM3, iM4, iM5, iM7',
    description:
      'Câmeras Wi-Fi Intelbras Linha Mibo no DF. Instalação e configuração rápida de iM3, iM4 360°, iM5 externa e iM7 Full Color. Atendemos Asa Sul, Asa Norte, Guará, Taguatinga e todo DF.',
  },
  {
    route: 'seguranca-eletronica',
    title: 'Segurança Eletrônica & CFTV Inteligente em Brasília | NDS CFTV Digital',
    description:
      'Instalação de câmeras CFTV IP Intelbras, DVR, NVR 4K, alarmes e controle de acesso no DF. Atendemos Asa Sul, Asa Norte, Guará, Taguatinga, Lago Sul e região.',
  },
  {
    route: 'redes-computadores',
    title: 'Redes de Computadores & Cabeamento Estruturado em Brasília | NDS CFTV',
    description:
      'Infraestrutura de rede corporativa, organização de racks, switches PoE Intelbras e cabeamento Cat6 no DF. Atendemos Asa Sul, Asa Norte, Guará, Taguatinga e região.',
  },
  {
    route: 'instalacoes-eletricas',
    title: 'Instalações Elétricas Residenciais e Comerciais em Brasília | NDS CFTV',
    description:
      'Montagem de quadros de distribuição, proteção DPS contra raios, tomadas, circuitos e iluminação no DF. Atendemos Asa Sul, Asa Norte, Guará, Taguatinga e região.',
  },
  {
    route: 'cerca-eletrica',
    title: 'Cerca Elétrica & Proteção Perimetral em Brasília | NDS CFTV Digital',
    description:
      'Instalação e manutenção de cerca elétrica Intelbras com choque pulsativo e sirene no DF. Atendemos Asa Sul, Asa Norte, Guará, Taguatinga, Lago Sul e região.',
  },
  {
    route: 'video-porteiro-automacao',
    title: 'Vídeo Porteiro & Fechaduras Digitais em Brasília | NDS CFTV Digital',
    description:
      'Instalação de vídeo porteiro Intelbras Allo, fechadura eletrônica por biometria e motores de portão no DF. Atendemos Asa Sul, Asa Norte, Guará, Taguatinga e região.',
  },
  {
    route: 'cftv-inteligente',
    title: 'CFTV Inteligente com IA em Brasília | NDS CFTV Digital',
    description:
      'Aumente a segurança com Inteligência Artificial ativa. Sistemas inteligentes com reconhecimento facial, leitura de placas (LPR), inteligência de perímetro e acompanhamento por aplicativo. Atendimento premium em Brasília.',
  },
  {
    route: 'controle-acesso',
    title: 'Controle de Acesso em Brasília | Portaria & Biometria | NDS',
    description:
      'Segurança e controle de fluxo total para sua empresa ou condomínio. Projetos de biometria, RFID, reconhecimento facial e controle de acesso corporativo Intelbras em Brasília.',
  },
  {
    route: 'rede-estruturada',
    title: 'Redes Cabeada e Cabeamento Estruturado em Brasília | NDS',
    description:
      'Garanta a estabilidade de seus sistemas de segurança e TI. Implante cabeamento estruturado Cat6, racks organizados, roteadores corporativos e fibra óptica com equipe certificada.',
  },
  {
    route: 'projetos-corporativos',
    title: 'Projetos de Segurança Corporativa em Brasília | NDS',
    description:
      'Segurança do trabalho e integridade patrimonial para concessionárias, grandes clínicas, condomínios fechados, escritórios de advocacia, indústrias e galpões no DF.',
  },
  {
    route: 'seguranca-eletronica-brasilia',
    title: 'Segurança Eletrônica em Brasília | NDS CFTV Digital',
    description:
      'Empresa de segurança eletrônica de referência em Brasília. Atendemos Asa Sul, Asa Norte, Lago Sul, Lago Norte, Sudoeste, Águas Claras, Park Way e Noroeste com equipes certificadas.',
  },
  {
    route: 'blog',
    title: 'Blog sobre Segurança e Monitoramento CFTV no DF | NDS',
    description:
      'Leia artigos técnicos e dicas práticas sobre CFTV inteligente com IA, segurança para condomínios residenciais, cabeamento estruturado e redes corporativas em Brasília.',
  },
];

function staticRouteCanonicalHtmlPlugin(): Plugin {
  return {
    name: 'nds-static-route-canonical-html',
    apply: 'build',
    closeBundle() {
      const distDir = path.resolve(__dirname, 'dist');
      const indexHtmlPath = path.join(distDir, 'index.html');
      if (!fs.existsSync(indexHtmlPath)) return;

      const baseHtml = fs.readFileSync(indexHtmlPath, 'utf-8');

      for (const meta of STATIC_ROUTE_METAS) {
        const canonicalUrl = `${CANONICAL_ORIGIN}/${meta.route}`;
        let html = baseHtml;
        html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${meta.title}</title>`);
        html = html.replace(
          /<meta name="description" content="[^"]*"\s*\/?>/,
          `<meta name="description" content="${meta.description}" />`
        );
        html = html.replace(
          /<link rel="canonical" href="[^"]*"\s*\/?>/,
          `<link rel="canonical" href="${canonicalUrl}" />`
        );
        html = html.replace(
          /<meta property="og:url" content="[^"]*"\s*\/?>/,
          `<meta property="og:url" content="${canonicalUrl}" />`
        );
        html = html.replace(
          /<meta property="og:title" content="[^"]*"\s*\/?>/,
          `<meta property="og:title" content="${meta.title}" />`
        );
        html = html.replace(
          /<meta property="og:description" content="[^"]*"\s*\/?>/,
          `<meta property="og:description" content="${meta.description}" />`
        );
        html = html.replace(
          /<meta name="twitter:title" content="[^"]*"\s*\/?>/,
          `<meta name="twitter:title" content="${meta.title}" />`
        );
        html = html.replace(
          /<meta name="twitter:description" content="[^"]*"\s*\/?>/,
          `<meta name="twitter:description" content="${meta.description}" />`
        );

        const targetDir = path.join(distDir, meta.route);
        fs.mkdirSync(targetDir, {recursive: true});
        fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf-8');
      }
    },
  };
}

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, '.', '');
  return {
    plugins: [react(), tailwindcss(), staticRouteCanonicalHtmlPlugin()],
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
