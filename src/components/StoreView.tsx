import { ArrowLeft, Check, ExternalLink, ShoppingBag } from 'lucide-react';
import type { AppLang } from '../data/i18n';
import mlShopeeBanner from '../assets/images/ml-shopee-banner.svg';

type Product = {
  id: string;
  image: string;
  url: string;
  tag: Record<AppLang, string>;
  name: Record<AppLang, string>;
  desc: Record<AppLang, string>;
  features: Record<AppLang, string[]>;
  installments: Record<AppLang, string>;
  price: Record<AppLang, string>;
  cta: Record<AppLang, string>;
};

// Para adicionar um novo produto na loja, copie um item desta lista.
export const STORE_PRODUCTS: Product[] = [
  {
    id: 'metodo-ml-shopee',
    image: mlShopeeBanner,
    url: 'https://plataforma3-d.vercel.app/metodo-ml-shopee',
    tag: { pt: 'Mais vendido', en: 'Best seller', es: 'Más vendido' },
    name: {
      pt: 'Método Mercado Livre e Shopee 3D',
      en: 'Mercado Livre & Shopee 3D Method',
      es: 'Método Mercado Libre y Shopee 3D',
    },
    desc: {
      pt: 'O passo a passo completo para vender suas peças impressas em 3D todos os dias no Mercado Livre e na Shopee.',
      en: 'The complete step-by-step to sell your 3D printed parts every day on Mercado Livre and Shopee.',
      es: 'El paso a paso completo para vender tus piezas impresas en 3D todos los días en Mercado Libre y Shopee.',
    },
    features: {
      pt: [
        '24 videoaulas animadas',
        'Calculadora de preço com as taxas das duas plataformas',
        'Gerador de títulos e descrições',
        '60 ideias de produtos para começar',
        'Acesso vitalício e 7 dias de garantia',
      ],
      en: [
        '24 animated video lessons',
        'Price calculator with both platforms’ fees',
        'Title and description generator',
        '60 product ideas to start with',
        'Lifetime access and 7-day guarantee',
      ],
      es: [
        '24 videoclases animadas',
        'Calculadora de precio con las tasas de ambas plataformas',
        'Generador de títulos y descripciones',
        '60 ideas de productos para empezar',
        'Acceso vitalicio y 7 días de garantía',
      ],
    },
    installments: {
      pt: '12x de R$ 19,78 no cartão',
      en: '12x of R$ 19.78 on card',
      es: '12x de R$ 19,78 con tarjeta',
    },
    price: { pt: 'R$ 197 à vista', en: 'R$ 197 upfront', es: 'R$ 197 al contado' },
    cta: { pt: 'Quero este método', en: 'I want this method', es: 'Quiero este método' },
  },
];

const COPY: Record<AppLang, { title: string; subtitle: string; back: string }> = {
  pt: {
    title: 'Loja de Aplicativos',
    subtitle: 'Ferramentas e métodos para você lucrar com a sua impressora 3D.',
    back: 'Voltar ao acervo',
  },
  en: {
    title: 'App Store',
    subtitle: 'Tools and methods to profit from your 3D printer.',
    back: 'Back to catalog',
  },
  es: {
    title: 'Tienda de Aplicaciones',
    subtitle: 'Herramientas y métodos para ganar dinero con tu impresora 3D.',
    back: 'Volver al acervo',
  },
};

export function StoreView({ lang, onBack }: { lang: AppLang; onBack: () => void }) {
  const c = COPY[lang];
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="font-playfair font-bold text-2xl sm:text-3xl text-[#f6f2ea] tracking-tight flex items-center gap-3">
            <ShoppingBag className="w-7 h-7 text-[#e7b765]" />
            {c.title}
          </h2>
          <p className="text-xs sm:text-sm text-[#a39c92] mt-1">{c.subtitle}</p>
        </div>
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#e7b765] hover:text-[#f6dd9b] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          {c.back}
        </button>
      </div>

      <div className="grid gap-5 grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3">
        {STORE_PRODUCTS.map((p) => (
          <article
            key={p.id}
            className="rounded-2xl bg-[#141217] border border-[rgba(231,183,101,0.28)] hover:border-[#e7b765] overflow-hidden flex flex-col transition-all shadow-lg hover:shadow-[0_14px_36px_rgba(0,0,0,0.55)]"
          >
            <div className="relative aspect-[4/3] bg-[#0a0a0c] border-b border-[rgba(231,183,101,0.18)]">
              <img src={p.image} alt={p.name[lang]} className="w-full h-full object-contain" loading="lazy" />
              <span
                className="absolute top-3 left-3 text-[0.65rem] font-extrabold uppercase tracking-wide px-3 py-1 rounded-full text-[#17130c]"
                style={{ background: 'linear-gradient(135deg, var(--gold-lt), var(--gold), var(--gold-dp))' }}
              >
                {p.tag[lang]}
              </span>
            </div>
            <div className="p-5 flex flex-col gap-3 flex-1">
              <h3 className="font-playfair font-bold text-xl text-[#f6f2ea]">{p.name[lang]}</h3>
              <p className="text-xs sm:text-sm text-[#d9d3c9] leading-relaxed">{p.desc[lang]}</p>
              <ul className="flex flex-col gap-1.5 text-xs text-[#d9d3c9]">
                {p.features[lang].map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#e7b765] shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-3">
                <div className="text-[0.7rem] text-[#a39c92]">{p.installments[lang]}</div>
                <div className="font-extrabold text-2xl text-[#f6dd9b] mb-3">{p.price[lang]}</div>
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-extrabold text-[#17130c] hover:brightness-110 transition-all"
                  style={{ background: 'linear-gradient(135deg, var(--gold-lt), var(--gold), var(--gold-dp))' }}
                >
                  {p.cta[lang]}
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
