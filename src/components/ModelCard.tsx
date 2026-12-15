import React, { useState } from 'react';
import { Download, Heart, Search } from 'lucide-react';
import type { SacredModel } from '../data/models';
import { getModelImage } from '../data/modelImages';
import { UI_TRANSLATIONS, type AppLang } from '../data/i18n';
import { SacredArtwork } from './SacredArtwork';

interface ModelCardProps {
  model: SacredModel;
  lang?: AppLang;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
  onCopyLink: (model: SacredModel) => void;
  onPreview: (model: SacredModel) => void;
  onTrackDownload: (model: SacredModel) => void;
}

export const ModelCard: React.FC<ModelCardProps> = React.memo(({
  model,
  lang = 'pt',
  isFavorite,
  onToggleFavorite,
  onCopyLink,
  onPreview,
  onTrackDownload,
}) => {
  const [imgError, setImgError] = useState(false);
  const imageUrl = getModelImage(model);
  const t = UI_TRANSLATIONS[lang];

  return (
    <article className="bg-[#141217] border border-[rgba(231,183,101,0.18)] hover:border-[#e7b765] rounded-xl sm:rounded-2xl overflow-hidden flex flex-col transition-[border-color,box-shadow] duration-200 group hover:shadow-[0_12px_32px_rgba(0,0,0,0.55)]">
      <div
        role="button"
        tabIndex={0}
        onClick={() => onPreview(model)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onPreview(model);
          }
        }}
        aria-label={`${t.viewDetails}: ${model.title}`}
        className="relative aspect-[3/4] bg-[#0c0b0e] overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-[#e7b765]"
      >
        {imageUrl && !imgError ? (
          <img
            src={imageUrl}
            alt={model.title}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <SacredArtwork model={model} size="card" />
        )}

        <button
          type="button"
          aria-label={isFavorite ? `${t.favorited}: ${model.title}` : `${t.favorite}: ${model.title}`}
          aria-pressed={isFavorite}
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(model.id);
          }}
          className={`absolute top-2 right-2 sm:top-2.5 sm:right-2.5 z-20 w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center transition-colors cursor-pointer border ${
            isFavorite
              ? 'bg-[#e7b765] text-[#17130c] border-[#f6dd9b] shadow-md'
              : 'bg-black/70 text-white/85 hover:text-white hover:bg-black/85 border-white/20'
          }`}
        >
          <Heart className="w-3.5 h-3.5" fill={isFavorite ? 'currentColor' : 'none'} />
        </button>

        <div className="absolute bottom-1.5 left-1.5 sm:bottom-2 sm:left-2 z-20 bg-[#1f1c22]/95 border border-[rgba(231,183,101,0.3)] text-[#f6dd9b] text-[0.6rem] sm:text-[0.64rem] font-extrabold px-1.5 py-0.5 rounded shadow-sm">
          {model.format}
        </div>

        <div className="absolute inset-0 z-10 bg-black/35 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
          <span className="text-[0.68rem] font-bold bg-black/85 text-[#f6dd9b] px-2.5 py-1 rounded-full border border-[#e7b765]/50 flex items-center gap-1.5 shadow-lg">
            <Search className="w-3 h-3" />
            <span>{t.viewDetails}</span>
          </span>
        </div>
      </div>

      <div className="p-2.5 sm:p-3 flex flex-col flex-1 justify-between gap-2 sm:gap-2.5">
        <div>
          <h3
            onClick={() => onPreview(model)}
            title={model.title}
            className="font-bold text-[0.78rem] sm:text-[0.84rem] text-[#f6f2ea] leading-snug line-clamp-1 group-hover:text-[#f6dd9b] transition-colors cursor-pointer"
          >
            {model.title}
          </h3>
          <div className="text-[0.65rem] sm:text-[0.7rem] text-[#a39c92] truncate mt-0.5">
            {t.categories[model.category] ?? model.category} · {t.subFilters[model.typeFilter] ?? model.typeFilter}
          </div>
        </div>

        <div className="flex flex-col gap-1.5 sm:gap-2 pt-1.5 border-t border-[rgba(231,183,101,0.12)]">
          <div className="flex items-center justify-between text-[0.65rem] sm:text-[0.7rem] text-[#a39c92]">
            <span className="flex items-center gap-1 text-[#d9d3c9] tabular-nums">
              <Download className="w-3 h-3 text-[#e7b765]" />
              {model.downloads}
            </span>
            <button
              type="button"
              onClick={() => onCopyLink(model)}
              className="hover:text-[#f6dd9b] text-[0.62rem] sm:text-[0.66rem] underline cursor-pointer transition-colors"
            >
              {t.copyLink}
            </button>
          </div>

          <a
            href={model.href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => onTrackDownload(model)}
            className="w-full text-center font-extrabold text-[0.72rem] sm:text-[0.75rem] py-2 px-2 rounded-lg text-[#17130c] shadow-sm transition-all hover:brightness-110 active:scale-95 flex items-center justify-center gap-1 whitespace-nowrap"
            style={{
              background: 'linear-gradient(135deg, var(--gold-lt), var(--gold), var(--gold-dp))',
            }}
          >
            <span>{t.accessFolder}</span>
            <span className="text-[0.64rem]" aria-hidden="true">
              ↗
            </span>
          </a>
        </div>
      </div>
    </article>
  );
});

ModelCard.displayName = 'ModelCard';
