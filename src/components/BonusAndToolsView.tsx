import React, { useState } from 'react';
import { ArrowLeft, BookOpen, Calculator, ExternalLink, Gift, Layers, Sparkles } from 'lucide-react';
import { DRIVE_MAIN_FOLDER_URL } from '../data/models';

export type MemberToolTab = 'bonus' | 'calculator' | 'guides';

interface BonusAndToolsViewProps {
  initialTab: MemberToolTab;
  initialWeightG?: number;
  initialModelName?: string;
  onBackToCatalog: () => void;
}

const BONUS_ITEMS = [
  {
    title: 'Bônus Especial — STL de Natal (Biblioteca Natalina 3D)',
    subtitle: 'Portal completo com presépios, enfeites e peças temáticas de Natal em STL e 3MF.',
    cta: 'Abrir Biblioteca Natalina',
    href: 'https://areadenatal.vercel.app/',
    tag: 'Bônus VIP',
  },
  {
    title: 'Bônus Luminárias Sacras (Litofania & LED)',
    subtitle: 'Coleção exclusiva de luminárias religiosas prontas para imprimir com filamento claro.',
    cta: 'Acessar Pasta no Drive',
    href: 'https://drive.google.com/drive/folders/1BrWi0hQCiEffS4DivX6VbofSlhpxzvBa?usp=sharing',
    tag: 'STL / 3MF',
  },
  {
    title: 'Portal Luzes 3D — Área de Membros Bônus',
    subtitle: 'Acesso ao portal complementar de luminárias e modelos especiais em 3D.',
    cta: 'Abrir Portal Luzes 3D',
    href: 'https://luzes3-d-member.vercel.app/',
    tag: 'Portal Bônus',
  },
  {
    title: 'Pack Premium — As Imagens Mais Procuradas',
    subtitle: 'Os modelos de maior procura e giro comercial para paróquias, presentes e devotos.',
    cta: 'Acessar Pack Premium',
    href: 'https://drive.google.com/drive/folders/1UhhPiqKkKwkaKvBuUIDGoyZUNSMCPEpd',
    tag: 'Mais Baixado',
  },
  {
    title: 'Tabela & Pasta de Precificação Profissional',
    subtitle: 'Planilha e guia oficial em PDF para calcular custos de filamento, energia e margem de lucro.',
    cta: 'Baixar PDF de Precificação',
    href: 'https://catolicos-members.vercel.app/pdfs/tabela-precificacao.pdf',
    tag: 'PDF Oficial',
  },
  {
    title: 'Mockups & Artes de Divulgação no Canva',
    subtitle: 'Templates editáveis e guia em PDF para divulgar suas peças sacras nas redes sociais.',
    cta: 'Abrir Mockups no Canva',
    href: 'https://canva.link/stlcj7c6hxfks74',
    tag: 'Canva + Artes',
  },
  {
    title: 'Checklist de Impressão 3D Sem Erro (PDF)',
    subtitle: 'Passo a passo prático de conferência antes de fatiar e iniciar impressões longas.',
    cta: 'Abrir Checklist PDF',
    href: 'https://catolicos-members.vercel.app/pdfs/checklist-impressao-sem-erro.pdf',
    tag: 'Guia PDF',
  },
  {
    title: 'Guia de Acabamento, Pintura e Pós-Produção (PDF)',
    subtitle: 'Técnicas de lixamento, primer, pintura litúrgica e verniz para peças de alto valor.',
    cta: 'Abrir Guia de Pintura PDF',
    href: 'https://catolicos-members.vercel.app/pdfs/guia-acabamento-pintura-pos-producao.pdf',
    tag: 'Guia PDF',
  },
  {
    title: 'Acervo Principal — Biblioteca Completa no Drive',
    subtitle: 'Acesso direto à pasta raiz com todos os lançamentos semanais organizados.',
    cta: 'Abrir Acervo Geral',
    href: DRIVE_MAIN_FOLDER_URL,
    tag: '+500 Arquivos',
  },
];

