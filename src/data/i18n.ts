export type AppLang = 'pt' | 'en' | 'es';

export const UI_TRANSLATIONS: Record<
  AppLang,
  {
    tagline: string;
    searchPlaceholder: string;
    searchPlaceholderMobile: string;
    menu: string;
    vipMember: string;
    vipLicense: string;
    notificationsTitle: string;
    notificationsSubtitle: string;
    myFavorites: string;
    myDownloads: string;
    plansAndBonus: string;
    store: string;
    storeNew: string;
    calculator3d: string;
    practicalGuides: string;
    missionTitle: string;
    missionSubtitle: string;
    catalogTitle: string;
    catalogSubtitle: string;
    filesBadgeTitle: string;
    filesBadgeSubtitle: string;
    moreFilters: string;
    fileFormat: string;
    all: string;
    specialCollection: string;
    onlyNew: string;
    sortRecent: string;
    sortDownloads: string;
    sortAz: string;
    showingPrefix: string;
    showingOf: string;
    showingSuffix: string;
    clearFilters: string;
    noModelsFound: string;
    noFavoritesDesc: string;
    noSearchDesc: string;
    viewAllModels: string;
    weeklyTitle: string;
    weeklySubtitle: string;
    viewReleases: string;
    bibleQuote: string;
    bibleRef: string;
    viewDetails: string;
    copyLink: string;
    accessFolder: string;
    accessFilesFolder: string;
    downloadsLabel: string;
    commercialVipLicense: string;
    slicingParams: string;
    layerHeight: string;
    infill: string;
    supports: string;
    filamentWeight: string;
    favorited: string;
    favorite: string;
    priceCalc: string;
    printMasterKicker: string;
    printMasterTitle: string;
    printMasterDesc: string;
    printMasterCta: string;
    financeDashKicker: string;
    financeDashTitle: string;
    financeDashDesc: string;
    financeDashCta: string;
    modelaAiKicker: string;
    modelaAiTitle: string;
    modelaAiDesc: string;
    modelaAiCta: string;
    comboMakerKicker: string;
    comboMakerTitle: string;
    comboMakerDesc: string;
    comboMakerCta: string;
    loginBadge: string;
    loginTitle: string;
    loginSubtitle: string;
    loginNameLabel: string;
    loginNamePlaceholder: string;
    loginEmailLabel: string;
    loginEmailPlaceholder: string;
    loginSubmit: string;
    loginErrorName: string;
    loginErrorEmail: string;
    loginFooter: string;
    logoutLabel: string;
    categories: Record<string, string>;
    subFilters: Record<string, string>;
    collections: Record<string, string>;
  }
