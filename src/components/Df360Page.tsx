import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  MessageCircle,
  ExternalLink,
  ShieldCheck,
  Wrench,
  HelpCircle,
  Info,
  MapPin
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';
import { SEOHelper } from './SEOHelper';

const WHATSAPP_URL =
  'https://wa.me/5561998308655?text=Ol%C3%A1%2C%20quero%20avaliar%20a%20adequa%C3%A7%C3%A3o%20t%C3%A9cnica%20das%20minhas%20c%C3%A2meras%20para%20o%20DF%20360.';

const DF360_REQUIREMENTS = [
  'Câmera voltada para área pública (rua, calçada ou fachada externa)',
  'Resolução mínima: 1 Megapixel (720p)',
  'Taxa de quadros: mínimo de 15 FPS',
  'Protocolo de transmissão: RTMP ou RTSP estável',
  'Retenção de gravação: mínimo de 7 dias (local no DVR/NVR ou nuvem)'
];

const NDS_SERVICES = [
  'Vistoria e diagnóstico das câmeras atuais voltadas para áreas externas',
  'Configuração e estabilização do stream via RTSP ou RTMP',
  'Ajuste de rede, resolução (720p ou superior), taxa de quadros (15 FPS+) e cabeamento estruturado',
  'Revisão de armazenamento para garantir no mínimo 7 dias de gravação',
  'Modernização e troca de equipamentos fora do padrão (CFTV IP e linha Intelbras)'
];

const DF360_FAQS = [
  {
    q: 'A NDS cobra para cadastrar minha câmera no DF 360?',
    a: 'Não. O cadastro e a adesão ao programa DF 360 são totalmente gratuitos e voluntários no portal oficial da SSP-DF (https://df360.ssp.df.gov.br/), mediante conta gov.br e assinatura do termo de cessão de uso de imagem. A NDS CFTV Digital é uma empresa privada independente e cobra exclusivamente pelo serviço técnico de adequação, configuração e eventuais equipamentos necessários.'
  },
  {
    q: 'Quais regiões do DF são atendidas?',
    a: 'Atendemos Brasília — Asa Sul, Asa Norte, Sudoeste, Noroeste, Lago Sul, Lago Norte — além de Taguatinga, Águas Claras, Guará e região.'
  },
  {
    q: 'Como falar com a equipe técnica?',
    a: 'Você pode falar diretamente com nossa equipe técnica pelo WhatsApp (61) 99830-8655 para solicitar um diagnóstico técnico das suas câmeras.'
  }
];

const df360Schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': 'https://www.ndscftvdigital.com.br/df-360-brasilia#service',
      name: 'Adequação Técnica de Câmeras e CFTV IP para o DF 360 em Brasília e DF',
      serviceType: 'Adequação técnica de CFTV IP, RTSP/RTMP e gravação para integração ao programa DF 360',
      description:
        'Serviço privado e independente de vistoria, adequação técnica, configuração RTSP/RTMP, ajuste de resolução 720p+, 15 FPS+ e retenção mínima de 7 dias para câmeras externas no Distrito Federal.',
      url: 'https://www.ndscftvdigital.com.br/df-360-brasilia',
      provider: {
        '@type': 'LocalBusiness',
        '@id': 'https://www.ndscftvdigital.com.br/#localbusiness',
        name: 'NDS CFTV Digital',
        telephone: '+55-61-99830-8655',
        url: 'https://www.ndscftvdigital.com.br/'
      },
      areaServed: {
        '@type': 'AdministrativeArea',
        name: 'Distrito Federal'
      }
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://www.ndscftvdigital.com.br/df-360-brasilia#faq',
      mainEntity: DF360_FAQS.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a
        }
      }))
    }
  ]
};

