import React, { Suspense, lazy, useCallback, useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import {
  BarChart3,
  Bell,
  BookOpen,
  Calculator,
  Check,
  ChevronDown,
  Cross,
  Download,
  ExternalLink,
  Filter,
  Flame,
  Gift,
  Heart,
  Home,
  ShoppingBag,
  LogOut,
  Menu,
  Search,
  Sparkles,
  Sprout,
  Star,
  User,
  Users,
  X,
} from 'lucide-react';
import mlShopeeBannerImg from './assets/images/ml-shopee-banner.svg';
import { StoreView } from './components/StoreView';
import type { MemberToolTab } from './components/BonusAndToolsView';
import { LoginScreen, type MemberAccount } from './components/LoginScreen';
import { ModelCard } from './components/ModelCard';

const BonusAndToolsView = lazy(() =>
  import('./components/BonusAndToolsView').then((m) => ({ default: m.BonusAndToolsView }))
);
const ModelModal = lazy(() =>
  import('./components/ModelModal').then((m) => ({ default: m.ModelModal }))
);
import {
  DRIVE_MAIN_FOLDER_URL,
  SACRED_MODELS,
  type CategoryName,
  type SacredModel,
  type SubFilterType,
} from './data/models';
import { UI_TRANSLATIONS, type AppLang } from './data/i18n';

type SortOption = 'recent' | 'downloads' | 'az';
type FormatFilter = 'ALL' | 'STL' | '3MF';
type ViewMode = 'catalog' | 'tools' | 'store';

const LANG_STORAGE_KEY = 'acervos_catolicos_lang_v1';

const SIDEBAR_CATEGORIES: { name: CategoryName; icon: React.ReactNode }[] = [
  { name: 'Início', icon: <Home className="w-[18px] h-[18px]" /> },
  { name: 'Jesus Cristo', icon: <Cross className="w-[18px] h-[18px]" /> },
  { name: 'Nossa Senhora', icon: <Sparkles className="w-[18px] h-[18px]" /> },
  { name: 'Santos', icon: <Users className="w-[18px] h-[18px]" /> },
  { name: 'Crucifixos', icon: <Cross className="w-[18px] h-[18px]" /> },
  { name: 'São Miguel', icon: <Star className="w-[18px] h-[18px]" /> },
  { name: 'Presépios', icon: <Home className="w-[18px] h-[18px]" /> },
  { name: 'Terços', icon: <Flame className="w-[18px] h-[18px]" /> },
  { name: 'Oratórios', icon: <BookOpen className="w-[18px] h-[18px]" /> },
];

const SUB_FILTERS: SubFilterType[] = [
  'Todos',
  'Estátuas',
  'Bustos',
  'Miniaturas',
  'Decoração',
  'Utilitários',
  'Presépios',
];

const COLLECTIONS = [
  'Todas',
  'Bônus & Packs',
  'Porta Canetas',
  'Mini Católicos',
  'Coleção Infantil',
  'STL dos Anúncios',
  'Quadros em Relevo',
  'Crucifixos',
  'Chaveiros',
];

const NOTIFICATIONS = [
  {
    id: 'n1',
    title: 'Pack Premium atualizado',
    detail: 'As imagens mais procuradas em STL e 3MF foram organizadas no Drive.',
    targetModelId: 91,
  },
  {
    id: 'n2',
    title: 'Bônus Especial de Natal liberado',
    detail: 'Acesse a Biblioteca Natalina 3D completa incluída no seu plano VIP.',
    targetModelId: 1,
  },
  {
    id: 'n3',
    title: 'Coleção Porta Canetas 3MF',
    detail: 'Modelos multicolor prontos para fatiar (Freira, Padre e Coroinha).',
    targetModelId: 2,
  },
];

const FAVORITES_STORAGE_KEY = 'acervos_catolicos_favorites_v1';
const DOWNLOADED_STORAGE_KEY = 'acervos_catolicos_downloaded_v1';
const MEMBER_STORAGE_KEY = 'acervos_catolicos_member_v1';

export default function App() {
  const [lang, setLang] = useState<AppLang>(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'pt' || saved === 'en' || saved === 'es') return saved;
    } catch {
      // Ignore storage errors
    }
    return 'pt';
  });
  const t = UI_TRANSLATIONS[lang];

  const [member, setMember] = useState<MemberAccount | null>(() => {
    try {
      const raw = localStorage.getItem(MEMBER_STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as Partial<MemberAccount>;
      if (parsed && typeof parsed.name === 'string' && parsed.name.trim() && typeof parsed.email === 'string' && parsed.email.trim()) {
        return { name: parsed.name.trim(), email: parsed.email.trim() };
      }
    } catch {
      // Ignore storage errors
    }
    return null;
  });

  const [viewMode, setViewMode] = useState<ViewMode>('catalog');
  const [toolsTab, setToolsTab] = useState<MemberToolTab>('bonus');
  const [calcInitialWeight, setCalcInitialWeight] = useState<number>(160);
  const [calcInitialName, setCalcInitialName] = useState<string>('');

  const [activeCategory, setActiveCategory] = useState<CategoryName>('Início');
  const [activeSubFilter, setActiveSubFilter] = useState<SubFilterType>('Todos');
  const [formatFilter, setFormatFilter] = useState<FormatFilter>('ALL');
  const [collectionFilter, setCollectionFilter] = useState<string>('Todas');
  const [onlyNew, setOnlyNew] = useState<boolean>(false);
  const [onlyFavorites, setOnlyFavorites] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<SortOption>('recent');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [moreFiltersOpen, setMoreFiltersOpen] = useState<boolean>(false);
  const [sortMenuOpen, setSortMenuOpen] = useState<boolean>(false);
  const [notificationsOpen, setNotificationsOpen] = useState<boolean>(false);
  const [unreadNotifications, setUnreadNotifications] = useState<boolean>(true);
  const [profileOpen, setProfileOpen] = useState<boolean>(false);

  const [previewModel, setPreviewModel] = useState<SacredModel | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [favorites, setFavorites] = useState<number[]>(() => {
    try {
      const raw = localStorage.getItem(FAVORITES_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as number[]) : [];
    } catch {
      return [];
    }
  });

  const [downloadedIds, setDownloadedIds] = useState<number[]>(() => {
    try {
      const raw = localStorage.getItem(DOWNLOADED_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as number[]) : [];
    } catch {
      return [];
    }
  });

  const desktopSearchRef = useRef<HTMLInputElement>(null);
  const mainTopRef = useRef<HTMLDivElement>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2600);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [favorites]);

  useEffect(() => {
    try {
      localStorage.setItem(DOWNLOADED_STORAGE_KEY, JSON.stringify(downloadedIds));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [downloadedIds]);

  useEffect(() => {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [lang]);

  useEffect(() => {
    try {
      if (member) {
        localStorage.setItem(MEMBER_STORAGE_KEY, JSON.stringify(member));
      } else {
        localStorage.removeItem(MEMBER_STORAGE_KEY);
      }
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [member]);

  const handleLogin = useCallback((account: MemberAccount) => {
    setMember(account);
  }, []);

  const handleLogout = useCallback(() => {
    setMember(null);
    setProfileOpen(false);
    setMobileMenuOpen(false);
  }, []);

  // Ctrl+K / Cmd+K search shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setViewMode('catalog');
        desktopSearchRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Close dropdown menus on outside click
  useEffect(() => {
    const closeAllMenus = () => {
      setMoreFiltersOpen(false);
      setSortMenuOpen(false);
      setNotificationsOpen(false);
      setProfileOpen(false);
    };
    if (moreFiltersOpen || sortMenuOpen || notificationsOpen || profileOpen) {
      window.addEventListener('click', closeAllMenus);
      return () => window.removeEventListener('click', closeAllMenus);
    }
  }, [moreFiltersOpen, sortMenuOpen, notificationsOpen, profileOpen]);

  const toggleFavorite = useCallback((id: number) => {
    setFavorites((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((item) => item !== id) : [...prev, id];
      showToast(exists ? 'Removido dos favoritos.' : 'Salvo em Meus Favoritos.');
      return next;
    });
  }, [showToast]);

  const handleCopyLink = useCallback(async (model: SacredModel) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(new URL(model.href, window.location.href).href);
      } else {
        const input = document.createElement('input');
        input.value = new URL(model.href, window.location.href).href;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
      }
      showToast(`Link de "${model.title}" copiado!`);
    } catch {
      showToast('Não foi possível copiar automaticamente. Use o botão Acessar Pasta.');
    }
  }, [showToast]);

  const handleTrackDownload = useCallback((model: SacredModel) => {
    setDownloadedIds((prev) => (prev.includes(model.id) ? prev : [...prev, model.id]));
  }, []);

  const handlePreviewModel = useCallback((model: SacredModel) => {
    setPreviewModel(model);
  }, []);

  const resetAllFilters = useCallback(() => {
    setActiveCategory('Início');
    setActiveSubFilter('Todos');
    setFormatFilter('ALL');
    setCollectionFilter('Todas');
    setOnlyNew(false);
    setOnlyFavorites(false);
    setSearchQuery('');
    setSortBy('recent');
    setViewMode('catalog');
  }, []);

  const selectCategory = useCallback((cat: CategoryName) => {
    setViewMode('catalog');
    setOnlyFavorites(false);
    setActiveCategory(cat);
    setMobileMenuOpen(false);
    mainTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const openStore = useCallback(() => {
    setViewMode('store');
    setMobileMenuOpen(false);
    mainTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const openTools = useCallback((tab: MemberToolTab, weightG = 160, modelName = '') => {
    setToolsTab(tab);
    setCalcInitialWeight(weightG);
    setCalcInitialName(modelName);
    setViewMode('tools');
    setMobileMenuOpen(false);
    mainTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const deferredSearchQuery = useDeferredValue(searchQuery);
  const favoritesSet = useMemo(() => new Set(favorites), [favorites]);

  const filteredModels = useMemo(() => {
    const q = deferredSearchQuery.trim().toLowerCase();
    const list = SACRED_MODELS.filter((m) => {
      if (onlyFavorites && !favoritesSet.has(m.id)) return false;
      if (activeCategory !== 'Início' && m.category !== activeCategory) return false;
      if (activeSubFilter !== 'Todos' && m.typeFilter !== activeSubFilter) return false;
      if (formatFilter === 'STL' && !m.format.includes('STL')) return false;
      if (formatFilter === '3MF' && !m.format.includes('3MF')) return false;
      if (collectionFilter !== 'Todas' && m.collection !== collectionFilter) return false;
      if (onlyNew && !m.isNew) return false;
      if (q) {
        const hay = `${m.title} ${m.category} ${m.collection} ${m.typeFilter} ${m.format}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'downloads') {
      return [...list].sort((a, b) => b.downloadsCount - a.downloadsCount);
    }
    if (sortBy === 'az') {
      return [...list].sort((a, b) => a.title.localeCompare(b.title, 'pt-BR'));
    }
    return list;
  }, [
    onlyFavorites,
    favoritesSet,
    activeCategory,
    activeSubFilter,
    formatFilter,
    collectionFilter,
    onlyNew,
    deferredSearchQuery,
    sortBy,
  ]);

  const hasActiveFilters =
    activeCategory !== 'Início' ||
    activeSubFilter !== 'Todos' ||
    formatFilter !== 'ALL' ||
    collectionFilter !== 'Todas' ||
    onlyNew ||
    onlyFavorites ||
    searchQuery.trim() !== '';

  const sortLabel =
    sortBy === 'recent' ? t.sortRecent : sortBy === 'downloads' ? t.sortDownloads : 'A–Z';

  const renderSidebarContent = () => (
    <>
      <nav className="flex flex-col gap-1" aria-label="Categorias do acervo">
        {SIDEBAR_CATEGORIES.map((cat) => {
          const isActive = viewMode === 'catalog' && !onlyFavorites && activeCategory === cat.name;
          return (
            <button
              key={cat.name}
              type="button"
              onClick={() => selectCategory(cat.name)}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-semibold text-xs tracking-wide transition-all cursor-pointer text-left ${
                isActive
                  ? 'bg-gradient-to-r from-[rgba(231,183,101,0.22)] to-[rgba(231,183,101,0.08)] text-[#f6dd9b] border border-[rgba(231,183,101,0.3)] shadow-sm'
                  : 'text-[#a39c92] hover:bg-[#161418] hover:text-[#f6f2ea] border border-transparent'
              }`}
            >
              <span className={isActive ? 'text-[#e7b765]' : 'text-[#8e877e]'}>{cat.icon}</span>
              <span>{t.categories[cat.name] ?? cat.name}</span>
            </button>
          );
        })}
      </nav>

      <div className="border-t border-[rgba(231,183,101,0.15)] pt-4 flex flex-col gap-1">
        <button
          type="button"
          onClick={() => {
            setViewMode('catalog');
            setOnlyFavorites((prev) => !prev);
            setMobileMenuOpen(false);
          }}
          className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl font-semibold text-xs transition-all cursor-pointer text-left ${
            viewMode === 'catalog' && onlyFavorites
              ? 'bg-gradient-to-r from-[rgba(231,183,101,0.22)] to-[rgba(231,183,101,0.08)] text-[#f6dd9b] border border-[rgba(231,183,101,0.3)]'
              : 'text-[#a39c92] hover:bg-[#161418] hover:text-[#f6f2ea] border border-transparent'
          }`}
        >
          <div className="flex items-center gap-3">
            <Heart className="w-[18px] h-[18px]" />
            <span>{t.myFavorites}</span>
          </div>
          <span className="text-[0.65rem] bg-[#1f1c22] border border-[rgba(231,183,101,0.25)] text-[#f6dd9b] px-2 py-0.5 rounded-full font-bold tabular-nums">
            {favorites.length}
          </span>
        </button>

        <a
          href={DRIVE_MAIN_FOLDER_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between px-3.5 py-2.5 rounded-xl font-semibold text-xs text-[#a39c92] hover:bg-[#161418] hover:text-[#f6f2ea] transition-all"
        >
          <div className="flex items-center gap-3">
            <Download className="w-[18px] h-[18px]" />
            <span>{t.myDownloads}</span>
          </div>
          {downloadedIds.length > 0 && (
            <span className="text-[0.65rem] text-[#e7b765] font-bold tabular-nums">
              {downloadedIds.length}
            </span>
          )}
        </a>

        <button
          type="button"
          onClick={openStore}
          className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-bold text-xs transition-all cursor-pointer text-left text-[#17130c] border border-[#e7b765] hover:brightness-110"
          style={{ background: 'linear-gradient(135deg, var(--gold-lt), var(--gold), var(--gold-dp))' }}
        >
          <ShoppingBag className="w-[18px] h-[18px]" />
          <span>{t.store}</span>
          <span className="ml-auto text-[0.6rem] font-extrabold bg-[#17130c] text-[#f6dd9b] rounded-full px-2 py-0.5">
            {t.storeNew}
          </span>
        </button>

        <button
          type="button"
          onClick={() => openTools('bonus')}
          className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-semibold text-xs transition-all cursor-pointer text-left ${
            viewMode === 'tools' && toolsTab === 'bonus'
              ? 'bg-gradient-to-r from-[rgba(231,183,101,0.22)] to-[rgba(231,183,101,0.08)] text-[#f6dd9b] border border-[rgba(231,183,101,0.3)]'
              : 'text-[#a39c92] hover:bg-[#161418] hover:text-[#f6f2ea] border border-transparent'
          }`}
        >
          <Gift className="w-[18px] h-[18px]" />
          <span>{t.plansAndBonus}</span>
        </button>

        <button
          type="button"
          onClick={() => openTools('calculator')}
          className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-semibold text-xs transition-all cursor-pointer text-left ${
            viewMode === 'tools' && toolsTab === 'calculator'
              ? 'bg-gradient-to-r from-[rgba(231,183,101,0.22)] to-[rgba(231,183,101,0.08)] text-[#f6dd9b] border border-[rgba(231,183,101,0.3)]'
              : 'text-[#a39c92] hover:bg-[#161418] hover:text-[#f6f2ea] border border-transparent'
          }`}
        >
          <Calculator className="w-[18px] h-[18px]" />
          <span>{t.calculator3d}</span>
        </button>

        <button
          type="button"
          onClick={() => openTools('guides')}
          className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-semibold text-xs transition-all cursor-pointer text-left ${
            viewMode === 'tools' && toolsTab === 'guides'
              ? 'bg-gradient-to-r from-[rgba(231,183,101,0.22)] to-[rgba(231,183,101,0.08)] text-[#f6dd9b] border border-[rgba(231,183,101,0.3)]'
              : 'text-[#a39c92] hover:bg-[#161418] hover:text-[#f6f2ea] border border-transparent'
          }`}
        >
          <BookOpen className="w-[18px] h-[18px]" />
          <span>{t.practicalGuides}</span>
        </button>
      </div>

      <div className="mt-auto p-4 rounded-2xl bg-[#141217] border border-[rgba(231,183,101,0.2)]">
        <div className="flex items-start gap-2.5">
          <Sprout className="w-5 h-5 text-[#e7b765] shrink-0 mt-0.5" />
          <div>
            <h4 className="font-bold text-xs text-[#f6f2ea] leading-tight">
              {t.missionTitle}
            </h4>
            <p className="text-[0.72rem] text-[#a39c92] mt-1">{t.missionSubtitle}</p>
          </div>
        </div>
      </div>
    </>
  );

  if (!member) {
    return <LoginScreen lang={lang} onChangeLang={setLang} onLogin={handleLogin} />;
  }

  const memberInitial = member.name.charAt(0).toUpperCase() || 'M';

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-[#f6f2ea] font-jakarta antialiased flex flex-col">
      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-[#0e0e12]/95 backdrop-blur-md border-b border-[rgba(231,183,101,0.18)] px-3 sm:px-6 lg:px-8 xl:px-10 py-3 flex items-center justify-between gap-3 w-full">
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <button
            type="button"
            aria-label="Abrir Menu de Navegação"
            onClick={() => setMobileMenuOpen(true)}
            className="lg:hidden p-2 rounded-xl text-[#f6dd9b] bg-[#161418] border border-[rgba(231,183,101,0.3)] hover:border-[#e7b765] cursor-pointer"
          >
            <Menu className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={resetAllFilters}
            className="flex items-center gap-2.5 sm:gap-3 text-left cursor-pointer group"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-[rgba(231,183,101,0.2)] to-[rgba(231,183,101,0.05)] border border-[rgba(231,183,101,0.3)] flex items-center justify-center text-[#e7b765] shrink-0">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M12 2v4M10 4h4M4 22V12a8 8 0 0 1 16 0v10M9 22V15a3 3 0 0 1 6 0v7M12 9v3" />
              </svg>
            </div>
            <div>
              <h1 className="font-bold text-[0.98rem] sm:text-[1.12rem] tracking-tight text-[#f6f2ea] group-hover:text-[#f6dd9b] transition-colors leading-tight">
                Biblioteca da Fé 3D
              </h1>
              <div className="text-[0.58rem] sm:text-[0.62rem] tracking-[0.18em] sm:tracking-[0.22em] text-[#e7b765] uppercase font-bold">
                {t.tagline}
              </div>
            </div>
          </button>
        </div>

        {/* Desktop Search */}
        <div className="flex-1 max-w-2xl lg:max-w-3xl mx-2 sm:mx-6 relative hidden sm:block">
          <div className="relative flex items-center">
            <Search className="absolute left-3.5 w-4 h-4 text-[#a39c92] pointer-events-none" />
            <input
              ref={desktopSearchRef}
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setViewMode('catalog');
                setSearchQuery(e.target.value);
              }}
              placeholder={t.searchPlaceholder}
              aria-label={t.searchPlaceholder}
              className="w-full bg-[#161418] border border-[rgba(231,183,101,0.2)] rounded-xl py-2 pl-10 pr-24 text-xs sm:text-sm text-[#f6f2ea] placeholder-[#8c857b] focus:outline-none focus:border-[#e7b765] transition-all"
            />
            <div className="absolute right-3 flex items-center gap-1.5">
              {searchQuery && (
                <button
                  type="button"
                  aria-label="Limpar busca"
                  onClick={() => setSearchQuery('')}
                  className="p-1 text-[#a39c92] hover:text-[#f6f2ea] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
              <kbd className="hidden md:inline-flex items-center text-[0.65rem] font-semibold text-[#8c857b] bg-[#1f1c22] border border-[rgba(231,183,101,0.2)] px-1.5 py-0.5 rounded">
                Ctrl + K
              </kbd>
            </div>
          </div>
        </div>

        {/* Language, Notifications & Profile */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <div className="hidden md:block">
            <div
              role="group"
              aria-label="Idioma"
              className="inline-flex items-center rounded-xl bg-[#161418] border border-[rgba(231,183,101,0.25)] p-0.5 gap-0.5"
            >
              {(
                [
                  { code: 'pt' as AppLang, label: 'PT', title: 'Português' },
                  { code: 'en' as AppLang, label: 'EN', title: 'English' },
                  { code: 'es' as AppLang, label: 'ES', title: 'Español' },
                ] as const
              ).map((item) => (
                <button
                  key={item.code}
                  type="button"
                  title={item.title}
                  onClick={() => setLang(item.code)}
                  className={`rounded-lg font-bold transition-all cursor-pointer px-2 py-1 text-[0.66rem] ${
                    lang === item.code
                      ? 'bg-[#e7b765] text-[#17130c] shadow-sm'
                      : 'text-[#a39c92] hover:text-[#f6dd9b]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="relative" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              aria-label="Notificações"
              onClick={() => {
                setNotificationsOpen((prev) => !prev);
                setUnreadNotifications(false);
                setProfileOpen(false);
              }}
              className="relative p-2.5 rounded-xl bg-[#161418] border border-[rgba(231,183,101,0.2)] text-[#a39c92] hover:text-[#f6dd9b] hover:border-[#e7b765] transition-colors cursor-pointer"
            >
              <Bell className="w-[18px] h-[18px]" />
              {unreadNotifications && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#ef4444] ring-2 ring-[#161418]" />
              )}
            </button>

            {notificationsOpen && (
              <div className="absolute right-0 mt-2 w-80 bg-[#141217] border border-[rgba(231,183,101,0.3)] rounded-2xl shadow-2xl p-3 z-50">
                <div className="flex items-center justify-between px-2 pb-2 border-b border-[rgba(231,183,101,0.12)]">
                  <span className="text-xs font-bold text-[#f6dd9b]">{t.notificationsTitle}</span>
                  <span className="text-[0.65rem] text-[#a39c92]">{t.notificationsSubtitle}</span>
                </div>
                <div className="flex flex-col gap-1 mt-2">
                  {NOTIFICATIONS.map((n) => (
                    <button
                      key={n.id}
                      type="button"
                      onClick={() => {
                        const target = SACRED_MODELS.find((m) => m.id === n.targetModelId);
                        if (target) {
                          setViewMode('catalog');
                          setPreviewModel(target);
                        }
                        setNotificationsOpen(false);
                      }}
                      className="text-left p-2.5 rounded-xl hover:bg-[#1f1c22] transition-colors cursor-pointer"
                    >
                      <div className="text-xs font-bold text-[#f6f2ea]">{n.title}</div>
                      <div className="text-[0.7rem] text-[#a39c92] mt-0.5 leading-snug">{n.detail}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="relative hidden lg:block" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => {
                setProfileOpen((prev) => !prev);
                setNotificationsOpen(false);
              }}
              className="flex items-center gap-2 p-1.5 pr-2.5 sm:pr-3 rounded-xl bg-[#161418] border border-[rgba(231,183,101,0.2)] hover:border-[#e7b765] transition-all cursor-pointer"
            >
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-tr from-[#e7b765] to-[#f6dd9b] text-[#17130c] font-black flex items-center justify-center text-xs shadow-inner uppercase">
                {memberInitial}
              </div>
              <div className="text-left hidden sm:block max-w-[130px]">
                <div className="text-xs font-bold text-[#f6f2ea] leading-tight truncate">{member.name}</div>
                <div className="text-[0.65rem] text-[#e7b765] font-semibold leading-tight">{t.vipMember}</div>
              </div>
              <ChevronDown
                className={`w-3.5 h-3.5 text-[#a39c92] transition-transform ${
                  profileOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {profileOpen && (
              <div className="absolute right-0 mt-2 w-60 bg-[#141217] border border-[rgba(231,183,101,0.3)] rounded-2xl shadow-2xl p-2 z-50">
                <div className="px-3 py-2 border-b border-[rgba(231,183,101,0.12)] mb-1">
                  <div className="text-xs font-bold text-[#f6f2ea] truncate">{member.name}</div>
                  <div className="text-[0.66rem] text-[#a39c92] truncate mt-0.5">{member.email}</div>
                  <div className="text-[0.66rem] text-[#e7b765] flex items-center gap-1 mt-1">
                    <User className="w-3 h-3" />
                    <span>{t.vipLicense}</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setViewMode('catalog');
                    setOnlyFavorites(true);
                    setProfileOpen(false);
                  }}
                  className="w-full text-left px-3 py-2 rounded-xl text-xs text-[#d9d3c9] hover:bg-[#1f1c22] hover:text-[#f6dd9b] flex items-center justify-between cursor-pointer"
                >
                  <span>{t.myFavorites}</span>
                  <span className="tabular-nums text-[#e7b765] font-bold">{favorites.length}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    openTools('bonus');
                    setProfileOpen(false);
                  }}
                  className="w-full text-left px-3 py-2 rounded-xl text-xs text-[#d9d3c9] hover:bg-[#1f1c22] hover:text-[#f6dd9b] cursor-pointer"
                >
                  {t.plansAndBonus}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    openTools('calculator');
                    setProfileOpen(false);
                  }}
                  className="w-full text-left px-3 py-2 rounded-xl text-xs text-[#d9d3c9] hover:bg-[#1f1c22] hover:text-[#f6dd9b] cursor-pointer"
                >
                  {t.calculator3d}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    openTools('guides');
                    setProfileOpen(false);
                  }}
                  className="w-full text-left px-3 py-2 rounded-xl text-xs text-[#d9d3c9] hover:bg-[#1f1c22] hover:text-[#f6dd9b] cursor-pointer"
                >
                  {t.practicalGuides}
                </button>
                <div className="border-t border-[rgba(231,183,101,0.12)] mt-1 pt-1">
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full text-left px-3 py-2 rounded-xl text-xs text-[#fca5a5] hover:bg-[#ef4444]/10 flex items-center gap-2 cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>{t.logoutLabel}</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Mobile Search & Menu Strip */}
      <div className="lg:hidden px-2.5 pt-2.5 pb-2 bg-[#0e0e12] border-b border-[rgba(231,183,101,0.15)] flex items-center gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#a39c92]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setViewMode('catalog');
              setSearchQuery(e.target.value);
            }}
            placeholder={t.searchPlaceholderMobile}
            aria-label={t.searchPlaceholderMobile}
            className="w-full bg-[#161418] border border-[rgba(231,183,101,0.25)] rounded-xl py-2 pl-9 pr-8 text-xs text-[#f6f2ea] placeholder-[#8c857b] focus:outline-none focus:border-[#e7b765]"
          />
          {searchQuery && (
            <button
              type="button"
              aria-label="Limpar busca"
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#a39c92] hover:text-[#f6f2ea]"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
        <button
          type="button"
          onClick={() => setMobileMenuOpen(true)}
          className="shrink-0 flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#1f1c22] border border-[rgba(231,183,101,0.35)] text-[#f6dd9b] text-xs font-bold hover:bg-[#e7b765] hover:text-[#17130c] transition-all cursor-pointer shadow-sm"
        >
          <Menu className="w-3.5 h-3.5" />
          <span>{t.menu}</span>
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-black/75 backdrop-blur-sm flex"
          onClick={() => setMobileMenuOpen(false)}
        >
          <aside
            className="w-72 max-w-[85vw] bg-[#0e0e12] border-r border-[rgba(231,183,101,0.25)] p-5 flex flex-col gap-5 h-full overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-[rgba(231,183,101,0.15)]">
              <div className="min-w-0 pr-2">
                <div className="text-sm font-bold text-[#f6f2ea] truncate">{member.name}</div>
                <div className="text-[0.65rem] text-[#a39c92] truncate">{member.email}</div>
                <div className="text-[0.66rem] text-[#e7b765] font-semibold mt-0.5">{t.vipMember}</div>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  aria-label={t.logoutLabel}
                  title={t.logoutLabel}
                  onClick={handleLogout}
                  className="p-2 rounded-xl bg-[#161418] border border-[rgba(231,183,101,0.2)] text-[#fca5a5] hover:bg-[#ef4444]/10 cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  aria-label="Fechar menu"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 rounded-xl bg-[#161418] border border-[rgba(231,183,101,0.2)] text-[#a39c92] hover:text-[#f6f2ea]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            {renderSidebarContent()}
          </aside>
        </div>
      )}

      {/* Body Layout */}
      <div className="flex-1 flex w-full">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:flex w-64 xl:w-72 p-5 xl:p-6 flex-col gap-6 shrink-0 border-r border-[rgba(231,183,101,0.15)] bg-[#0d0c10]/50 sticky top-[73px] h-[calc(100vh-73px)] overflow-y-auto">
          {renderSidebarContent()}
        </aside>

        {/* Main Content */}
        <main
          ref={mainTopRef}
          className="flex-1 px-2.5 py-3.5 sm:px-6 lg:p-7 xl:p-8 2xl:p-10 flex flex-col gap-4 sm:gap-6 min-w-0"
        >
          {viewMode === 'store' ? (
            <StoreView lang={lang} onBack={() => setViewMode('catalog')} />
          ) : viewMode === 'tools' ? (
            <Suspense fallback={<div className="py-12 text-center text-xs text-[#a39c92]">Carregando...</div>}>
              <BonusAndToolsView
                key={`${toolsTab}-${calcInitialWeight}-${calcInitialName}`}
                initialTab={toolsTab}
                initialWeightG={calcInitialWeight}
                initialModelName={calcInitialName}
                onBackToCatalog={() => setViewMode('catalog')}
              />
            </Suspense>
          ) : (
            <>
              {/* Destaque: Método Mercado Livre e Shopee 3D */}
              <section aria-label={t.comboMakerTitle}>
                <a
                  href="https://plataforma3-d.vercel.app/metodo-ml-shopee"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-2xl bg-[#141217] border-2 border-[#e7b765] shadow-[0_0_44px_rgba(231,183,101,0.28)] hover:shadow-[0_0_60px_rgba(231,183,101,0.45)] overflow-hidden flex flex-col md:flex-row items-stretch transition-all duration-200"
                >
                  <div className="relative w-full md:w-[300px] lg:w-[330px] aspect-square shrink-0 bg-[#0a0a0c] overflow-hidden border-b md:border-b-0 md:border-r border-[rgba(231,183,101,0.18)]">
                    <img
                      src={mlShopeeBannerImg}
                      alt={t.comboMakerTitle}
                      decoding="async"
                      fetchPriority="high"
                      className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-300"
                    />
                  </div>

                  <div className="p-5 sm:p-7 flex-1 flex flex-col justify-center gap-3.5">
                    <div className="text-[0.72rem] font-semibold text-[#e7b765] tracking-wide uppercase">
                      {t.comboMakerKicker}
                    </div>
                    <h2 className="font-playfair font-bold text-2xl sm:text-3xl text-[#f6f2ea] group-hover:text-[#f6dd9b] transition-colors leading-tight">
                      {t.comboMakerTitle}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#d9d3c9] leading-relaxed max-w-2xl">
                      {t.comboMakerDesc}
                    </p>
                    <div className="pt-1">
                      <span
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold text-[#17130c] shadow-sm transition-all group-hover:brightness-110 whitespace-nowrap"
                        style={{
                          background: 'linear-gradient(135deg, var(--gold-lt), var(--gold), var(--gold-dp))',
                        }}
                      >
                        <span>{t.comboMakerCta}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </a>
              </section>

              {/* Header Section */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="font-playfair font-bold text-2xl sm:text-3xl text-[#f6f2ea] tracking-tight">
                    {onlyFavorites
                      ? t.myFavorites
                      : activeCategory === 'Início'
                        ? t.catalogTitle
                        : t.categories[activeCategory] ?? activeCategory}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#a39c92] mt-1 font-normal">
                    {t.catalogSubtitle}
                  </p>
                </div>

                <div className="flex items-center gap-3 bg-[#161418] border border-[rgba(231,183,101,0.2)] rounded-2xl px-4 py-2.5 shrink-0 self-start md:self-auto shadow-sm">
                  <div className="w-8 h-8 rounded-lg bg-[rgba(231,183,101,0.12)] border border-[rgba(231,183,101,0.25)] flex items-center justify-center text-[#e7b765]">
                    <BarChart3 className="w-[18px] h-[18px]" />
                  </div>
                  <div>
                    <div className="text-xs font-extrabold text-[#f6dd9b] leading-tight">
                      {t.filesBadgeTitle}
                    </div>
                    <div className="text-[0.68rem] text-[#a39c92] leading-tight">
                      {t.filesBadgeSubtitle}
                    </div>
                  </div>
                </div>
              </div>

              {/* Filter Bar */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-2 border-b border-[rgba(231,183,101,0.12)]">
                <div className="flex items-center gap-1.5 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
                  {SUB_FILTERS.map((tab) => {
                    const active = activeSubFilter === tab;
                    return (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setActiveSubFilter(tab)}
                        className={`text-xs font-semibold px-3.5 sm:px-4 py-2 rounded-xl transition-all cursor-pointer whitespace-nowrap ${
                          active
                            ? 'bg-[#e7b765] text-[#17130c] shadow-md font-bold'
                            : 'bg-[#161418] text-[#a39c92] hover:text-[#f6f2ea] border border-[rgba(231,183,101,0.2)]'
                        }`}
                      >
                        {t.subFilters[tab] ?? tab}
                      </button>
                    );
                  })}

                  {/* More Filters Dropdown */}
                  <div className="relative" onClick={(e) => e.stopPropagation()}>
                    <button
                      type="button"
                      onClick={() => {
                        setMoreFiltersOpen((prev) => !prev);
                        setSortMenuOpen(false);
                      }}
                      className={`text-xs font-semibold px-3.5 py-2 rounded-xl border transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                        formatFilter !== 'ALL' || collectionFilter !== 'Todas' || onlyNew
                          ? 'bg-[rgba(231,183,101,0.18)] border-[#e7b765] text-[#f6dd9b]'
                          : 'bg-[#161418] border-[rgba(231,183,101,0.2)] text-[#a39c92] hover:text-[#f6f2ea]'
                      }`}
                    >
                      <Filter className="w-3.5 h-3.5" />
                      <span>{t.moreFilters}</span>
                      <ChevronDown className="w-3 h-3" />
                    </button>

                    {moreFiltersOpen && (
                      <div className="absolute left-0 md:left-auto md:right-0 mt-2 w-64 bg-[#141217] border border-[rgba(231,183,101,0.3)] rounded-2xl shadow-2xl p-3 z-40 flex flex-col gap-3">
                        <div>
                          <div className="text-[0.68rem] font-bold text-[#e7b765] mb-1.5">
                            {t.fileFormat}
                          </div>
                          <div className="grid grid-cols-3 gap-1.5">
                            {(['ALL', 'STL', '3MF'] as FormatFilter[]).map((fmt) => (
                              <button
                                key={fmt}
                                type="button"
                                onClick={() => setFormatFilter(fmt)}
                                className={`py-1.5 rounded-lg text-xs font-semibold cursor-pointer border ${
                                  formatFilter === fmt
                                    ? 'bg-[#e7b765] text-[#17130c] border-[#e7b765] font-bold'
                                    : 'bg-[#0e0e12] text-[#a39c92] border-[rgba(231,183,101,0.15)] hover:text-[#f6f2ea]'
                                }`}
                              >
                                {fmt === 'ALL' ? t.all : fmt}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <div className="text-[0.68rem] font-bold text-[#e7b765] mb-1.5">
                            {t.specialCollection}
                          </div>
                          <div className="flex flex-col gap-1 max-h-44 overflow-y-auto">
                            {COLLECTIONS.map((col) => (
                              <button
                                key={col}
                                type="button"
                                onClick={() => setCollectionFilter(col)}
                                className={`text-left px-2.5 py-1.5 rounded-lg text-xs flex items-center justify-between cursor-pointer ${
                                  collectionFilter === col
                                    ? 'bg-[rgba(231,183,101,0.2)] text-[#f6dd9b] font-bold'
                                    : 'text-[#d9d3c9] hover:bg-[#1f1c22]'
                                }`}
                              >
                                <span>{t.collections[col] ?? col}</span>
                                {collectionFilter === col && <Check className="w-3.5 h-3.5 text-[#e7b765]" />}
                              </button>
                            ))}
                          </div>
                        </div>

                        <label className="flex items-center justify-between pt-2 border-t border-[rgba(231,183,101,0.15)] text-xs text-[#d9d3c9] cursor-pointer">
                          <span>{t.onlyNew}</span>
                          <input
                            type="checkbox"
                            checked={onlyNew}
                            onChange={(e) => setOnlyNew(e.target.checked)}
                            className="accent-[#e7b765] cursor-pointer"
                          />
                        </label>
                      </div>
                    )}
                  </div>
                </div>

                {/* Sort Dropdown */}
                <div className="relative shrink-0 self-end md:self-auto" onClick={(e) => e.stopPropagation()}>
                  <button
                    type="button"
                    onClick={() => {
                      setSortMenuOpen((prev) => !prev);
                      setMoreFiltersOpen(false);
                    }}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#161418] border border-[rgba(231,183,101,0.2)] text-xs text-[#d9d3c9] hover:text-[#f6dd9b] transition-all cursor-pointer font-medium"
                  >
                    <span>{sortLabel}</span>
                    <ChevronDown className="w-3 h-3" />
                  </button>

                  {sortMenuOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-[#141217] border border-[rgba(231,183,101,0.3)] rounded-xl shadow-2xl p-1.5 z-40">
                      {[
                        { id: 'recent' as SortOption, label: t.sortRecent },
                        { id: 'downloads' as SortOption, label: t.sortDownloads },
                        { id: 'az' as SortOption, label: t.sortAz },
                      ].map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            setSortBy(opt.id);
                            setSortMenuOpen(false);
                          }}
                          className={`w-full text-left px-3 py-2 rounded-lg text-xs flex items-center justify-between cursor-pointer ${
                            sortBy === opt.id
                              ? 'bg-[rgba(231,183,101,0.18)] text-[#f6dd9b] font-bold'
                              : 'text-[#d9d3c9] hover:bg-[#1f1c22]'
                          }`}
                        >
                          <span>{opt.label}</span>
                          {sortBy === opt.id && <Check className="w-3.5 h-3.5 text-[#e7b765]" />}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Clear Filters Action */}
              {hasActiveFilters && (
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={resetAllFilters}
                    className="text-xs font-semibold text-[#e7b765] hover:text-[#f6dd9b] underline cursor-pointer"
                  >
                    {t.clearFilters}
                  </button>
                </div>
              )}

              {/* Models Grid or Empty State */}
              {filteredModels.length === 0 ? (
                <div className="bg-[#141217] border border-[rgba(231,183,101,0.2)] rounded-2xl p-8 sm:p-12 text-center flex flex-col items-center gap-3">
                  <Search className="w-8 h-8 text-[#e7b765]" />
                  <h3 className="font-playfair font-bold text-xl text-[#f6f2ea]">
                    {t.noModelsFound}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#a39c92] max-w-md">
                    {onlyFavorites ? t.noFavoritesDesc : t.noSearchDesc}
                  </p>
                  <button
                    type="button"
                    onClick={resetAllFilters}
                    className="mt-2 px-4 py-2 rounded-xl text-xs font-extrabold text-[#17130c] cursor-pointer"
                    style={{
                      background: 'linear-gradient(135deg, var(--gold-lt), var(--gold), var(--gold-dp))',
                    }}
                  >
                    {t.viewAllModels}
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7 min-[1850px]:grid-cols-8 gap-2 sm:gap-4 xl:gap-5">
                  {filteredModels.map((model) => (
                    <ModelCard
                      key={model.id}
                      model={model}
                      lang={lang}
                      isFavorite={favoritesSet.has(model.id)}
                      onToggleFavorite={toggleFavorite}
                      onCopyLink={handleCopyLink}
                      onPreview={handlePreviewModel}
                      onTrackDownload={handleTrackDownload}
                    />
                  ))}
                </div>
              )}

              {/* Weekly Releases Banner */}
              <div className="mt-4 rounded-2xl p-4 sm:p-6 bg-gradient-to-r from-[#17151c] via-[#141217] to-[#121015] border border-[rgba(231,183,101,0.25)] flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-5 shadow-xl">
                <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 sm:gap-3.5">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-[rgba(231,183,101,0.25)] to-[rgba(231,183,101,0.06)] border border-[rgba(231,183,101,0.3)] flex items-center justify-center text-[#e7b765] shrink-0">
                    <Gift className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-xs sm:text-base text-[#f6dd9b] leading-tight">
                      {t.weeklyTitle}
                    </h4>
                    <p className="text-[0.7rem] sm:text-xs text-[#a39c92] mt-0.5">
                      {t.weeklySubtitle}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      resetAllFilters();
                      setOnlyNew(true);
                      mainTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }}
                    className="inline-flex items-center gap-1.5 sm:ml-3 font-bold text-xs bg-[#1f1c22] border border-[#e7b765] text-[#f6dd9b] px-4 py-2 rounded-xl hover:bg-[#e7b765] hover:text-[#17130c] transition-all cursor-pointer shadow-md whitespace-nowrap"
                  >
                    <span>{t.viewReleases}</span>
                    <span aria-hidden="true">→</span>
                  </button>
                </div>

                <div className="text-left md:text-right border-t md:border-t-0 md:border-l border-[rgba(231,183,101,0.18)] pt-2.5 md:pt-0 md:pl-6 w-full md:w-auto">
                  <div className="font-playfair italic text-xs sm:text-sm text-[#d9d3c9]">
                    {t.bibleQuote}
                  </div>
                  <div className="text-[0.65rem] sm:text-[0.68rem] text-[#e7b765] font-semibold mt-0.5">
                    {t.bibleRef}
                  </div>
                </div>
              </div>
            </>
          )}
        </main>
      </div>

      {/* Model Details Modal */}
      {previewModel && (
        <Suspense fallback={null}>
          <ModelModal
            model={previewModel}
            lang={lang}
            isFavorite={favoritesSet.has(previewModel.id)}
            onClose={() => setPreviewModel(null)}
            onToggleFavorite={toggleFavorite}
            onCopyLink={handleCopyLink}
            onTrackDownload={handleTrackDownload}
            onOpenCalculator={(weightG, title) => openTools('calculator', weightG, title)}
          />
        </Suspense>
      )}

      {/* Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 bg-[#1f1c22] border border-[#e7b765] text-[#f6dd9b] px-4 py-2.5 rounded-xl shadow-2xl text-xs font-semibold flex items-center gap-2"
        >
          <Check className="w-4 h-4 text-[#e7b765]" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