> = {
  pt: {
    tagline: 'Arte que aproxima do divino',
    searchPlaceholder: 'Buscar modelos, santos, categorias...',
    searchPlaceholderMobile: 'Buscar santos, modelos, crucifixos...',
    menu: 'Menu',
    vipMember: 'Membro VIP',
    vipLicense: 'Licença Vitalícia VIP Ativa',
    notificationsTitle: 'Novidades do Acervo',
    notificationsSubtitle: 'Atualizado semanalmente',
    myFavorites: 'Meus Favoritos',
    myDownloads: 'Meus Downloads',
    plansAndBonus: 'Planos e Bônus',
    store: 'Loja',
    storeNew: 'NOVO',
    calculator3d: 'Calculadora 3D',
    practicalGuides: 'Guias Práticos',
    missionTitle: 'Mais que arquivos, uma missão.',
    missionSubtitle: 'Download. Imprima. Evangelize.',
    catalogTitle: 'Biblioteca por categorias',
    catalogSubtitle: 'Centenas de modelos 3D para imprimir e levar a sua fé mais longe.',
    filesBadgeTitle: 'Mais de 500 arquivos',
    filesBadgeSubtitle: 'Novos modelos toda semana',
    moreFilters: 'Mais filtros',
    fileFormat: 'Formato do Arquivo',
    all: 'Todos',
    specialCollection: 'Coleção Especial',
    onlyNew: 'Apenas lançamentos',
    sortRecent: 'Mais recentes',
    sortDownloads: 'Mais baixados',
    sortAz: 'Ordem alfabética (A–Z)',
    showingPrefix: 'Exibindo',
    showingOf: 'de',
    showingSuffix: 'pastas do acervo',
    clearFilters: 'Limpar filtros',
    noModelsFound: 'Nenhum modelo encontrado',
    noFavoritesDesc:
      'Você ainda não marcou nenhum modelo como favorito. Clique no coração de qualquer peça para salvá-la aqui.',
    noSearchDesc:
      'Tente ajustar sua busca ou limpar os filtros selecionados para visualizar todo o acervo.',
    viewAllModels: 'Ver todos os modelos',
    weeklyTitle: 'Novos modelos toda semana',
    weeklySubtitle: 'Amplie sua coleção e continue espalhando a fé 3D.',
    viewReleases: 'Ver lançamentos',
    bibleQuote: '“Tudo o que fizerem, façam com amor.”',
    bibleRef: '1 Coríntios 16,14',
    viewDetails: 'Ver detalhes',
    copyLink: 'Copiar link',
    accessFolder: 'Acessar Pasta',
    accessFilesFolder: 'Acessar Pasta de Arquivos',
    downloadsLabel: 'downloads',
    commercialVipLicense: 'Licença Comercial VIP inclusa',
    slicingParams: 'Parâmetros sugeridos de fatiamento',
    layerHeight: 'Altura de Camada',
    infill: 'Preenchimento',
    supports: 'Suportes',
    filamentWeight: 'Filamento / Peso Base',
    favorited: 'Favoritado',
    favorite: 'Favoritar',
    priceCalc: 'Precificar',
    printMasterKicker: 'Plataforma Complementar · Acesso Exclusivo',
    printMasterTitle: 'PrintMaster 3D',
    printMasterDesc:
      'O PrintMaster 3D é uma plataforma inteligente que ajuda você a configurar sua impressora 3D com mais facilidade. Consulte temperaturas, filamentos, suportes e perfis de impressão, resolva falhas e evite desperdícios para produzir peças com mais qualidade e precisão!',
    printMasterCta: 'Acessar PrintMaster 3D',
    financeDashKicker: 'Gestão & Lucro · Acesso Exclusivo',
    financeDashTitle: 'Dashboard Financeiro 3D',
    financeDashDesc: 'Dashboard Financeiro 3D – Venda Mais e Lucre com Inteligência!',
    financeDashCta: 'Acessar Dashboard Financeiro',
    modelaAiKicker: 'Personalização IA · Acesso Exclusivo',
    modelaAiTitle: 'ModelaAI 3D – Personalizador Inteligente',
    modelaAiDesc:
      'Aplicativo para personalizar modelos com nomes, textos, medidas e detalhes, gerando arquivos prontos para preparar a impressão.',
    modelaAiCta: 'Acessar ModelaAI 3D',
    comboMakerKicker: 'Novo · Mais vendido',
    comboMakerTitle: 'Método Mercado Livre e Shopee 3D',
    comboMakerDesc: 'Aprenda a vender suas peças impressas em 3D todos os dias: escolha o produto certo, calcule o preço com lucro e crie anúncios que vendem. 24 videoaulas + calculadora. 12x de R$ 19,78 ou R$ 197 à vista.',
    comboMakerCta: 'Quero vender todos os dias',
    loginBadge: 'Acesso de Membro VIP',
    loginTitle: 'Entrar no Acervo',
    loginSubtitle: 'Informe seu nome e e-mail para liberar o acesso completo à área de membros.',
    loginNameLabel: 'Seu nome',
    loginNamePlaceholder: 'Digite seu nome completo',
    loginEmailLabel: 'Seu e-mail',
    loginEmailPlaceholder: 'seuemail@exemplo.com',
    loginSubmit: 'Acessar Área de Membros',
    loginErrorName: 'Por favor, informe seu nome para continuar.',
    loginErrorEmail: 'Por favor, informe um e-mail válido.',
    loginFooter: 'Acervos Católicos 3D · Acesso seguro ao seu acervo vitalício',
    logoutLabel: 'Sair da conta',
    categories: {
      Início: 'Início',
      'Jesus Cristo': 'Jesus Cristo',
      'Nossa Senhora': 'Nossa Senhora',
      Santos: 'Santos',
      Crucifixos: 'Crucifixos',
      'São Miguel': 'São Miguel',
      Presépios: 'Presépios',
      Terços: 'Terços',
      Oratórios: 'Oratórios',
    },
    subFilters: {
      Todos: 'Todos',
      Estátuas: 'Estátuas',
      Bustos: 'Bustos',
      Miniaturas: 'Miniaturas',
      Decoração: 'Decoração',
      Utilitários: 'Utilitários',
      Presépios: 'Presépios',
    },
    collections: {
      Todas: 'Todas',
      'Bônus & Packs': 'Bônus & Packs',
      'Porta Canetas': 'Porta Canetas',
      'Mini Católicos': 'Mini Católicos',
      'Coleção Infantil': 'Coleção Infantil',
      'STL dos Anúncios': 'STL dos Anúncios',
      'Quadros em Relevo': 'Quadros em Relevo',
      Crucifixos: 'Crucifixos',
      Chaveiros: 'Chaveiros',
    },
  },
  en: {
    tagline: 'Art that brings you closer to the divine',
    searchPlaceholder: 'Search models, saints, categories...',
    searchPlaceholderMobile: 'Search saints, models, crucifixes...',
    menu: 'Menu',
    vipMember: 'VIP Member',
    vipLicense: 'Lifetime VIP License Active',
    notificationsTitle: 'Library Updates',
    notificationsSubtitle: 'Updated weekly',
    myFavorites: 'My Favorites',
    myDownloads: 'My Downloads',
    plansAndBonus: 'Plans & Bonuses',
    store: 'Store',
    storeNew: 'NEW',
    calculator3d: '3D Calculator',
    practicalGuides: 'Practical Guides',
    missionTitle: 'More than files, a mission.',
    missionSubtitle: 'Download. Print. Evangelize.',
    catalogTitle: 'Library by categories',
    catalogSubtitle: 'Hundreds of 3D models to print and carry your faith further.',
    filesBadgeTitle: '500+ files included',
    filesBadgeSubtitle: 'New models every week',
    moreFilters: 'More filters',
    fileFormat: 'File Format',
    all: 'All',
    specialCollection: 'Special Collection',
    onlyNew: 'New releases only',
    sortRecent: 'Most recent',
    sortDownloads: 'Most downloaded',
    sortAz: 'Alphabetical (A–Z)',
    showingPrefix: 'Showing',
    showingOf: 'of',
    showingSuffix: 'library folders',
    clearFilters: 'Clear filters',
    noModelsFound: 'No models found',
    noFavoritesDesc:
      'You have not marked any model as a favorite yet. Click the heart on any piece to save it here.',
    noSearchDesc:
      'Try adjusting your search or clearing the selected filters to view the entire library.',
    viewAllModels: 'View all models',
    weeklyTitle: 'New models every week',
    weeklySubtitle: 'Expand your collection and keep spreading 3D faith.',
    viewReleases: 'View releases',
    bibleQuote: '“Do everything in love.”',
    bibleRef: '1 Corinthians 16:14',
    viewDetails: 'View details',
    copyLink: 'Copy link',
    accessFolder: 'Open Folder',
    accessFilesFolder: 'Open Files Folder',
    downloadsLabel: 'downloads',
    commercialVipLicense: 'VIP Commercial License included',
    slicingParams: 'Suggested slicing parameters',
    layerHeight: 'Layer Height',
    infill: 'Infill',
    supports: 'Supports',
    filamentWeight: 'Filament / Base Weight',
    favorited: 'Favorited',
    favorite: 'Favorite',
    priceCalc: 'Pricing',
    printMasterKicker: 'Companion Platform · Exclusive Access',
    printMasterTitle: 'PrintMaster 3D',
    printMasterDesc:
      'PrintMaster 3D is a smart platform that helps you configure your 3D printer more easily. Check temperatures, filaments, supports, and print profiles, troubleshoot failures, and avoid waste to produce parts with higher quality and precision!',
    printMasterCta: 'Access PrintMaster 3D',
    financeDashKicker: 'Management & Profit · Exclusive Access',
    financeDashTitle: '3D Financial Dashboard',
    financeDashDesc: '3D Financial Dashboard – Sell More and Profit Intelligently!',
    financeDashCta: 'Open Financial Dashboard',
    modelaAiKicker: 'AI Customization · Exclusive Access',
    modelaAiTitle: 'ModelaAI 3D – Smart Customizer',
    modelaAiDesc:
      'App to customize models with names, texts, dimensions, and details, generating files ready to prepare for 3D printing.',
    modelaAiCta: 'Access ModelaAI 3D',
    comboMakerKicker: 'New · Best seller',
    comboMakerTitle: 'Mercado Livre & Shopee 3D Method',
    comboMakerDesc: 'Learn to sell your 3D printed parts every day: pick the right product, price it for profit and create listings that sell. 24 video lessons + calculator. 12x of R$ 19.78 or R$ 197 upfront.',
    comboMakerCta: 'I want to sell every day',
    loginBadge: 'VIP Member Access',
    loginTitle: 'Access Library',
    loginSubtitle: 'Enter your name and email to unlock full access to the members area.',
    loginNameLabel: 'Your name',
    loginNamePlaceholder: 'Enter your full name',
    loginEmailLabel: 'Your email',
    loginEmailPlaceholder: 'youremail@example.com',
    loginSubmit: 'Enter Members Area',
    loginErrorName: 'Please enter your name to continue.',
    loginErrorEmail: 'Please enter a valid email address.',
    loginFooter: 'Catholic 3D Archives · Secure access to your lifetime library',
    logoutLabel: 'Sign out',
    categories: {
      Início: 'Home',
      'Jesus Cristo': 'Jesus Christ',
      'Nossa Senhora': 'Our Lady',
      Santos: 'Saints',
      Crucifixos: 'Crucifixes',
      'São Miguel': 'St. Michael',
      Presépios: 'Nativity Sets',
      Terços: 'Rosaries',
      Oratórios: 'Oratories',
    },
    subFilters: {
      Todos: 'All',
      Estátuas: 'Statues',
      Bustos: 'Busts',
      Miniaturas: 'Miniatures',
      Decoração: 'Decor',
      Utilitários: 'Utilities',
      Presépios: 'Nativity',
    },
    collections: {
      Todas: 'All',
      'Bônus & Packs': 'Bonuses & Packs',
      'Porta Canetas': 'Pen Holders',
      'Mini Católicos': 'Mini Catholics',
      'Coleção Infantil': 'Kids Collection',
      'STL dos Anúncios': 'Featured Ad STLs',
      'Quadros em Relevo': 'Relief Frames',
      Crucifixos: 'Crucifixes',
      Chaveiros: 'Keychains',
    },
  },
  es: {
    tagline: 'Arte que acerca a lo divino',
    searchPlaceholder: 'Buscar modelos, santos, categorías...',
    searchPlaceholderMobile: 'Buscar santos, modelos, crucifijos...',
    menu: 'Menú',
    vipMember: 'Miembro VIP',
    vipLicense: 'Licencia Vitalicia VIP Activa',
    notificationsTitle: 'Novedades del Acervo',
    notificationsSubtitle: 'Actualizado semanalmente',
    myFavorites: 'Mis Favoritos',
    myDownloads: 'Mis Descargas',
    plansAndBonus: 'Planes y Bonos',
    store: 'Tienda',
    storeNew: 'NUEVO',
    calculator3d: 'Calculadora 3D',
    practicalGuides: 'Guías Prácticas',
    missionTitle: 'Más que archivos, una misión.',
    missionSubtitle: 'Descarga. Imprime. Evangeliza.',
    catalogTitle: 'Biblioteca por categorías',
    catalogSubtitle: 'Cientos de modelos 3D para imprimir y llevar tu fe más lejos.',
    filesBadgeTitle: 'Más de 500 archivos',
    filesBadgeSubtitle: 'Nuevos modelos cada semana',
    moreFilters: 'Más filtros',
    fileFormat: 'Formato de Archivo',
    all: 'Todos',
    specialCollection: 'Colección Especial',
    onlyNew: 'Solo lanzamientos',
    sortRecent: 'Más recientes',
    sortDownloads: 'Más descargados',
    sortAz: 'Orden alfabético (A–Z)',
    showingPrefix: 'Mostrando',
    showingOf: 'de',
    showingSuffix: 'carpetas del acervo',
    clearFilters: 'Limpiar filtros',
    noModelsFound: 'Ningún modelo encontrado',
    noFavoritesDesc:
      'Aún no has marcado ningún modelo como favorito. Haz clic en el corazón de cualquier pieza para guardarla aquí.',
    noSearchDesc:
      'Intenta ajustar tu búsqueda o limpiar los filtros seleccionados para ver toda la colección.',
    viewAllModels: 'Ver todos los modelos',
    weeklyTitle: 'Nuevos modelos cada semana',
    weeklySubtitle: 'Amplía tu colección y sigue compartiendo la fe en 3D.',
    viewReleases: 'Ver lanzamientos',
    bibleQuote: '“Hagan todo con amor.”',
    bibleRef: '1 Corintios 16,14',
    viewDetails: 'Ver detalles',
    copyLink: 'Copiar enlace',
    accessFolder: 'Abrir Carpeta',
    accessFilesFolder: 'Abrir Carpeta de Archivos',
    downloadsLabel: 'descargas',
    commercialVipLicense: 'Licencia Comercial VIP incluida',
    slicingParams: 'Parámetros sugeridos de laminado',
    layerHeight: 'Altura de Capa',
    infill: 'Relleno',
    supports: 'Soportes',
    filamentWeight: 'Filamento / Peso Base',
    favorited: 'En favoritos',
    favorite: 'Favorito',
    priceCalc: 'Calcular Precio',
    printMasterKicker: 'Plataforma Complementaria · Acceso Exclusivo',
    printMasterTitle: 'PrintMaster 3D',
    printMasterDesc:
      'PrintMaster 3D es una plataforma inteligente que te ayuda a configurar tu impresora 3D con mayor facilidad. ¡Consulta temperaturas, filamentos, soportes y perfiles de impresión, resuelve fallos y evita desperdicios para producir piezas con más calidad y precisión!',
    printMasterCta: 'Acceder a PrintMaster 3D',
    financeDashKicker: 'Gestión y Lucro · Acceso Exclusivo',
    financeDashTitle: 'Dashboard Financiero 3D',
    financeDashDesc: '¡Dashboard Financiero 3D – Vende Más y Gana con Inteligencia!',
    financeDashCta: 'Acceder al Dashboard Financiero',
    modelaAiKicker: 'Personalización IA · Acceso Exclusivo',
    modelaAiTitle: 'ModelaAI 3D – Personalizador Inteligente',
    modelaAiDesc:
      'Aplicación para personalizar modelos con nombres, textos, medidas y detalles, generando archivos listos para preparar la impresión.',
    modelaAiCta: 'Acceder a ModelaAI 3D',
    comboMakerKicker: 'Nuevo · Más vendido',
    comboMakerTitle: 'Método Mercado Libre y Shopee 3D',
    comboMakerDesc: 'Aprende a vender tus piezas impresas en 3D todos los días: elige el producto correcto, calcula el precio con ganancia y crea anuncios que venden. 24 videoclases + calculadora. 12x de R$ 19,78 o R$ 197 al contado.',
    comboMakerCta: 'Quiero vender todos los días',
    loginBadge: 'Acceso de Miembro VIP',
    loginTitle: 'Entrar al Acervo',
    loginSubtitle: 'Ingresa tu nombre y correo electrónico para desbloquear el área de miembros.',
    loginNameLabel: 'Tu nombre',
    loginNamePlaceholder: 'Escribe tu nombre completo',
    loginEmailLabel: 'Tu correo electrónico',
    loginEmailPlaceholder: 'tucorreo@ejemplo.com',
    loginSubmit: 'Acceder al Área de Miembros',
    loginErrorName: 'Por favor, ingresa tu nombre para continuar.',
    loginErrorEmail: 'Por favor, ingresa un correo electrónico válido.',
    loginFooter: 'Acervos Católicos 3D · Acceso seguro a tu biblioteca vitalicia',
    logoutLabel: 'Cerrar sesión',
    categories: {
      Início: 'Inicio',
      'Jesus Cristo': 'Jesucristo',
      'Nossa Senhora': 'Nuestra Señora',
      Santos: 'Santos',
      Crucifixos: 'Crucifijos',
      'São Miguel': 'San Miguel',
      Presépios: 'Pesebres',
      Terços: 'Rosarios',
      Oratórios: 'Oratorios',
    },
    subFilters: {
      Todos: 'Todos',
      Estátuas: 'Estatuas',
      Bustos: 'Bustos',
      Miniaturas: 'Miniaturas',
      Decoração: 'Decoración',
      Utilitários: 'Utilitarios',
      Presépios: 'Pesebres',
    },
    collections: {
      Todas: 'Todas',
      'Bônus & Packs': 'Bonos y Packs',
      'Porta Canetas': 'Portalápices',
      'Mini Católicos': 'Mini Católicos',
      'Coleção Infantil': 'Colección Infantil',
      'STL dos Anúncios': 'STL de los Anuncios',
      'Quadros em Relevo': 'Cuadros en Relieve',
      Crucifixos: 'Crucifijos',
      Chaveiros: 'Llaveros',
    },
  },
};