const PRINT_GUIDES = [
  {
    title: 'Estátuas Sacras Clássicas (15 cm a 30 cm)',
    settings: [
      'Altura de camada: 0.12 mm a 0.16 mm para preservar traços do rosto e do manto.',
      'Paredes (Perímetros): 3 paredes para maior resistência e melhor acabamento na pintura.',
      'Preenchimento: 15% Gyroid (equilíbrio ideal entre leveza e estabilidade).',
      'Suportes: Suporte em Árvore (Tree Support) tocando apenas a mesa, ângulo 45°.',
    ],
  },
  {
    title: 'Mini Católicos & Coleção Infantil (8 cm a 12 cm)',
    settings: [
      'Altura de camada: 0.12 mm (FDM bico 0.4 mm) ou 0.05 mm (Resina UV).',
      'Velocidade de parede externa: 40–60 mm/s para nitidez nos olhos e coroas.',
      'Filamento indicado: PLA Fosco, PLA Seda ou cores sólidas via AMS (arquivos 3MF).',
      'Mesa: Brim de 4 mm quando a base for estreita.',
    ],
  },
  {
    title: 'Quadros em Relevo, Crucifixos & Plaquinhas',
    settings: [
      'Impressão na horizontal ou leve inclinação de 15° para suavizar relevos.',
      'Ativar Ironing (Alisamento) na superfície superior para acabamento de galeria.',
      'Troca de filamento por camada (Pause at Height) para destacar letras e molduras em dourado.',
    ],
  },
  {
    title: 'Pintura, Selagem e Douramento Litúrgico',
    settings: [
      'Aplicar Primer automotivo fosco em 2 demãos finas antes da tinta acrílica.',
      'Para efeito ouro envelhecido: base marrom escuro + pincel seco (dry brush) com tinta metálica dourada.',
      'Finalizar com verniz acrílico fosco ou acetinado para proteção UV e durabilidade.',
    ],
  },
];