export function Df360Page() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleWhatsAppConversion = () => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'conversion', {
        send_to: 'AW-18323711854/SimhCIKn-tAcEO7OtqFE'
      });
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col selection:bg-cyan-500 selection:text-white">
      <SEOHelper
        title="Adequação Técnica DF 360 em Brasília e DF | NDS CFTV Digital"
        description="Adequação técnica de câmeras e CFTV IP para integração ao programa DF 360 da SSP-DF em Brasília, Taguatinga e Águas Claras. Configuração RTSP/RTMP, 720p, 15 FPS e retenção de 7 dias."
        canonical="https://www.ndscftvdigital.com.br/df-360-brasilia"
        schema={df360Schema}
      />

      <SiteHeader />

      <main className="flex-grow pt-24 pb-20">
        {/* Banner Principal */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="rounded-2xl overflow-hidden border border-cyan-500/20 bg-slate-950 shadow-2xl shadow-cyan-500/5"
          >
            <img
              src="/assets/aistudio/banner-df-360_dea31f7c.jpg"
              alt="Adequação técnica de câmeras e CFTV IP para o programa DF 360 em Brasília - NDS CFTV Digital"
              className="w-full h-auto block rounded-2xl"
            />
          </motion.div>
        </section>

        {/* Seção Principal (H1 + Transparência + CTA) */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
            className="bg-slate-900/90 border border-cyan-500/20 rounded-3xl p-6 sm:p-10 shadow-xl space-y-6"
          >
            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-white leading-tight">
              Adequação Técnica para o{' '}
              <span className="text-cyan-400">DF 360 (SSP-DF)</span> em Brasília e Distrito Federal
            </h1>

            <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
              <p>
                Prepare suas câmeras externas e seu sistema de CFTV IP para atender aos requisitos
                técnicos de integração ao programa DF 360 da SSP-DF com estabilidade de transmissão
                e armazenamento adequado.
              </p>

              <div className="bg-slate-950/80 border border-cyan-500/30 rounded-2xl p-5 flex items-start gap-3.5">
                <Info className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                <div className="space-y-2 text-sm sm:text-base text-slate-200">
                  <p>
                    A adesão ao programa DF 360 é <strong className="text-white">GRATUITA e voluntária</strong>{' '}
                    e deve ser realizada diretamente no portal oficial da SSP-DF (
                    <a
                      href="https://df360.ssp.df.gov.br/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-cyan-400 hover:text-cyan-300 underline underline-offset-2 inline-flex items-center gap-1 font-semibold"
                    >
                      https://df360.ssp.df.gov.br/
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    ) utilizando conta <strong className="text-white">gov.br</strong> e assinatura
                    do termo de cessão de uso de imagem.
                  </p>
                  <p>
                    A <strong className="text-white">NDS CFTV Digital</strong> é uma{' '}
                    <strong className="text-white">empresa privada independente</strong> e cobra
                    exclusivamente pelo serviço técnico de adequação, configuração e equipamentos
                    necessários.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleWhatsAppConversion}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#20bd5a] active:scale-[0.98] text-slate-950 font-black px-7 py-4 rounded-xl text-sm sm:text-base tracking-wide shadow-xl shadow-[#25D366]/20 transition-all"
              >
                <MessageCircle className="w-5 h-5 fill-slate-950 shrink-0" />
                <span>Solicitar diagnóstico técnico no WhatsApp (61) 99830-8655</span>
              </a>
            </div>
          </motion.div>
        </section>

        {/* Cards Técnicos */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            {/* Card Requisitos Técnicos */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="bg-slate-900/90 border border-white/10 hover:border-cyan-500/40 rounded-3xl p-6 sm:p-8 transition-colors flex flex-col"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white">
                  Requisitos técnicos mínimos do DF 360
                </h2>
              </div>

              <ul className="space-y-4">
                {DF360_REQUIREMENTS.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-slate-300 text-sm sm:text-base leading-relaxed">
                    <CheckCircle2 className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Card O que a NDS faz */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="bg-slate-900/90 border border-white/10 hover:border-cyan-500/40 rounded-3xl p-6 sm:p-8 transition-colors flex flex-col"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
                  <Wrench className="w-6 h-6" />
                </div>
                <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white">
                  O que a NDS faz na adequação técnica
                </h2>
              </div>

              <ul className="space-y-4">
                {NDS_SERVICES.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-slate-300 text-sm sm:text-base leading-relaxed">
                    <CheckCircle2 className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </section>

        {/* Card FAQ */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45 }}
            className="bg-slate-900/90 border border-white/10 rounded-3xl p-6 sm:p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
                <HelpCircle className="w-6 h-6" />
              </div>
              <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white">
                Perguntas frequentes (FAQ)
              </h2>
            </div>

            <div className="divide-y divide-white/10">
              {DF360_FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={idx} className="py-4 first:pt-0 last:pb-0">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between text-left gap-4 py-2 group cursor-pointer"
                    >
                      <span className="text-base sm:text-lg font-bold text-white group-hover:text-cyan-400 transition-colors">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-cyan-400 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <p className="pt-2 pb-1 text-slate-300 text-sm sm:text-base leading-relaxed">
                            {faq.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-400">
                <MapPin className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>
                  Brasília (Asa Sul, Asa Norte, Sudoeste, Noroeste, Lago Sul, Lago Norte), Taguatinga, Águas Claras, Guará e região.
                </span>
              </div>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleWhatsAppConversion}
                className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-slate-950 font-black px-5 py-3 rounded-xl text-xs sm:text-sm uppercase tracking-wider shrink-0 transition-colors"
              >
                <MessageCircle className="w-4 h-4 fill-slate-950" />
                <span>(61) 99830-8655</span>
              </a>
            </div>
          </motion.div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
