import React from 'react';
import type { SacredModel } from '../data/models';

interface SacredArtworkProps {
  model: SacredModel;
  size?: 'card' | 'modal';
}

export const SacredArtwork: React.FC<SacredArtworkProps> = ({ model, size = 'card' }) => {
  const titleLower = model.title.toLowerCase();
  const isNatal = titleLower.includes('natal');
  const isLuminaria = titleLower.includes('luminária');
  const isPortaCanetas = titleLower.includes('porta canetas');
  const isQuadro = titleLower.includes('quadro') || titleLower.includes('painel') || titleLower.includes('plaquinha');
  const isInfantil = titleLower.includes('infantil') || titleLower.includes('mini católicos') || titleLower.includes('kids');
  const isChaveiro = titleLower.includes('chaveiro');
  const isVela = titleLower.includes('vela');
  const isPack = titleLower.includes('pack');

  // Subtle deterministic variation based on model id
  const variant = model.id % 3;
  const strokeOpacity = size === 'modal' ? 0.85 : 0.72;

  const renderSymbol = () => {
    if (isLuminaria) {
      return (
        <g stroke="#f6dd9b" strokeWidth="1.5" fill="none" strokeOpacity={strokeOpacity}>
          <circle cx="120" cy="118" r="52" fill="url(#lampGlow)" strokeOpacity="0.45" />
          <path d="M88 185h64l-8-95a24 24 0 0 0-48 0l-8 95z" fill="rgba(231,183,101,0.09)" />
          <path d="M120 82v46M104 100h32" strokeWidth="2" />
          <path d="M82 185h76" strokeWidth="2.2" />
          <circle cx="120" cy="100" r="30" strokeDasharray="3 3" strokeOpacity="0.45" />
        </g>
      );
    }

    if (isPortaCanetas) {
      return (
        <g stroke="#f6dd9b" strokeWidth="1.5" fill="none" strokeOpacity={strokeOpacity}>
          <ellipse cx="120" cy="176" rx="44" ry="11" fill="rgba(231,183,101,0.08)" />
          <path d="M84 108v65c0 6 16 11 36 11s36-5 36-11v-65" fill="rgba(231,183,101,0.05)" />
          <ellipse cx="120" cy="108" rx="36" ry="9" />
          <circle cx="120" cy="86" r="14" />
          <path d="M104 128c0-9 7-16 16-16s16 7 16 16v30h-32v-30z" />
          <path d="M120 120v16M114 126h12" strokeWidth="1.8" />
        </g>
      );
    }

    if (isQuadro) {
      return (
        <g stroke="#f6dd9b" strokeWidth="1.5" fill="none" strokeOpacity={strokeOpacity}>
          <rect x="66" y="62" width="108" height="140" rx="10" fill="rgba(231,183,101,0.06)" />
          <rect x="76" y="72" width="88" height="120" rx="6" strokeOpacity="0.45" />
          <path d="M120 88v84M96 118h48" strokeWidth="2" />
          <circle cx="120" cy="118" r="24" strokeDasharray="4 3" strokeOpacity="0.55" />
        </g>
      );
    }

    if (isVela) {
      return (
        <g stroke="#f6dd9b" strokeWidth="1.5" fill="none" strokeOpacity={strokeOpacity}>
          <path d="M120 62c8 12 10 20 0 28-10-8-8-16 0-28z" fill="rgba(246,221,155,0.28)" />
          <rect x="92" y="96" width="56" height="90" rx="6" fill="rgba(231,183,101,0.08)" />
          <path d="M120 116v42M106 132h28" strokeWidth="1.8" />
          <ellipse cx="120" cy="186" rx="38" ry="8" />
        </g>
      );
    }

    if (isNatal || model.category === 'Presépios') {
      return (
        <g stroke="#f6dd9b" strokeWidth="1.5" fill="none" strokeOpacity={strokeOpacity}>
          {/* Star of Bethlehem */}
          <path d="M120 50v26M107 63h26M112 55l16 16M128 55l-16 16" strokeWidth="1.6" />
          {/* Manger Arch */}
          <path d="M62 184L120 88l58 96H62z" fill="rgba(231,183,101,0.06)" />
          {/* Holy Family silhouette */}
          <circle cx="98" cy="142" r="8" />
          <path d="M88 184v-24a10 10 0 0 1 20 0v24" />
          <circle cx="142" cy="146" r="7.5" />
          <path d="M133 184v-21a9 9 0 0 1 18 0v21" />
          <circle cx="120" cy="166" r="5.5" fill="rgba(246,221,155,0.25)" />
          <path d="M111 174h18l-3 10h-12l-3-10z" />
        </g>
      );
    }

    if (model.category === 'Crucifixos') {
      return (
        <g stroke="#f6dd9b" strokeWidth="1.6" fill="none" strokeOpacity={strokeOpacity}>
          <circle cx="120" cy="112" r="46" strokeOpacity="0.28" strokeDasharray="3 4" />
          <path
            d="M112 60h16v38h36v16h-36v72h-16v-72H76V98h36V60z"
            fill="rgba(231,183,101,0.1)"
          />
          <circle cx="120" cy="106" r="16" strokeOpacity="0.65" />
          {variant === 1 && <path d="M104 186h32l-4-10h-24l-4 10z" fill="rgba(231,183,101,0.14)" />}
        </g>
      );
    }

    if (model.category === 'Terços' || isChaveiro) {
      return (
        <g stroke="#f6dd9b" strokeWidth="1.5" fill="none" strokeOpacity={strokeOpacity}>
          <circle cx="120" cy="106" r="34" strokeDasharray="1 7" strokeLinecap="round" strokeWidth="3.5" />
          <circle cx="120" cy="106" r="24" strokeOpacity="0.35" />
          <path d="M120 140v46M108 158h24" strokeWidth="2" />
          {isChaveiro && <circle cx="120" cy="64" r="8" strokeWidth="1.6" />}
        </g>
      );
    }

    if (model.category === 'São Miguel') {
      return (
        <g stroke="#f6dd9b" strokeWidth="1.5" fill="none" strokeOpacity={strokeOpacity}>
          {/* Angel wings & sword */}
          <path
            d="M120 112c-22-26-48-28-56-12 10 18 24 28 48 32M120 112c22-26 48-28 56-12-10 18-24 28-48 32"
            fill="rgba(231,183,101,0.08)"
          />
          <circle cx="120" cy="84" r="12" />
          <ellipse cx="120" cy="68" rx="16" ry="3.5" strokeOpacity="0.7" />
          <path d="M120 96v88M104 134h32" strokeWidth="1.8" />
          <path d="M102 184h36" strokeWidth="2" />
        </g>
      );
    }

    if (model.category === 'Nossa Senhora') {
      return (
        <g stroke="#f6dd9b" strokeWidth="1.5" fill="none" strokeOpacity={strokeOpacity}>
          {/* Crown & Marian mantle */}
          <path d="M106 72l6-10 8 7 8-7 6 10h-28z" fill="rgba(246,221,155,0.2)" />
          <circle cx="120" cy="92" r="12" />
          <path d="M90 184c4-38 14-66 30-72 16 6 26 34 30 72H90z" fill="rgba(231,183,101,0.08)" />
          <circle cx="120" cy="100" r="36" strokeOpacity="0.28" strokeDasharray="3 4" />
        </g>
      );
    }

    if (model.category === 'Jesus Cristo') {
      return (
        <g stroke="#f6dd9b" strokeWidth="1.5" fill="none" strokeOpacity={strokeOpacity}>
          {/* Halo with cross rays */}
          <circle cx="120" cy="92" r="24" strokeOpacity="0.45" />
          <path d="M120 62v14M96 92h10M134 92h10" strokeOpacity="0.55" />
          <circle cx="120" cy="92" r="11" />
          <path
            d={isInfantil ? 'M98 184v-44c0-13 10-22 22-22s22 9 22 22v44H98z' : 'M92 184l8-64c2-8 10-12 20-12s18 4 20 12l8 64H92z'}
            fill="rgba(231,183,101,0.08)"
          />
          <path d="M120 124c-4-5-11-3-11 3 0 5 11 12 11 12s11-7 11-12c0-6-7-8-11-3z" fill="rgba(231,183,101,0.2)" />
        </g>
      );
    }

    // Default: Santos / Pack / Oratórios
    return (
      <g stroke="#f6dd9b" strokeWidth="1.5" fill="none" strokeOpacity={strokeOpacity}>
        <circle cx="120" cy="88" r="22" strokeOpacity="0.4" />
        <circle cx="120" cy="88" r="11" />
        <path
          d={isInfantil ? 'M98 184v-46c0-12 10-21 22-21s22 9 22 21v46H98z' : 'M94 184l6-64c2-9 10-14 20-14s18 5 20 14l6 64H94z'}
          fill="rgba(231,183,101,0.08)"
        />
        {isPack ? (
          <g strokeOpacity="0.55">
            <rect x="64" y="138" width="22" height="46" rx="4" />
            <rect x="154" y="138" width="22" height="46" rx="4" />
          </g>
        ) : (
          <path d="M120 122v22M112 130h16" strokeWidth="1.6" />
        )}
      </g>
    );
  };

  return (
    <div className="relative w-full h-full bg-[#0c0b0e] overflow-hidden select-none flex items-center justify-center">
      {/* Radial sanctuary backdrop */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            variant === 0
              ? 'radial-gradient(circle at 50% 35%, rgba(231,183,101,0.16), rgba(18,16,22,0.85) 62%, #09080b 100%)'
              : variant === 1
                ? 'radial-gradient(circle at 50% 30%, rgba(246,221,155,0.14), rgba(16,14,20,0.88) 65%, #09080b 100%)'
                : 'radial-gradient(circle at 50% 40%, rgba(185,131,50,0.18), rgba(14,12,18,0.88) 60%, #09080b 100%)',
        }}
      />

      {/* Fine cathedral arch & 3D print build-plate perspective SVG */}
      <svg
        viewBox="0 0 240 300"
        className="w-full h-full relative z-10 transition-transform duration-300 group-hover:scale-105"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="lampGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#f6dd9b" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#e7b765" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="plinthGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#e7b765" stopOpacity="0.08" />
            <stop offset="50%" stopColor="#f6dd9b" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#e7b765" stopOpacity="0.08" />
          </linearGradient>
        </defs>

        {/* Subtle gothic niche frame */}
        <path
          d="M28 248V116C28 60 69 24 120 24s92 36 92 92v132"
          fill="none"
          stroke="rgba(231,183,101,0.18)"
          strokeWidth="1"
        />
        <path
          d="M40 242V118c0-46 35-78 80-78s80 32 80 78v124"
          fill="none"
          stroke="rgba(231,183,101,0.09)"
          strokeWidth="1"
        />

        {/* 3D Slicer Build-Plate Perspective Grid */}
        <g stroke="rgba(231,183,101,0.14)" strokeWidth="0.75">
          <path d="M36 226l28-24h112l28 24H36z" fill="rgba(231,183,101,0.03)" />
          <line x1="60" y1="226" x2="78" y2="202" />
          <line x1="90" y1="226" x2="98" y2="202" />
          <line x1="120" y1="226" x2="120" y2="202" />
          <line x1="150" y1="226" x2="142" y2="202" />
          <line x1="180" y1="226" x2="162" y2="202" />
          <line x1="50" y1="214" x2="190" y2="214" />
        </g>

        {/* Pedestal Disc */}
        <ellipse cx="120" cy="192" rx="48" ry="10" fill="url(#plinthGrad)" stroke="rgba(231,183,101,0.35)" strokeWidth="1" />

        {/* Sacred 3D Figure / Iconography */}
        {renderSymbol()}

        {/* Subtle 3D mesh lines / model identifier */}
        <text
          x="120"
          y="255"
          textAnchor="middle"
          fill="rgba(246,221,155,0.65)"
          fontSize="9.5"
          fontWeight="700"
          letterSpacing="1.6"
        >
          {model.collection.toUpperCase()}
        </text>
        <text
          x="120"
          y="271"
          textAnchor="middle"
          fill="rgba(163,156,146,0.75)"
          fontSize="8.5"
          fontWeight="600"
          letterSpacing="1"
        >
          {`ACERVO #${String(model.id).padStart(2, '0')} · ${model.category.toUpperCase()}`}
        </text>
      </svg>
    </div>
  );
};