export const BonusAndToolsView: React.FC<BonusAndToolsViewProps> = ({
  initialTab,
  initialWeightG = 160,
  initialModelName = '',
  onBackToCatalog,
}) => {
  const [activeTab, setActiveTab] = useState<MemberToolTab>(initialTab);
  const [modelName, setModelName] = useState(initialModelName);
  const [filamentPriceKg, setFilamentPriceKg] = useState(115);
  const [weightG, setWeightG] = useState(initialWeightG);
  const [printHours, setPrintHours] = useState(5.5);
  const [energyCostHour, setEnergyCostHour] = useState(0.45);
  const [machineWearHour, setMachineWearHour] = useState(1.2);
  const [packagingCost, setPackagingCost] = useState(4.5);
  const [marketplaceFeePct, setMarketplaceFeePct] = useState(16);
  const [profitMarginPct, setProfitMarginPct] = useState(120);

  const filamentCost = (weightG / 1000) * filamentPriceKg;
  const energyCost = printHours * energyCostHour;
  const wearCost = printHours * machineWearHour;
  const baseProductionCost = filamentCost + energyCost + wearCost + packagingCost;

  const targetAfterFees = baseProductionCost * (1 + profitMarginPct / 100);
  const feeDivisor = Math.max(0.15, 1 - marketplaceFeePct / 100);
  const suggestedPrice = targetAfterFees / feeDivisor;
  const marketplaceFeeValue = suggestedPrice * (marketplaceFeePct / 100);
  const netProfit = suggestedPrice - marketplaceFeeValue - baseProductionCost;

  const formatBRL = (v: number) =>
    v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <button
            type="button"
            onClick={onBackToCatalog}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#e7b765] hover:text-[#f6dd9b] mb-2 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Voltar para a biblioteca</span>
          </button>
          <h2 className="font-playfair font-bold text-2xl sm:text-3xl text-[#f6f2ea] tracking-tight">
            Central VIP: Bônus, Precificação e Guias
          </h2>
          <p className="text-xs sm:text-sm text-[#a39c92] mt-1">
            Recursos exclusivos para produzir, precificar com lucro e entregar peças sacras impecáveis.
          </p>
        </div>

        <div className="flex items-center gap-1.5 bg-[#141217] border border-[rgba(231,183,101,0.2)] p-1.5 rounded-xl self-start">
          <button
            type="button"
            onClick={() => setActiveTab('bonus')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === 'bonus'
                ? 'bg-[#e7b765] text-[#17130c] font-bold'
                : 'text-[#a39c92] hover:text-[#f6f2ea]'
            }`}
          >
            <Gift className="w-3.5 h-3.5" />
            <span>Bônus Exclusivos</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('calculator')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === 'calculator'
                ? 'bg-[#e7b765] text-[#17130c] font-bold'
                : 'text-[#a39c92] hover:text-[#f6f2ea]'
            }`}
          >
            <Calculator className="w-3.5 h-3.5" />
            <span>Calculadora 3D</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('guides')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === 'guides'
                ? 'bg-[#e7b765] text-[#17130c] font-bold'
                : 'text-[#a39c92] hover:text-[#f6f2ea]'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Guias Práticos</span>
          </button>
        </div>
      </div>

      {activeTab === 'bonus' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {BONUS_ITEMS.map((item) => (
            <div
              key={item.title}
              className="bg-[#141217] border border-[rgba(231,183,101,0.22)] rounded-2xl p-5 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-[#e7b765] font-semibold">
                  <span className="flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    {item.tag}
                  </span>
                </div>
                <h3 className="font-playfair font-bold text-lg text-[#f6f2ea] mt-1.5">{item.title}</h3>
                <p className="text-xs sm:text-sm text-[#a39c92] mt-1.5 leading-relaxed">{item.subtitle}</p>
              </div>
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-extrabold text-[#17130c] transition-all hover:brightness-110"
                style={{
                  background: 'linear-gradient(135deg, var(--gold-lt), var(--gold), var(--gold-dp))',
                }}
              >
                <span>{item.cta}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'calculator' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 bg-[#141217] border border-[rgba(231,183,101,0.22)] rounded-2xl p-5 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-base text-[#f6dd9b]">Parâmetros de Produção</h3>
              {modelName && (
                <span className="text-xs text-[#a39c92] truncate max-w-[240px]">Peça: {modelName}</span>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
              <label className="flex flex-col gap-1.5">
                <span className="text-[#a39c92]">Nome da peça (opcional)</span>
                <input
                  type="text"
                  value={modelName}
                  onChange={(e) => setModelName(e.target.value)}
                  placeholder="Ex: Nossa Senhora Aparecida 20cm"
                  className="bg-[#0e0e12] border border-[rgba(231,183,101,0.2)] rounded-xl px-3 py-2 text-[#f6f2ea] focus:outline-none focus:border-[#e7b765]"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-[#a39c92]">Preço do Filamento (R$/kg)</span>
                <input
                  type="number"
                  min={10}
                  step={5}
                  value={filamentPriceKg}
                  onChange={(e) => setFilamentPriceKg(Math.max(0, Number(e.target.value)))}
                  className="bg-[#0e0e12] border border-[rgba(231,183,101,0.2)] rounded-xl px-3 py-2 text-[#f6f2ea] tabular-nums focus:outline-none focus:border-[#e7b765]"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-[#a39c92]">Peso da Peça (gramas)</span>
                <input
                  type="number"
                  min={1}
                  step={5}
                  value={weightG}
                  onChange={(e) => setWeightG(Math.max(1, Number(e.target.value)))}
                  className="bg-[#0e0e12] border border-[rgba(231,183,101,0.2)] rounded-xl px-3 py-2 text-[#f6f2ea] tabular-nums focus:outline-none focus:border-[#e7b765]"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-[#a39c92]">Tempo de Impressão (horas)</span>
                <input
                  type="number"
                  min={0.5}
                  step={0.5}
                  value={printHours}
                  onChange={(e) => setPrintHours(Math.max(0.1, Number(e.target.value)))}
                  className="bg-[#0e0e12] border border-[rgba(231,183,101,0.2)] rounded-xl px-3 py-2 text-[#f6f2ea] tabular-nums focus:outline-none focus:border-[#e7b765]"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-[#a39c92]">Energia Elétrica (R$/hora)</span>
                <input
                  type="number"
                  min={0}
                  step={0.05}
                  value={energyCostHour}
                  onChange={(e) => setEnergyCostHour(Math.max(0, Number(e.target.value)))}
                  className="bg-[#0e0e12] border border-[rgba(231,183,101,0.2)] rounded-xl px-3 py-2 text-[#f6f2ea] tabular-nums focus:outline-none focus:border-[#e7b765]"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-[#a39c92]">Desgaste / Manutenção (R$/hora)</span>
                <input
                  type="number"
                  min={0}
                  step={0.1}
                  value={machineWearHour}
                  onChange={(e) => setMachineWearHour(Math.max(0, Number(e.target.value)))}
                  className="bg-[#0e0e12] border border-[rgba(231,183,101,0.2)] rounded-xl px-3 py-2 text-[#f6f2ea] tabular-nums focus:outline-none focus:border-[#e7b765]"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-[#a39c92]">Embalagem / Primer / Tinta (R$)</span>
                <input
                  type="number"
                  min={0}
                  step={0.5}
                  value={packagingCost}
                  onChange={(e) => setPackagingCost(Math.max(0, Number(e.target.value)))}
                  className="bg-[#0e0e12] border border-[rgba(231,183,101,0.2)] rounded-xl px-3 py-2 text-[#f6f2ea] tabular-nums focus:outline-none focus:border-[#e7b765]"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-[#a39c92]">Taxa Marketplace / Cartão (%)</span>
                <input
                  type="number"
                  min={0}
                  max={60}
                  step={1}
                  value={marketplaceFeePct}
                  onChange={(e) => setMarketplaceFeePct(Math.min(60, Math.max(0, Number(e.target.value))))}
                  className="bg-[#0e0e12] border border-[rgba(231,183,101,0.2)] rounded-xl px-3 py-2 text-[#f6f2ea] tabular-nums focus:outline-none focus:border-[#e7b765]"
                />
              </label>
            </div>

            <label className="flex flex-col gap-2 pt-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#a39c92]">Margem de Lucro Desejada</span>
                <span className="font-bold text-[#f6dd9b] tabular-nums">{profitMarginPct}%</span>
              </div>
              <input
                type="range"
                min={30}
                max={350}
                step={5}
                value={profitMarginPct}
                onChange={(e) => setProfitMarginPct(Number(e.target.value))}
                className="accent-[#e7b765] cursor-pointer"
              />
            </label>
          </div>

          <div className="lg:col-span-5 bg-[#141217] border border-[rgba(231,183,101,0.28)] rounded-2xl p-5 flex flex-col justify-between gap-5">
            <div>
              <div className="text-xs font-semibold text-[#e7b765]">Resumo Financeiro por Unidade</div>
              <div className="mt-2 font-playfair font-bold text-3xl text-[#f6f2ea] tabular-nums">
                {formatBRL(suggestedPrice)}
              </div>
              <div className="text-xs text-[#a39c92] mt-0.5">Preço de venda sugerido</div>

              <div className="mt-5 flex flex-col gap-2.5 text-xs border-t border-[rgba(231,183,101,0.15)] pt-4 tabular-nums">
                <div className="flex justify-between text-[#d9d3c9]">
                  <span>Material ({weightG}g)</span>
                  <span>{formatBRL(filamentCost)}</span>
                </div>
                <div className="flex justify-between text-[#d9d3c9]">
                  <span>Energia + Manutenção ({printHours}h)</span>
                  <span>{formatBRL(energyCost + wearCost)}</span>
                </div>
                <div className="flex justify-between text-[#d9d3c9]">
                  <span>Acabamento e Embalagem</span>
                  <span>{formatBRL(packagingCost)}</span>
                </div>
                <div className="flex justify-between font-semibold text-[#f6f2ea] pt-2 border-t border-[rgba(231,183,101,0.12)]">
                  <span>Custo Total de Produção</span>
                  <span>{formatBRL(baseProductionCost)}</span>
                </div>
                <div className="flex justify-between text-[#a39c92]">
                  <span>Taxa Marketplace / Maquininha ({marketplaceFeePct}%)</span>
                  <span>-{formatBRL(marketplaceFeeValue)}</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-[#f6dd9b] pt-2 border-t border-[rgba(231,183,101,0.18)]">
                  <span>Lucro Líquido por Peça</span>
                  <span>{formatBRL(netProfit)}</span>
                </div>
              </div>
            </div>

            <div className="bg-[#0e0e12] border border-[rgba(231,183,101,0.2)] rounded-xl p-4 text-xs tabular-nums">
              <div className="text-[#a39c92]">Projeção para lote de 10 unidades</div>
              <div className="text-base font-bold text-[#f6dd9b] mt-1">
                Lucro líquido estimado: {formatBRL(netProfit * 10)}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'guides' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {PRINT_GUIDES.map((guide, index) => (
            <div
              key={guide.title}
              className="bg-[#141217] border border-[rgba(231,183,101,0.2)] rounded-2xl p-5 flex flex-col gap-3"
            >
              <div className="flex items-center gap-2 text-xs font-bold text-[#e7b765]">
                <Layers className="w-4 h-4" />
                <span>Guia 0{index + 1}</span>
              </div>
              <h3 className="font-playfair font-bold text-lg text-[#f6f2ea]">{guide.title}</h3>
              <ul className="flex flex-col gap-2 text-xs sm:text-sm text-[#d9d3c9]">
                {guide.settings.map((step) => (
                  <li key={step} className="leading-relaxed border-b border-[rgba(231,183,101,0.08)] pb-2 last:border-b-0 last:pb-0">
                    {step}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
