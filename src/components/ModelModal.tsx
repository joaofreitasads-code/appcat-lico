import React, { useEffect, useState } from 'react';
import { Calculator, Copy, Download, ExternalLink, Heart, Layers, ShieldCheck, X } from 'lucide-react';
import type { SacredModel } from '../data/models';
import { getModelImage } from '../data/modelImages';
import { UI_TRANSLATIONS, type AppLang } from '../data/i18n';
import { SacredArtwork } from './SacredArtwork';

interface ModelModalProps {
  model: SacredModel | null;
  lang?: AppLang;
  isFavorite: boolean;
  onClose: () => void;
  onToggleFavorite: (id: number) => void;
  onCopyLink: (model: SacredModel) => void;
  onTrackDownload: (model: SacredModel) => void;
  onOpenCalculator: (weightG: number | undefined, modelTitle: string) => void;
}

export const ModelModal: React.FC<ModelModalProps> = ({
  model,
  lang = 'pt',
  isFavorite,
  onClose,
  onToggleFavorite,
  onCopyLink,
  onTrackDownload,
  onOpenCalculator,
}) => {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [model?.id]);

  useEffect(() => {
    if (!model) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [model, onClose]);

  if (!model) return null;

  const imageUrl = getModelImage(model);
  const t = UI_TRANSLATIONS[lang];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-model-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl bg-[#141217] border border-[rgba(231,183,101,0.3)] rounded-2xl overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-12 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="md:col-span-5 aspect-[3/4] md:aspect-auto md:min-h-[420px] bg-[#0c0b0e] relative border-b md:border-b-0 md:border-r border-[rgba(231,183,101,0.18)] overflow-hidden">
          {imageUrl && !imgError ? (
            <>
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-center bg-cover blur-xl opacity-60"
                style={{ backgroundImage: `url("${imageUrl}")` }}
              />
              <img
                src={imageUrl}
                alt={model.title}
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="absolute inset-0 w-full h-full object-contain"
              />
            </>
          ) : (
            <SacredArtwork model={model} size="modal" />
          )}
          <div className="absolute bottom-3 left-3 bg-[#1f1c22]/90 border border-[rgba(231,183,101,0.3)] text-[#f6dd9b] text-xs font-extrabold px-2.5 py-1 rounded-md">
            {model.format}
          </div>
        </div>

        <div className="md:col-span-7 p-5 sm:p-6 flex flex-col justify-between gap-5">
          <div>
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-xs font-semibold text-[#e7b765]">
                  {t.categories[model.category] ?? model.category} · {t.collections[model.collection] ?? model.collection}
                </div>
                <h2
                  id="modal-model-title"
                  className="font-playfair font-bold text-xl sm:text-2xl text-[#f6f2ea] mt-1 leading-snug"
                >
                  {model.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="p-2 rounded-xl bg-[#1f1c22] border border-[rgba(231,183,101,0.25)] text-[#a39c92] hover:text-[#f6f2ea] cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-[#a39c92] tabular-nums">
              <span className="flex items-center gap-1.5 text-[#d9d3c9]">
                <Download className="w-3.5 h-3.5 text-[#e7b765]" />
                {model.downloads} {t.downloadsLabel}
              </span>
              <span className="flex items-center gap-1.5 text-[#d9d3c9]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#e7b765]" />
                {t.commercialVipLicense}
              </span>
            </div>

            {model.printSpec && (
              <div className="mt-5 pt-4 border-t border-[rgba(231,183,101,0.15)]">
                <div className="flex items-center gap-2 text-xs font-bold text-[#f6dd9b] mb-3">
                  <Layers className="w-4 h-4 text-[#e7b765]" />
                  <span>{t.slicingParams}</span>
                </div>
                <dl className="grid grid-cols-2 gap-3 text-xs">
                  <div className="bg-[#0e0e12] border border-[rgba(231,183,101,0.15)] rounded-xl p-3">
                    <dt className="text-[#a39c92]">{t.layerHeight}</dt>
                    <dd className="text-[#f6f2ea] font-semibold mt-0.5 tabular-nums">{model.printSpec.layerHeight}</dd>
                  </div>
                  <div className="bg-[#0e0e12] border border-[rgba(231,183,101,0.15)] rounded-xl p-3">
                    <dt className="text-[#a39c92]">{t.infill}</dt>
                    <dd className="text-[#f6f2ea] font-semibold mt-0.5 tabular-nums">{model.printSpec.infill}</dd>
                  </div>
                  <div className="bg-[#0e0e12] border border-[rgba(231,183,101,0.15)] rounded-xl p-3">
                    <dt className="text-[#a39c92]">{t.supports}</dt>
                    <dd className="text-[#f6f2ea] font-semibold mt-0.5">{model.printSpec.supports}</dd>
                  </div>
                  <div className="bg-[#0e0e12] border border-[rgba(231,183,101,0.15)] rounded-xl p-3">
                    <dt className="text-[#a39c92]">{t.filamentWeight}</dt>
                    <dd className="text-[#f6f2ea] font-semibold mt-0.5 tabular-nums">
                      {model.printSpec.material} ({model.printSpec.estimatedWeightG}g)
                    </dd>
                  </div>
                </dl>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-2.5 pt-4 border-t border-[rgba(231,183,101,0.15)]">
            <a
              href={model.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => onTrackDownload(model)}
              className="w-full py-2.5 px-4 rounded-xl text-[#17130c] font-extrabold text-sm flex items-center justify-center gap-2 transition-all hover:brightness-110 active:scale-[0.99]"
              style={{
                background: 'linear-gradient(135deg, var(--gold-lt), var(--gold), var(--gold-dp))',
              }}
            >
              <span>{t.accessFilesFolder}</span>
              <ExternalLink className="w-4 h-4" />
            </a>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => onToggleFavorite(model.id)}
                className={`py-2 px-3 rounded-xl text-xs font-semibold border flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                  isFavorite
                    ? 'bg-[rgba(231,183,101,0.18)] border-[#e7b765] text-[#f6dd9b]'
                    : 'bg-[#1f1c22] border-[rgba(231,183,101,0.2)] text-[#d9d3c9] hover:border-[#e7b765]'
                }`}
              >
                <Heart className="w-3.5 h-3.5" fill={isFavorite ? 'currentColor' : 'none'} />
                <span>{isFavorite ? t.favorited : t.favorite}</span>
              </button>

              <button
                type="button"
                onClick={() => onCopyLink(model)}
                className="py-2 px-3 rounded-xl text-xs font-semibold bg-[#1f1c22] border border-[rgba(231,183,101,0.2)] text-[#d9d3c9] hover:border-[#e7b765] flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>{t.copyLink}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onOpenCalculator(model.printSpec?.estimatedWeightG, model.title);
                  onClose();
                }}
                className="py-2 px-3 rounded-xl text-xs font-semibold bg-[#1f1c22] border border-[rgba(231,183,101,0.2)] text-[#f6dd9b] hover:border-[#e7b765] flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
              >
                <Calculator className="w-3.5 h-3.5" />
                <span>{t.priceCalc}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
