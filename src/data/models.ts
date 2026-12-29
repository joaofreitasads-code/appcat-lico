import { PEN_HOLDERS } from './penHolders';
import { DRIVE_MODELS } from './driveModels';
export type CategoryName =
  | "Início"
  | "Jesus Cristo"
  | "Nossa Senhora"
  | "Santos"
  | "Crucifixos"
  | "São Miguel"
  | "Presépios"
  | "Terços"
  | "Oratórios";

export type SubFilterType =
  | "Todos"
  | "Estátuas"
  | "Bustos"
  | "Miniaturas"
  | "Decoração"
  | "Utilitários"
  | "Presépios";

export interface PrintSpec {
  layerHeight: string;
  infill: string;
  supports: string;
  material: string;
  estimatedWeightG: number;
}

export interface SacredModel {
  id: number;
  title: string;
  category: Exclude<CategoryName, "Início">;
  format: string;
  downloads: string;
  downloadsCount: number;
  href: string;
  typeFilter: Exclude<SubFilterType, "Todos">;
  collection: string;
  isNew: boolean;
  printSpec?: PrintSpec;
}

export const DRIVE_MAIN_FOLDER_URL =
  "https://drive.google.com/drive/folders/1PQ5X61ucA9KHJlf4yI2GihMmrfUOg_WL";

const BASE_MODELS: SacredModel[] = [
  {
    "id": 103,
    "title": "Mini Católicos de Natal — Menino Jesus no Presépio",
    "category": "Presépios",
    "format": "STL / 3MF",
    "downloads": "16,8 mil",
    "downloadsCount": 16800,
    "href": "https://drive.google.com/drive/folders/1-yUh1ijz_gSQuXq-0yHFTyJfC44TKFqO",
    "typeFilter": "Miniaturas",
    "collection": "Mini Católicos",
    "isNew": true,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "12% - 15%",
      "supports": "Suporte em Árvore",
      "material": "PLA Fosco / Resina",
      "estimatedWeightG": 80
    }
  },
  {
    "id": 104,
    "title": "Mini Católicos de Natal — Jesus",
    "category": "Jesus Cristo",
    "format": "STL / 3MF",
    "downloads": "18,4 mil",
    "downloadsCount": 18400,
    "href": "https://drive.google.com/drive/folders/1ydmH1mPqqd1l2IreYb8_z1gHbCxamnKu",
    "typeFilter": "Miniaturas",
    "collection": "Mini Católicos",
    "isNew": true,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "12% - 15%",
      "supports": "Suporte em Árvore",
      "material": "PLA Fosco / Resina",
      "estimatedWeightG": 85
    }
  },
  {
    "id": 105,
    "title": "Mini Católicos de Natal — São Padre Pio",
    "category": "Santos",
    "format": "STL / 3MF",
    "downloads": "15,1 mil",
    "downloadsCount": 15100,
    "href": "https://drive.google.com/drive/folders/1C3YDaI6IPPUL5MbVz5-BazWPMjnzRxsr",
    "typeFilter": "Miniaturas",
    "collection": "Mini Católicos",
    "isNew": true,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "12% - 15%",
      "supports": "Suporte em Árvore",
      "material": "PLA Fosco / Resina",
      "estimatedWeightG": 85
    }
  },
  {
    "id": 106,
    "title": "Mini Católicos de Natal — São Jorge",
    "category": "Santos",
    "format": "STL / 3MF",
    "downloads": "14,7 mil",
    "downloadsCount": 14700,
    "href": "https://drive.google.com/drive/folders/1VsGFXIQLbmpU-2P0KxN3lBZeMl6rLzUh",
    "typeFilter": "Miniaturas",
    "collection": "Mini Católicos",
    "isNew": true,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "12% - 15%",
      "supports": "Suporte em Árvore",
      "material": "PLA Fosco / Resina",
      "estimatedWeightG": 90
    }
  },
  {
    "id": 107,
    "title": "Mini Católicos de Natal — São Tarcísio",
    "category": "Santos",
    "format": "STL / 3MF",
    "downloads": "13,4 mil",
    "downloadsCount": 13400,
    "href": "https://drive.google.com/drive/folders/17uzm-0ay6cG5PQAyvxk9H5KoM2GOxmy-",
    "typeFilter": "Miniaturas",
    "collection": "Mini Católicos",
    "isNew": true,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "12% - 15%",
      "supports": "Suporte em Árvore",
      "material": "PLA Fosco / Resina",
      "estimatedWeightG": 85
    }
  },
  {
    "id": 108,
    "title": "Mini Católicos de Natal — São José",
    "category": "Santos",
    "format": "STL / 3MF",
    "downloads": "16,3 mil",
    "downloadsCount": 16300,
    "href": "https://drive.google.com/drive/folders/16TfY86j4czcWMBZbNKNw0nbXEQz0Pd0o",
    "typeFilter": "Miniaturas",
    "collection": "Mini Católicos",
    "isNew": true,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "12% - 15%",
      "supports": "Suporte em Árvore",
      "material": "PLA Fosco / Resina",
      "estimatedWeightG": 85
    }
  },
  {
    "id": 109,
    "title": "Mini Católicos de Natal — Nossa Senhora Aparecida",
    "category": "Nossa Senhora",
    "format": "STL / 3MF",
    "downloads": "20,1 mil",
    "downloadsCount": 20100,
    "href": "https://drive.google.com/drive/folders/19_RqOTNqa25pv41Rrmsssm8NW5F0IcS0",
    "typeFilter": "Miniaturas",
    "collection": "Mini Católicos",
    "isNew": true,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "12% - 15%",
      "supports": "Suporte em Árvore",
      "material": "PLA Fosco / Resina",
      "estimatedWeightG": 85
    }
  },
  {
    "id": 110,
    "title": "Mini Católicos de Natal — Nossa Senhora",
    "category": "Nossa Senhora",
    "format": "STL / 3MF",
    "downloads": "17,9 mil",
    "downloadsCount": 17900,
    "href": "https://drive.google.com/drive/folders/12Ayfi8oEXthCZswaGTlAQwIwPtVaQCmv",
    "typeFilter": "Miniaturas",
    "collection": "Mini Católicos",
    "isNew": true,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "12% - 15%",
      "supports": "Suporte em Árvore",
      "material": "PLA Fosco / Resina",
      "estimatedWeightG": 85
    }
  },
  {
    "id": 111,
    "title": "Mini Católicos de Natal — Padre Natalino",
    "category": "Santos",
    "format": "STL / 3MF",
    "downloads": "12,9 mil",
    "downloadsCount": 12900,
    "href": "https://drive.google.com/drive/folders/17uzm-0ay6cG5PQAyvxk9H5KoM2GOxmy-",
    "typeFilter": "Miniaturas",
    "collection": "Mini Católicos",
    "isNew": true,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "12% - 15%",
      "supports": "Suporte em Árvore",
      "material": "PLA Fosco / Resina",
      "estimatedWeightG": 85
    }
  },
  {
    "id": 112,
    "title": "Mini Católicos de Natal — Santa Rita de Cássia",
    "category": "Santos",
    "format": "STL / 3MF",
    "downloads": "15,8 mil",
    "downloadsCount": 15800,
    "href": "https://drive.google.com/drive/folders/1qMWwKBSqazmItzWQXEGI_y6yK_W5TL0-",
    "typeFilter": "Miniaturas",
    "collection": "Mini Católicos",
    "isNew": true,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "12% - 15%",
      "supports": "Suporte em Árvore",
      "material": "PLA Fosco / Resina",
      "estimatedWeightG": 85
    }
  },
  {
    "id": 113,
    "title": "Mini Católicos de Natal — Santa Dulce dos Pobres",
    "category": "Santos",
    "format": "STL / 3MF",
    "downloads": "16,5 mil",
    "downloadsCount": 16500,
    "href": "https://drive.google.com/drive/folders/1V5dETPrQvGHcsZcsbUBkuRw6-eGZU3dX",
    "typeFilter": "Miniaturas",
    "collection": "Mini Católicos",
    "isNew": true,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "12% - 15%",
      "supports": "Suporte em Árvore",
      "material": "PLA Fosco / Resina",
      "estimatedWeightG": 85
    }
  },
  {
    "id": 114,
    "title": "Mini Católicos de Natal — Santa Teresinha",
    "category": "Santos",
    "format": "STL / 3MF",
    "downloads": "17,2 mil",
    "downloadsCount": 17200,
    "href": "https://drive.google.com/drive/folders/1X1W79CSCB4MGXs9dDWE0N-vVM24zkA7s",
    "typeFilter": "Miniaturas",
    "collection": "Mini Católicos",
    "isNew": true,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "12% - 15%",
      "supports": "Suporte em Árvore",
      "material": "PLA Fosco / Resina",
      "estimatedWeightG": 85
    }
  },
  {
    "id": 115,
    "title": "Mini Católicos de Natal — Santo Antônio",
    "category": "Santos",
    "format": "STL / 3MF",
    "downloads": "16,4 mil",
    "downloadsCount": 16400,
    "href": "https://drive.google.com/drive/folders/1jh954on1QaZBd3oUApBk4WTGZLhX70f_",
    "typeFilter": "Miniaturas",
    "collection": "Mini Católicos",
    "isNew": true,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "12% - 15%",
      "supports": "Suporte em Árvore",
      "material": "PLA Fosco / Resina",
      "estimatedWeightG": 85
    }
  },
  {
    "id": 116,
    "title": "Mini Católicos de Natal — São Bento",
    "category": "Santos",
    "format": "STL / 3MF",
    "downloads": "17,6 mil",
    "downloadsCount": 17600,
    "href": "https://drive.google.com/drive/folders/1vh6fEczOcf_2KVeQjYVOcd8cw-tR9vv4",
    "typeFilter": "Miniaturas",
    "collection": "Mini Católicos",
    "isNew": true,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "12% - 15%",
      "supports": "Suporte em Árvore",
      "material": "PLA Fosco / Resina",
      "estimatedWeightG": 85
    }
  },
  {
    "id": 117,
    "title": "Mini Católicos de Natal — São Nicolau",
    "category": "Santos",
    "format": "STL / 3MF",
    "downloads": "14,9 mil",
    "downloadsCount": 14900,
    "href": "https://drive.google.com/drive/folders/17uzm-0ay6cG5PQAyvxk9H5KoM2GOxmy-",
    "typeFilter": "Miniaturas",
    "collection": "Mini Católicos",
    "isNew": true,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "12% - 15%",
      "supports": "Suporte em Árvore",
      "material": "PLA Fosco / Resina",
      "estimatedWeightG": 90
    }
  },
  {
    "id": 118,
    "title": "Mini Católicos de Natal — São Pedro",
    "category": "Santos",
    "format": "STL / 3MF",
    "downloads": "15,5 mil",
    "downloadsCount": 15500,
    "href": "https://drive.google.com/drive/folders/17uzm-0ay6cG5PQAyvxk9H5KoM2GOxmy-",
    "typeFilter": "Miniaturas",
    "collection": "Mini Católicos",
    "isNew": true,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "12% - 15%",
      "supports": "Suporte em Árvore",
      "material": "PLA Fosco / Resina",
      "estimatedWeightG": 85
    }
  },
  {
    "id": 119,
    "title": "Mini Católicos de Natal — São Miguel Arcanjo",
    "category": "São Miguel",
    "format": "STL / 3MF",
    "downloads": "18,2 mil",
    "downloadsCount": 18200,
    "href": "https://drive.google.com/drive/folders/1rzHQ07VnAuycxiJxOq1QvctS8bwsxk3H",
    "typeFilter": "Miniaturas",
    "collection": "Mini Católicos",
    "isNew": true,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "12% - 15%",
      "supports": "Suporte em Árvore",
      "material": "PLA Fosco / Resina",
      "estimatedWeightG": 90
    }
  },
  {
    "id": 120,
    "title": "Mini Católicos de Natal — São João",
    "category": "Santos",
    "format": "STL / 3MF",
    "downloads": "14,3 mil",
    "downloadsCount": 14300,
    "href": "https://drive.google.com/drive/folders/17uzm-0ay6cG5PQAyvxk9H5KoM2GOxmy-",
    "typeFilter": "Miniaturas",
    "collection": "Mini Católicos",
    "isNew": true,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "12% - 15%",
      "supports": "Suporte em Árvore",
      "material": "PLA Fosco / Resina",
      "estimatedWeightG": 85
    }
  },
  {
    "id": 121,
    "title": "Mini Católicos de Natal — Padre Pio (Com Lanterna)",
    "category": "Santos",
    "format": "STL / 3MF",
    "downloads": "15,6 mil",
    "downloadsCount": 15600,
    "href": "https://drive.google.com/drive/folders/1C3YDaI6IPPUL5MbVz5-BazWPMjnzRxsr",
    "typeFilter": "Miniaturas",
    "collection": "Mini Católicos",
    "isNew": true,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "12% - 15%",
      "supports": "Suporte em Árvore",
      "material": "PLA Fosco / Resina",
      "estimatedWeightG": 85
    }
  },
  {
    "id": 92,
    "title": "Mini Católicos — São José com Menino Jesus",
    "category": "Santos",
    "format": "STL / 3MF",
    "downloads": "14,8 mil",
    "downloadsCount": 14800,
    "href": "https://drive.google.com/drive/folders/16TfY86j4czcWMBZbNKNw0nbXEQz0Pd0o",
    "typeFilter": "Miniaturas",
    "collection": "Mini Católicos",
    "isNew": true,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "12% - 15%",
      "supports": "Suporte em Árvore",
      "material": "PLA Fosco / Resina",
      "estimatedWeightG": 85
    }
  },
  {
    "id": 93,
    "title": "Mini Católicos — São Padre Pio (Sentado)",
    "category": "Santos",
    "format": "STL / 3MF",
    "downloads": "13,9 mil",
    "downloadsCount": 13900,
    "href": "https://drive.google.com/drive/folders/1C3YDaI6IPPUL5MbVz5-BazWPMjnzRxsr",
    "typeFilter": "Miniaturas",
    "collection": "Mini Católicos",
    "isNew": true,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "12% - 15%",
      "supports": "Suporte em Árvore",
      "material": "PLA Fosco / Resina",
      "estimatedWeightG": 85
    }
  },
  {
    "id": 94,
    "title": "Mini Católicos — São Miguel Arcanjo",
    "category": "São Miguel",
    "format": "STL / 3MF",
    "downloads": "16,2 mil",
    "downloadsCount": 16200,
    "href": "https://drive.google.com/drive/folders/1rzHQ07VnAuycxiJxOq1QvctS8bwsxk3H",
    "typeFilter": "Miniaturas",
    "collection": "Mini Católicos",
    "isNew": true,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "12% - 15%",
      "supports": "Suporte em Árvore",
      "material": "PLA Fosco / Resina",
      "estimatedWeightG": 90
    }
  },
  {
    "id": 95,
    "title": "Mini Católicos — Sagrado Coração de Jesus",
    "category": "Jesus Cristo",
    "format": "STL / 3MF",
    "downloads": "17,5 mil",
    "downloadsCount": 17500,
    "href": "https://drive.google.com/drive/folders/1ydmH1mPqqd1l2IreYb8_z1gHbCxamnKu",
    "typeFilter": "Miniaturas",
    "collection": "Mini Católicos",
    "isNew": true,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "12% - 15%",
      "supports": "Suporte em Árvore",
      "material": "PLA Fosco / Resina",
      "estimatedWeightG": 85
    }
  },
  {
    "id": 96,
    "title": "Mini Católicos — Nossa Senhora Aparecida (Com Base)",
    "category": "Nossa Senhora",
    "format": "STL / 3MF",
    "downloads": "19,4 mil",
    "downloadsCount": 19400,
    "href": "https://drive.google.com/drive/folders/19_RqOTNqa25pv41Rrmsssm8NW5F0IcS0",
    "typeFilter": "Miniaturas",
    "collection": "Mini Católicos",
    "isNew": true,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "12% - 15%",
      "supports": "Suporte em Árvore",
      "material": "PLA Fosco / Resina",
      "estimatedWeightG": 85
    }
  },
  {
    "id": 97,
    "title": "Mini Católicos — São Carlo Acutis",
    "category": "Santos",
    "format": "STL / 3MF",
    "downloads": "18,1 mil",
    "downloadsCount": 18100,
    "href": "https://drive.google.com/drive/folders/1XHYlwBlvqUaRU6Bfbiqg5aBj8GGa7P21",
    "typeFilter": "Miniaturas",
    "collection": "Mini Católicos",
    "isNew": true,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "12% - 15%",
      "supports": "Suporte em Árvore",
      "material": "PLA Fosco / Resina",
      "estimatedWeightG": 85
    }
  },
  {
    "id": 98,
    "title": "Mini Católicos — São Padre Pio (Com Base)",
    "category": "Santos",
    "format": "STL / 3MF",
    "downloads": "15,3 mil",
    "downloadsCount": 15300,
    "href": "https://drive.google.com/drive/folders/1C3YDaI6IPPUL5MbVz5-BazWPMjnzRxsr",
    "typeFilter": "Miniaturas",
    "collection": "Mini Católicos",
    "isNew": true,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "12% - 15%",
      "supports": "Suporte em Árvore",
      "material": "PLA Fosco / Resina",
      "estimatedWeightG": 85
    }
  },
  {
    "id": 99,
    "title": "Mini Católicos — São Bento (Com Base)",
    "category": "Santos",
    "format": "STL / 3MF",
    "downloads": "16,9 mil",
    "downloadsCount": 16900,
    "href": "https://drive.google.com/drive/folders/1vh6fEczOcf_2KVeQjYVOcd8cw-tR9vv4",
    "typeFilter": "Miniaturas",
    "collection": "Mini Católicos",
    "isNew": true,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "12% - 15%",
      "supports": "Suporte em Árvore",
      "material": "PLA Fosco / Resina",
      "estimatedWeightG": 85
    }
  },
  {
    "id": 100,
    "title": "Mini Católicos — São Camilo de Lellis",
    "category": "Santos",
    "format": "STL / 3MF",
    "downloads": "11,4 mil",
    "downloadsCount": 11400,
    "href": "https://drive.google.com/drive/folders/1YFiAyrEF3DgIqwBLIUlRVS73Jp1N1vBX",
    "typeFilter": "Miniaturas",
    "collection": "Mini Católicos",
    "isNew": true,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "12% - 15%",
      "supports": "Suporte em Árvore",
      "material": "PLA Fosco / Resina",
      "estimatedWeightG": 85
    }
  },
  {
    "id": 101,
    "title": "Mini Católicos — Anjo da Guarda em Oração",
    "category": "São Miguel",
    "format": "STL / 3MF",
    "downloads": "14,2 mil",
    "downloadsCount": 14200,
    "href": "https://drive.google.com/drive/folders/1-SNTo5GV-mEkXviKRZcC1P812i3SRmV5",
    "typeFilter": "Miniaturas",
    "collection": "Mini Católicos",
    "isNew": true,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "12% - 15%",
      "supports": "Suporte em Árvore",
      "material": "PLA Fosco / Resina",
      "estimatedWeightG": 80
    }
  },
  {
    "id": 102,
    "title": "Mini Católicos — Moisés (Com Base)",
    "category": "Santos",
    "format": "STL / 3MF",
    "downloads": "12,6 mil",
    "downloadsCount": 12600,
    "href": "https://drive.google.com/drive/folders/1BRCYmqacZxB06ZgrQUNK3NdxAaL4dYvk",
    "typeFilter": "Miniaturas",
    "collection": "Mini Católicos",
    "isNew": true,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "12% - 15%",
      "supports": "Suporte em Árvore",
      "material": "PLA Fosco / Resina",
      "estimatedWeightG": 85
    }
  },
  {
    "id": 1,
    "title": "Bônus Especial — STL de Natal (Biblioteca Natalina 3D)",
    "category": "Presépios",
    "format": "STL / 3MF",
    "downloads": "32,4 mil",
    "downloadsCount": 32400,
    "href": "https://areadenatal.vercel.app/",
    "typeFilter": "Presépios",
    "collection": "Bônus & Packs",
    "isNew": true,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "15% Gyroid",
      "supports": "Suporte em Árvore (45°)",
      "material": "PLA Mármore / Resina",
      "estimatedWeightG": 210
    }
  },
  {
    "id": 2,
    "title": "Porta Canetas Religioso — Coleção",
    "category": "Oratórios",
    "format": "3MF",
    "downloads": "21,5 mil",
    "downloadsCount": 21500,
    "href": "https://drive.google.com/drive/folders/1P82mtkfQrkf3aycoKkWXuuAtsMZftt1q",
    "typeFilter": "Utilitários",
    "collection": "Porta Canetas",
    "isNew": true,
    "printSpec": {
      "layerHeight": "0.16 - 0.20 mm",
      "infill": "15% Grid",
      "supports": "Mínimo (orgânico)",
      "material": "PLA Multicolor 3MF",
      "estimatedWeightG": 165
    }
  },
  {
    "id": 3,
    "title": "Porta Canetas Religioso (Modelo 1)",
    "category": "Oratórios",
    "format": "3MF",
    "downloads": "16,4 mil",
    "downloadsCount": 16400,
    "href": "https://drive.google.com/drive/folders/1P82mtkfQrkf3aycoKkWXuuAtsMZftt1q",
    "typeFilter": "Utilitários",
    "collection": "Porta Canetas",
    "isNew": true,
    "printSpec": {
      "layerHeight": "0.16 - 0.20 mm",
      "infill": "15% Grid",
      "supports": "Mínimo (orgânico)",
      "material": "PLA Multicolor 3MF",
      "estimatedWeightG": 165
    }
  },
  {
    "id": 4,
    "title": "Porta Canetas Religioso — Freira",
    "category": "Oratórios",
    "format": "3MF",
    "downloads": "18,1 mil",
    "downloadsCount": 18100,
    "href": "https://drive.google.com/drive/folders/1P82mtkfQrkf3aycoKkWXuuAtsMZftt1q",
    "typeFilter": "Utilitários",
    "collection": "Porta Canetas",
    "isNew": true,
    "printSpec": {
      "layerHeight": "0.16 - 0.20 mm",
      "infill": "15% Grid",
      "supports": "Mínimo (orgânico)",
      "material": "PLA Multicolor 3MF",
      "estimatedWeightG": 165
    }
  },
  {
    "id": 5,
    "title": "Porta Canetas Religioso — Padre",
    "category": "Oratórios",
    "format": "3MF",
    "downloads": "19,8 mil",
    "downloadsCount": 19800,
    "href": "https://drive.google.com/drive/folders/1P82mtkfQrkf3aycoKkWXuuAtsMZftt1q",
    "typeFilter": "Utilitários",
    "collection": "Porta Canetas",
    "isNew": true,
    "printSpec": {
      "layerHeight": "0.16 - 0.20 mm",
      "infill": "15% Grid",
      "supports": "Mínimo (orgânico)",
      "material": "PLA Multicolor 3MF",
      "estimatedWeightG": 165
    }
  },
  {
    "id": 6,
    "title": "Porta Canetas Religioso — Coroinha",
    "category": "Oratórios",
    "format": "3MF",
    "downloads": "15,9 mil",
    "downloadsCount": 15900,
    "href": "https://drive.google.com/drive/folders/1P82mtkfQrkf3aycoKkWXuuAtsMZftt1q",
    "typeFilter": "Utilitários",
    "collection": "Porta Canetas",
    "isNew": true,
    "printSpec": {
      "layerHeight": "0.16 - 0.20 mm",
      "infill": "15% Grid",
      "supports": "Mínimo (orgânico)",
      "material": "PLA Multicolor 3MF",
      "estimatedWeightG": 165
    }
  },
  {
    "id": 7,
    "title": "Mini Católicos — Jesus",
    "category": "Jesus Cristo",
    "format": "STL",
    "downloads": "19,2 mil",
    "downloadsCount": 19200,
    "href": "https://drive.google.com/drive/folders/1PhqEBtv_krIzHvvodHLmRDLmphMd6COa",
    "typeFilter": "Miniaturas",
    "collection": "Mini Católicos",
    "isNew": true,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "12% - 15%",
      "supports": "Suporte em Árvore",
      "material": "PLA Fosco / Resina",
      "estimatedWeightG": 85
    }
  },
  {
    "id": 8,
    "title": "Mini Católicos — Maria",
    "category": "Nossa Senhora",
    "format": "STL",
    "downloads": "18,7 mil",
    "downloadsCount": 18700,
    "href": "https://drive.google.com/drive/folders/1a5QHVWoWPMp5XawUos36gXKgJD_B8_jN",
    "typeFilter": "Miniaturas",
    "collection": "Mini Católicos",
    "isNew": true,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "12% - 15%",
      "supports": "Suporte em Árvore",
      "material": "PLA Fosco / Resina",
      "estimatedWeightG": 85
    }
  },
  {
    "id": 9,
    "title": "Mini Católicos — Frei Gilson",
    "category": "Santos",
    "format": "STL",
    "downloads": "21,4 mil",
    "downloadsCount": 21400,
    "href": "https://drive.google.com/drive/folders/19DCLgROLY_AiwaNaq6LpHXPtO2cASAOw",
    "typeFilter": "Miniaturas",
    "collection": "Mini Católicos",
    "isNew": true,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "12% - 15%",
      "supports": "Suporte em Árvore",
      "material": "PLA Fosco / Resina",
      "estimatedWeightG": 85
    }
  },
  {
    "id": 10,
    "title": "Mini Católicos — São José",
    "category": "Santos",
    "format": "STL",
    "downloads": "17,3 mil",
    "downloadsCount": 17300,
    "href": "https://drive.google.com/drive/folders/1zPemw6HcgPT1OWhtb0qE0ef5ad62uODw",
    "typeFilter": "Miniaturas",
    "collection": "Mini Católicos",
    "isNew": true,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "12% - 15%",
      "supports": "Suporte em Árvore",
      "material": "PLA Fosco / Resina",
      "estimatedWeightG": 85
    }
  },
  {
    "id": 11,
    "title": "Mini Católicos — São Bento",
    "category": "Santos",
    "format": "STL",
    "downloads": "20,1 mil",
    "downloadsCount": 20100,
    "href": "https://drive.google.com/drive/folders/1iLCMVCeEirC3ui91RCLdp50Wwc3aUNnY",
    "typeFilter": "Miniaturas",
    "collection": "Mini Católicos",
    "isNew": true,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "12% - 15%",
      "supports": "Suporte em Árvore",
      "material": "PLA Fosco / Resina",
      "estimatedWeightG": 85
    }
  },
  {
    "id": 12,
    "title": "Mini Católicos — Padre Fábio de Melo",
    "category": "Santos",
    "format": "STL",
    "downloads": "16,8 mil",
    "downloadsCount": 16800,
    "href": "https://drive.google.com/drive/folders/16w0Y1EoomH4S8U2SjMhdQnk1Pm4SqmMG",
    "typeFilter": "Miniaturas",
    "collection": "Mini Católicos",
    "isNew": true,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "12% - 15%",
      "supports": "Suporte em Árvore",
      "material": "PLA Fosco / Resina",
      "estimatedWeightG": 85
    }
  },
  {
    "id": 13,
    "title": "Mini Católicos — Santa Terezinha",
    "category": "Santos",
    "format": "STL",
    "downloads": "19,5 mil",
    "downloadsCount": 19500,
    "href": "https://drive.google.com/drive/folders/1RTYxqjHD1risrVLcdEKMjQzHTQ8foctc",
    "typeFilter": "Miniaturas",
    "collection": "Mini Católicos",
    "isNew": true,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "12% - 15%",
      "supports": "Suporte em Árvore",
      "material": "PLA Fosco / Resina",
      "estimatedWeightG": 85
    }
  },
  {
    "id": 14,
    "title": "Mini Católicos — Nossa Senhora Aparecida",
    "category": "Nossa Senhora",
    "format": "STL",
    "downloads": "24,6 mil",
    "downloadsCount": 24600,
    "href": "https://drive.google.com/drive/folders/1MiAx9V5oZza2tYCfeVEGavAu_L8XnGj0",
    "typeFilter": "Miniaturas",
    "collection": "Mini Católicos",
    "isNew": true,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "12% - 15%",
      "supports": "Suporte em Árvore",
      "material": "PLA Fosco / Resina",
      "estimatedWeightG": 85
    }
  },
  {
    "id": 15,
    "title": "Bônus Luminárias",
    "category": "Oratórios",
    "format": "STL / 3MF",
    "downloads": "18,4 mil",
    "downloadsCount": 18400,
    "href": "https://drive.google.com/drive/folders/1BrWi0hQCiEffS4DivX6VbofSlhpxzvBa?usp=sharing",
    "typeFilter": "Decoração",
    "collection": "Bônus & Packs",
    "isNew": true,
    "printSpec": {
      "layerHeight": "0.16 mm",
      "infill": "100% (Litofania)",
      "supports": "Não necessário",
      "material": "PLA Branco / Marfim",
      "estimatedWeightG": 145
    }
  },
  {
    "id": 16,
    "title": "Anjo da Guarda",
    "category": "São Miguel",
    "format": "STL",
    "downloads": "12,1 mil",
    "downloadsCount": 12100,
    "href": "https://drive.google.com/drive/folders/1Z52PZYlnzaoT4TbavY4KjAs_Mh5JumW3",
    "typeFilter": "Estátuas",
    "collection": "Acervo Geral",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "15% Gyroid",
      "supports": "Suporte em Árvore (45°)",
      "material": "PLA Mármore / Resina",
      "estimatedWeightG": 210
    }
  },
  {
    "id": 17,
    "title": "Chaveiros Católicos",
    "category": "Terços",
    "format": "STL",
    "downloads": "11,5 mil",
    "downloadsCount": 11500,
    "href": "https://drive.google.com/drive/folders/1DO0VRsjn7j6QrSqdQbgFyWyHWrqifStL",
    "typeFilter": "Miniaturas",
    "collection": "Chaveiros",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 mm",
      "infill": "25% - 40%",
      "supports": "Sem suportes",
      "material": "PLA / PETG",
      "estimatedWeightG": 22
    }
  },
  {
    "id": 18,
    "title": "Crucifixos Decorativos e Medalhões",
    "category": "Crucifixos",
    "format": "STL",
    "downloads": "15,8 mil",
    "downloadsCount": 15800,
    "href": "https://drive.google.com/drive/folders/1SXeTMq-VWxAYhrKnVAyITBnfBPUiPJRV",
    "typeFilter": "Decoração",
    "collection": "Crucifixos",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "15% Gyroid",
      "supports": "Suporte em Árvore (45°)",
      "material": "PLA Mármore / Resina",
      "estimatedWeightG": 210
    }
  },
  {
    "id": 19,
    "title": "Divino Espírito Santo",
    "category": "Santos",
    "format": "STL",
    "downloads": "7,4 mil",
    "downloadsCount": 7400,
    "href": "https://drive.google.com/drive/folders/1YCwYTZ25mjTNHBlQjCLi2KtJC7ma3OLZ",
    "typeFilter": "Estátuas",
    "collection": "Acervo Geral",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "15% Gyroid",
      "supports": "Suporte em Árvore (45°)",
      "material": "PLA Mármore / Resina",
      "estimatedWeightG": 210
    }
  },
  {
    "id": 20,
    "title": "Imagens de Santos",
    "category": "Santos",
    "format": "STL",
    "downloads": "9,3 mil",
    "downloadsCount": 9300,
    "href": "https://drive.google.com/drive/folders/1MHkkms3VFRHJU3j3K94cMTy4Swb08vA4",
    "typeFilter": "Estátuas",
    "collection": "Acervo Geral",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "15% Gyroid",
      "supports": "Suporte em Árvore (45°)",
      "material": "PLA Mármore / Resina",
      "estimatedWeightG": 210
    }
  },
  {
    "id": 21,
    "title": "Jesus com a Cruz",
    "category": "Crucifixos",
    "format": "STL",
    "downloads": "5,0 mil",
    "downloadsCount": 5000,
    "href": "https://drive.google.com/drive/folders/1Zls3vljes1xVtdtkjvN2QNXaSAw0Fmue",
    "typeFilter": "Estátuas",
    "collection": "Acervo Geral",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "15% Gyroid",
      "supports": "Suporte em Árvore (45°)",
      "material": "PLA Mármore / Resina",
      "estimatedWeightG": 210
    }
  },
  {
    "id": 22,
    "title": "Jesus Cross",
    "category": "Crucifixos",
    "format": "STL",
    "downloads": "7,1 mil",
    "downloadsCount": 7100,
    "href": "https://drive.google.com/drive/folders/1AU7zLXVZmotB6S4HEVCDC0JbVwkx6wwa",
    "typeFilter": "Estátuas",
    "collection": "Acervo Geral",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "15% Gyroid",
      "supports": "Suporte em Árvore (45°)",
      "material": "PLA Mármore / Resina",
      "estimatedWeightG": 210
    }
  },
  {
    "id": 23,
    "title": "Jesus Crucifixion",
    "category": "Jesus Cristo",
    "format": "STL",
    "downloads": "6,2 mil",
    "downloadsCount": 6200,
    "href": "https://drive.google.com/drive/folders/1JkRZfll6Aaanpw4JoePm4gbv1SVP8Xeo",
    "typeFilter": "Estátuas",
    "collection": "Acervo Geral",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "15% Gyroid",
      "supports": "Suporte em Árvore (45°)",
      "material": "PLA Mármore / Resina",
      "estimatedWeightG": 210
    }
  },
  {
    "id": 24,
    "title": "Marcadores de Bíblia Personalizados",
    "category": "Santos",
    "format": "STL",
    "downloads": "10,0 mil",
    "downloadsCount": 10000,
    "href": "https://drive.google.com/drive/folders/1lj_bCjzvROAny0ptZOKqFifhUymOINEx",
    "typeFilter": "Utilitários",
    "collection": "Acervo Geral",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 mm",
      "infill": "25% - 40%",
      "supports": "Sem suportes",
      "material": "PLA / PETG",
      "estimatedWeightG": 22
    }
  },
  {
    "id": 25,
    "title": "Nossa Senhora de Fátima",
    "category": "Nossa Senhora",
    "format": "STL",
    "downloads": "11,6 mil",
    "downloadsCount": 11600,
    "href": "https://drive.google.com/drive/folders/1Tc7nMQ7H1KaVmfmZ189G8VGJl-lvvJLz",
    "typeFilter": "Estátuas",
    "collection": "Acervo Geral",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "15% Gyroid",
      "supports": "Suporte em Árvore (45°)",
      "material": "PLA Mármore / Resina",
      "estimatedWeightG": 210
    }
  },
  {
    "id": 26,
    "title": "Pack Cristão Infantil",
    "category": "Santos",
    "format": "STL",
    "downloads": "6,9 mil",
    "downloadsCount": 6900,
    "href": "https://drive.google.com/drive/folders/1i47t7Ta5qTe4niiFa4ycB_iM3tADI6Jd",
    "typeFilter": "Miniaturas",
    "collection": "Coleção Infantil",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "12% - 15%",
      "supports": "Suporte em Árvore",
      "material": "PLA Fosco / Resina",
      "estimatedWeightG": 85
    }
  },
  {
    "id": 27,
    "title": "Plaquinhas com Versículos Bíblicos",
    "category": "Oratórios",
    "format": "STL",
    "downloads": "11,8 mil",
    "downloadsCount": 11800,
    "href": "https://drive.google.com/drive/folders/1kMFzOfVmL6kDdLQahduv0CWVonULLl0G",
    "typeFilter": "Decoração",
    "collection": "Acervo Geral",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "15% Gyroid",
      "supports": "Sem suportes (plano)",
      "material": "PLA Seda Dourado / Madeira",
      "estimatedWeightG": 180
    }
  },
  {
    "id": 28,
    "title": "Porta-Terços de Parede",
    "category": "Terços",
    "format": "STL",
    "downloads": "13,8 mil",
    "downloadsCount": 13800,
    "href": "https://drive.google.com/drive/folders/1FQEqGBKpo8WCT_Ip-JaGMs1UTtpM8j2P",
    "typeFilter": "Miniaturas",
    "collection": "Acervo Geral",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "15% Gyroid",
      "supports": "Suporte em Árvore (45°)",
      "material": "PLA Mármore / Resina",
      "estimatedWeightG": 210
    }
  },
  {
    "id": 29,
    "title": "Presépios Decorativos",
    "category": "Presépios",
    "format": "STL",
    "downloads": "5,1 mil",
    "downloadsCount": 5100,
    "href": "https://drive.google.com/drive/folders/1XeII0zDteQx25dV3xjjLnWepaSQe8zhL",
    "typeFilter": "Presépios",
    "collection": "Acervo Geral",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "15% Gyroid",
      "supports": "Suporte em Árvore (45°)",
      "material": "PLA Mármore / Resina",
      "estimatedWeightG": 210
    }
  },
  {
    "id": 30,
    "title": "Quadros Religiosos em Relevo",
    "category": "Oratórios",
    "format": "STL",
    "downloads": "11,3 mil",
    "downloadsCount": 11300,
    "href": "https://drive.google.com/drive/folders/1GAc9fP5g76hRTXHcSOwHc9fRefw8PZNf",
    "typeFilter": "Decoração",
    "collection": "Quadros em Relevo",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "15% Gyroid",
      "supports": "Sem suportes (plano)",
      "material": "PLA Seda Dourado / Madeira",
      "estimatedWeightG": 180
    }
  },
  {
    "id": 31,
    "title": "STL Mockups de Divulgação",
    "category": "Santos",
    "format": "STL",
    "downloads": "4,4 mil",
    "downloadsCount": 4400,
    "href": "https://drive.google.com/drive/folders/1xF57yddYyrsZEo9Vu-nLhHqdgeYIrDIG",
    "typeFilter": "Estátuas",
    "collection": "Acervo Geral",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "15% Gyroid",
      "supports": "Suporte em Árvore (45°)",
      "material": "PLA Mármore / Resina",
      "estimatedWeightG": 210
    }
  },
  {
    "id": 32,
    "title": "Terços Personalizados",
    "category": "Terços",
    "format": "STL",
    "downloads": "7,9 mil",
    "downloadsCount": 7900,
    "href": "https://drive.google.com/drive/folders/1att80PBQlYV4x2JvMt9vkFMDv2Cm064u",
    "typeFilter": "Miniaturas",
    "collection": "Acervo Geral",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "15% Gyroid",
      "supports": "Suporte em Árvore (45°)",
      "material": "PLA Mármore / Resina",
      "estimatedWeightG": 210
    }
  },
  {
    "id": 33,
    "title": "Velas Decorativas com Símbolos",
    "category": "Oratórios",
    "format": "STL",
    "downloads": "5,3 mil",
    "downloadsCount": 5300,
    "href": "https://drive.google.com/drive/folders/11__TNT9Y5rnDiWtTkZl7-zfRV2glRAO3",
    "typeFilter": "Decoração",
    "collection": "Acervo Geral",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "15% Gyroid",
      "supports": "Suporte em Árvore (45°)",
      "material": "PLA Mármore / Resina",
      "estimatedWeightG": 210
    }
  },
  {
    "id": 34,
    "title": "Presépio Decorativo — Sagrada Família (Modelo 1)",
    "category": "Presépios",
    "format": "STL",
    "downloads": "15,5 mil",
    "downloadsCount": 15500,
    "href": "https://drive.google.com/drive/folders/1pktM5CfZpYHNgoin5Arj6n4SAzQzljJo",
    "typeFilter": "Presépios",
    "collection": "Acervo Geral",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "15% Gyroid",
      "supports": "Suporte em Árvore (45°)",
      "material": "PLA Mármore / Resina",
      "estimatedWeightG": 210
    }
  },
  {
    "id": 35,
    "title": "Presépio Decorativo — Gruta de Belém (Modelo 2)",
    "category": "Presépios",
    "format": "STL",
    "downloads": "12,8 mil",
    "downloadsCount": 12800,
    "href": "https://drive.google.com/drive/folders/1viJy0i_J4hqgClhslZSblnLr6IGW4WfM",
    "typeFilter": "Presépios",
    "collection": "Acervo Geral",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "15% Gyroid",
      "supports": "Suporte em Árvore (45°)",
      "material": "PLA Mármore / Resina",
      "estimatedWeightG": 210
    }
  },
  {
    "id": 36,
    "title": "Presépio Decorativo — Estrela Guia (Modelo 3)",
    "category": "Presépios",
    "format": "STL",
    "downloads": "15,0 mil",
    "downloadsCount": 15000,
    "href": "https://drive.google.com/drive/folders/101d85eS-wB0apOR1mn_0TFrn9xowo8D0",
    "typeFilter": "Presépios",
    "collection": "Acervo Geral",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "15% Gyroid",
      "supports": "Suporte em Árvore (45°)",
      "material": "PLA Mármore / Resina",
      "estimatedWeightG": 210
    }
  },
  {
    "id": 37,
    "title": "Presépio Decorativo — Nascimento de Jesus (Modelo 4)",
    "category": "Jesus Cristo",
    "format": "STL",
    "downloads": "9,2 mil",
    "downloadsCount": 9200,
    "href": "https://drive.google.com/drive/folders/1eb3RTahz0gEdFHtiQnt4Bf5V15hGRwG4",
    "typeFilter": "Presépios",
    "collection": "Acervo Geral",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "15% Gyroid",
      "supports": "Suporte em Árvore (45°)",
      "material": "PLA Mármore / Resina",
      "estimatedWeightG": 210
    }
  },
  {
    "id": 38,
    "title": "Presépio Decorativo — Adoração e Louvor (Modelo 5)",
    "category": "Presépios",
    "format": "STL",
    "downloads": "5,9 mil",
    "downloadsCount": 5900,
    "href": "https://drive.google.com/drive/folders/1ihbFSEKN94JADmzusR1kkT-NiPevMPWu",
    "typeFilter": "Presépios",
    "collection": "Acervo Geral",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "15% Gyroid",
      "supports": "Suporte em Árvore (45°)",
      "material": "PLA Mármore / Resina",
      "estimatedWeightG": 210
    }
  },
  {
    "id": 39,
    "title": "Quadro Religioso em Relevo — Crucifixo de Parede (Modelo 1)",
    "category": "Crucifixos",
    "format": "STL",
    "downloads": "5,1 mil",
    "downloadsCount": 5100,
    "href": "https://drive.google.com/drive/folders/1YOI2_p6hdK54a1slN1NHGAzbqPGoDTZk",
    "typeFilter": "Decoração",
    "collection": "Quadros em Relevo",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "15% Gyroid",
      "supports": "Sem suportes (plano)",
      "material": "PLA Seda Dourado / Madeira",
      "estimatedWeightG": 180
    }
  },
  {
    "id": 40,
    "title": "Quadro Religioso em Relevo — Sagrado Coração (Modelo 2)",
    "category": "Oratórios",
    "format": "STL",
    "downloads": "10,9 mil",
    "downloadsCount": 10900,
    "href": "https://drive.google.com/drive/folders/1rtOZOywmbMXKcY7WEy5luNjMmpR7W_yg",
    "typeFilter": "Decoração",
    "collection": "Quadros em Relevo",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "15% Gyroid",
      "supports": "Sem suportes (plano)",
      "material": "PLA Seda Dourado / Madeira",
      "estimatedWeightG": 180
    }
  },
  {
    "id": 41,
    "title": "Quadro Religioso em Relevo — Santa Maria (Modelo 3)",
    "category": "Nossa Senhora",
    "format": "STL",
    "downloads": "12,1 mil",
    "downloadsCount": 12100,
    "href": "https://drive.google.com/drive/folders/1c5Cs13SesSchuE_DO0d1b5UK99-FtTSC",
    "typeFilter": "Decoração",
    "collection": "Quadros em Relevo",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "15% Gyroid",
      "supports": "Sem suportes (plano)",
      "material": "PLA Seda Dourado / Madeira",
      "estimatedWeightG": 180
    }
  },
  {
    "id": 42,
    "title": "Quadro Religioso em Relevo — Ícone Sagrado (Modelo 4)",
    "category": "Oratórios",
    "format": "STL",
    "downloads": "6,3 mil",
    "downloadsCount": 6300,
    "href": "https://drive.google.com/drive/folders/1-h8PP1LTRfGg6nrf-n6H1Fk-XNLfIixf",
    "typeFilter": "Decoração",
    "collection": "Quadros em Relevo",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "15% Gyroid",
      "supports": "Sem suportes (plano)",
      "material": "PLA Seda Dourado / Madeira",
      "estimatedWeightG": 180
    }
  },
  {
    "id": 43,
    "title": "Quadro Religioso em Relevo — Arte Sacra em Relevo (Modelo 5)",
    "category": "Oratórios",
    "format": "STL",
    "downloads": "15,8 mil",
    "downloadsCount": 15800,
    "href": "https://drive.google.com/drive/folders/1aPf9QTXoKSXr5-Qa8Ui0zfJ5-oQKvae3",
    "typeFilter": "Decoração",
    "collection": "Quadros em Relevo",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "15% Gyroid",
      "supports": "Sem suportes (plano)",
      "material": "PLA Seda Dourado / Madeira",
      "estimatedWeightG": 180
    }
  },
  {
    "id": 44,
    "title": "Quadro Religioso em Relevo — Presença de Cristo (Modelo 6)",
    "category": "Jesus Cristo",
    "format": "STL",
    "downloads": "4,9 mil",
    "downloadsCount": 4900,
    "href": "https://drive.google.com/drive/folders/1k7Nbl9KyAFnrfksXjGqyrq2H21Srbvgn",
    "typeFilter": "Decoração",
    "collection": "Quadros em Relevo",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "15% Gyroid",
      "supports": "Sem suportes (plano)",
      "material": "PLA Seda Dourado / Madeira",
      "estimatedWeightG": 180
    }
  },
  {
    "id": 45,
    "title": "Crucifixo Esculpido Clássico (Modelo 1)",
    "category": "Crucifixos",
    "format": "STL",
    "downloads": "5,5 mil",
    "downloadsCount": 5500,
    "href": "https://drive.google.com/drive/folders/1L8xceG-bPgAAkrANUKDbFEbXXLkG_w_a",
    "typeFilter": "Decoração",
    "collection": "Crucifixos",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "15% Gyroid",
      "supports": "Suporte em Árvore (45°)",
      "material": "PLA Mármore / Resina",
      "estimatedWeightG": 210
    }
  },
  {
    "id": 46,
    "title": "Crucifixo com Base de Altar (Modelo 2)",
    "category": "Crucifixos",
    "format": "STL",
    "downloads": "6,9 mil",
    "downloadsCount": 6900,
    "href": "https://drive.google.com/drive/folders/1aHH8Q6Lx3hHRMR0rKep5kgGy4GnGP3-d",
    "typeFilter": "Decoração",
    "collection": "Crucifixos",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "15% Gyroid",
      "supports": "Suporte em Árvore (45°)",
      "material": "PLA Mármore / Resina",
      "estimatedWeightG": 210
    }
  },
  {
    "id": 47,
    "title": "Coração com Raios Sagrados (Modelo 3)",
    "category": "Crucifixos",
    "format": "STL",
    "downloads": "11,0 mil",
    "downloadsCount": 11000,
    "href": "https://drive.google.com/drive/folders/16eTfMHyze03usuB-6yCQkcbL0nrdHjwx",
    "typeFilter": "Estátuas",
    "collection": "Acervo Geral",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "15% Gyroid",
      "supports": "Suporte em Árvore (45°)",
      "material": "PLA Mármore / Resina",
      "estimatedWeightG": 210
    }
  },
  {
    "id": 48,
    "title": "Crucifixo Bizantino Ornamentado (Modelo 4)",
    "category": "Crucifixos",
    "format": "STL",
    "downloads": "5,1 mil",
    "downloadsCount": 5100,
    "href": "https://drive.google.com/drive/folders/10L2HEBkWmKoeNSE2cZMvdByAGIfHDxz7",
    "typeFilter": "Decoração",
    "collection": "Crucifixos",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "15% Gyroid",
      "supports": "Suporte em Árvore (45°)",
      "material": "PLA Mármore / Resina",
      "estimatedWeightG": 210
    }
  },
  {
    "id": 49,
    "title": "Crucifixo Sagrada Cruz (Modelo 5)",
    "category": "Crucifixos",
    "format": "STL",
    "downloads": "7,9 mil",
    "downloadsCount": 7900,
    "href": "https://drive.google.com/drive/folders/14gb7GcQ8b33rlHUGgRBGjmNcZs-eOmTI",
    "typeFilter": "Decoração",
    "collection": "Crucifixos",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "15% Gyroid",
      "supports": "Suporte em Árvore (45°)",
      "material": "PLA Mármore / Resina",
      "estimatedWeightG": 210
    }
  },
  {
    "id": 50,
    "title": "Crucifixo de Parede Rococó (Modelo 6)",
    "category": "Crucifixos",
    "format": "STL",
    "downloads": "6,1 mil",
    "downloadsCount": 6100,
    "href": "https://drive.google.com/drive/folders/1GhxvpxIfkQ7lTJsCussfaPquDZ5MEUlj",
    "typeFilter": "Decoração",
    "collection": "Crucifixos",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "15% Gyroid",
      "supports": "Suporte em Árvore (45°)",
      "material": "PLA Mármore / Resina",
      "estimatedWeightG": 210
    }
  },
  {
    "id": 51,
    "title": "Medalhão Sagrado Dourado (Modelo 7)",
    "category": "Crucifixos",
    "format": "STL",
    "downloads": "12,4 mil",
    "downloadsCount": 12400,
    "href": "https://drive.google.com/drive/folders/1euZxWSD-1V6mUxrXoYjZe44LiHHAlrWm",
    "typeFilter": "Decoração",
    "collection": "Crucifixos",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "15% Gyroid",
      "supports": "Suporte em Árvore (45°)",
      "material": "PLA Mármore / Resina",
      "estimatedWeightG": 210
    }
  },
  {
    "id": 52,
    "title": "Medalhão da Cruz Sagrada (Modelo 8)",
    "category": "Crucifixos",
    "format": "STL",
    "downloads": "11,9 mil",
    "downloadsCount": 11900,
    "href": "https://drive.google.com/drive/folders/17JZ0U8MrxddNEx8JfD2-FXjqmruQSRKH",
    "typeFilter": "Decoração",
    "collection": "Crucifixos",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "15% Gyroid",
      "supports": "Suporte em Árvore (45°)",
      "material": "PLA Mármore / Resina",
      "estimatedWeightG": 210
    }
  },
  {
    "id": 53,
    "title": "Chaveiro Coroa da Rainha (Modelo 1)",
    "category": "Terços",
    "format": "STL",
    "downloads": "8,4 mil",
    "downloadsCount": 8400,
    "href": "https://drive.google.com/drive/folders/1Bt9iNwxZqjw6Od1G61D6cO-zl37Uv3k8",
    "typeFilter": "Miniaturas",
    "collection": "Chaveiros",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 mm",
      "infill": "25% - 40%",
      "supports": "Sem suportes",
      "material": "PLA / PETG",
      "estimatedWeightG": 22
    }
  },
  {
    "id": 54,
    "title": "Chaveiro Coração Sagrado (Modelo 2)",
    "category": "Terços",
    "format": "STL",
    "downloads": "14,9 mil",
    "downloadsCount": 14900,
    "href": "https://drive.google.com/drive/folders/1TxyMdb6nDLzXUwuCFsjXLi31GvPFSB8H",
    "typeFilter": "Miniaturas",
    "collection": "Chaveiros",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 mm",
      "infill": "25% - 40%",
      "supports": "Sem suportes",
      "material": "PLA / PETG",
      "estimatedWeightG": 22
    }
  },
  {
    "id": 55,
    "title": "Chaveiro Medalhão Cristão (Modelo 3)",
    "category": "Terços",
    "format": "STL",
    "downloads": "12,8 mil",
    "downloadsCount": 12800,
    "href": "https://drive.google.com/drive/folders/1QH4tdWqrMuPig0DH1KvMPM3VzZ-ZW1Wx",
    "typeFilter": "Miniaturas",
    "collection": "Crucifixos",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 mm",
      "infill": "25% - 40%",
      "supports": "Sem suportes",
      "material": "PLA / PETG",
      "estimatedWeightG": 22
    }
  },
  {
    "id": 56,
    "title": "Chaveiro Triângulo da Trindade (Modelo 4)",
    "category": "Terços",
    "format": "STL",
    "downloads": "5,8 mil",
    "downloadsCount": 5800,
    "href": "https://drive.google.com/drive/folders/1xjcdQXZ6AnoXkG0tPeLluZfnSvb23jJl",
    "typeFilter": "Miniaturas",
    "collection": "Chaveiros",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 mm",
      "infill": "25% - 40%",
      "supports": "Sem suportes",
      "material": "PLA / PETG",
      "estimatedWeightG": 22
    }
  },
  {
    "id": 57,
    "title": "Menino Jesus na Manjedoura (Infantil 1)",
    "category": "Jesus Cristo",
    "format": "STL",
    "downloads": "6,1 mil",
    "downloadsCount": 6100,
    "href": "https://drive.google.com/drive/folders/1gJOsmU6Up7vZYDJltgWUl2cgQ8IRPfhF",
    "typeFilter": "Miniaturas",
    "collection": "Coleção Infantil",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "12% - 15%",
      "supports": "Suporte em Árvore",
      "material": "PLA Fosco / Resina",
      "estimatedWeightG": 85
    }
  },
  {
    "id": 58,
    "title": "Burrinho e Personagem Bíblico (Infantil 2)",
    "category": "Santos",
    "format": "STL",
    "downloads": "11,2 mil",
    "downloadsCount": 11200,
    "href": "https://drive.google.com/drive/folders/1Igv3Dxpv-EgRGfW9NUnyZND4SN69dSFh",
    "typeFilter": "Miniaturas",
    "collection": "Coleção Infantil",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "12% - 15%",
      "supports": "Suporte em Árvore",
      "material": "PLA Fosco / Resina",
      "estimatedWeightG": 85
    }
  },
  {
    "id": 59,
    "title": "Personagem Bíblico em Oração (Infantil 3)",
    "category": "Santos",
    "format": "STL",
    "downloads": "13,9 mil",
    "downloadsCount": 13900,
    "href": "https://drive.google.com/drive/folders/1QBgY7lfePEo-j-DJuQ-PNXTKINAG7XdO",
    "typeFilter": "Miniaturas",
    "collection": "Coleção Infantil",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "12% - 15%",
      "supports": "Suporte em Árvore",
      "material": "PLA Fosco / Resina",
      "estimatedWeightG": 85
    }
  },
  {
    "id": 60,
    "title": "Jesus Amigo das Crianças (Infantil 4)",
    "category": "Jesus Cristo",
    "format": "STL",
    "downloads": "15,6 mil",
    "downloadsCount": 15600,
    "href": "https://drive.google.com/drive/folders/1MzGLvavq5E1NbF9lzyZ2zSjRIe4yY2Ow",
    "typeFilter": "Miniaturas",
    "collection": "Coleção Infantil",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "12% - 15%",
      "supports": "Suporte em Árvore",
      "material": "PLA Fosco / Resina",
      "estimatedWeightG": 85
    }
  },
  {
    "id": 61,
    "title": "Rei Mago Infantil (Infantil 5)",
    "category": "Santos",
    "format": "STL",
    "downloads": "10,0 mil",
    "downloadsCount": 10000,
    "href": "https://drive.google.com/drive/folders/1sVcWpEmSUzlV4lxUTFlemwyrhhwp45YQ",
    "typeFilter": "Miniaturas",
    "collection": "Coleção Infantil",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "12% - 15%",
      "supports": "Suporte em Árvore",
      "material": "PLA Fosco / Resina",
      "estimatedWeightG": 85
    }
  },
  {
    "id": 62,
    "title": "Jesus de Braços Abertos (Infantil 6)",
    "category": "Jesus Cristo",
    "format": "STL",
    "downloads": "9,6 mil",
    "downloadsCount": 9600,
    "href": "https://drive.google.com/drive/folders/178_YxWhDr270XcGK7HhqHnt-vnlg3QFZ",
    "typeFilter": "Miniaturas",
    "collection": "Coleção Infantil",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "12% - 15%",
      "supports": "Suporte em Árvore",
      "material": "PLA Fosco / Resina",
      "estimatedWeightG": 85
    }
  },
  {
    "id": 63,
    "title": "Entrada em Jerusalém Infantil (Infantil 7)",
    "category": "Santos",
    "format": "STL",
    "downloads": "9,9 mil",
    "downloadsCount": 9900,
    "href": "https://drive.google.com/drive/folders/1ZnK8_FIEcj4o49Y2-hBbFRrjfcFsW8DK",
    "typeFilter": "Miniaturas",
    "collection": "Coleção Infantil",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "12% - 15%",
      "supports": "Suporte em Árvore",
      "material": "PLA Fosco / Resina",
      "estimatedWeightG": 85
    }
  },
  {
    "id": 64,
    "title": "Estatueta Religiosa Kids (Infantil 8)",
    "category": "Santos",
    "format": "STL",
    "downloads": "8,7 mil",
    "downloadsCount": 8700,
    "href": "https://drive.google.com/drive/folders/1_HJAKvFh95L1AsYDXc_bGxYuV121cxFH",
    "typeFilter": "Miniaturas",
    "collection": "Coleção Infantil",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "12% - 15%",
      "supports": "Suporte em Árvore",
      "material": "PLA Fosco / Resina",
      "estimatedWeightG": 85
    }
  },
  {
    "id": 65,
    "title": "Jesus e a Criança (Infantil 9)",
    "category": "Jesus Cristo",
    "format": "STL",
    "downloads": "8,2 mil",
    "downloadsCount": 8200,
    "href": "https://drive.google.com/drive/folders/1qZQmL7aaSEgPPlL8jEbN_nZsP2YPvte-",
    "typeFilter": "Miniaturas",
    "collection": "Coleção Infantil",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "12% - 15%",
      "supports": "Suporte em Árvore",
      "material": "PLA Fosco / Resina",
      "estimatedWeightG": 85
    }
  },
  {
    "id": 66,
    "title": "Jesus Pastorinho Infantil (Infantil 10)",
    "category": "Jesus Cristo",
    "format": "STL",
    "downloads": "9,0 mil",
    "downloadsCount": 9000,
    "href": "https://drive.google.com/drive/folders/1BKQ4h2uSeR10K6CMAPTpuHTu_AbdMfhI",
    "typeFilter": "Miniaturas",
    "collection": "Coleção Infantil",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "12% - 15%",
      "supports": "Suporte em Árvore",
      "material": "PLA Fosco / Resina",
      "estimatedWeightG": 85
    }
  },
  {
    "id": 67,
    "title": "Globo com Crianças e a Fé (Infantil 11)",
    "category": "Santos",
    "format": "STL",
    "downloads": "5,2 mil",
    "downloadsCount": 5200,
    "href": "https://drive.google.com/drive/folders/1Px3qGZTYnKkmbtJxjEoQ8IEtBbkKPW-P",
    "typeFilter": "Miniaturas",
    "collection": "Coleção Infantil",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "12% - 15%",
      "supports": "Suporte em Árvore",
      "material": "PLA Fosco / Resina",
      "estimatedWeightG": 85
    }
  },
  {
    "id": 68,
    "title": "Presépio Sagrada Família Kids (Infantil 12)",
    "category": "Presépios",
    "format": "STL",
    "downloads": "7,9 mil",
    "downloadsCount": 7900,
    "href": "https://drive.google.com/drive/folders/1cYsoQUQbRYZLV5wNm5-4eGNcQ0zZ611K",
    "typeFilter": "Presépios",
    "collection": "Coleção Infantil",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "12% - 15%",
      "supports": "Suporte em Árvore",
      "material": "PLA Fosco / Resina",
      "estimatedWeightG": 85
    }
  },
  {
    "id": 69,
    "title": "Cena Bíblica Narrativa (Infantil 13)",
    "category": "Santos",
    "format": "STL",
    "downloads": "14,7 mil",
    "downloadsCount": 14700,
    "href": "https://drive.google.com/drive/folders/1HfpdjAfSDVOekd0WKVZxLZS-C9l57mEi",
    "typeFilter": "Miniaturas",
    "collection": "Coleção Infantil",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "12% - 15%",
      "supports": "Suporte em Árvore",
      "material": "PLA Fosco / Resina",
      "estimatedWeightG": 85
    }
  },
  {
    "id": 70,
    "title": "Profeta e Mensageiro Kids (Infantil 14)",
    "category": "Santos",
    "format": "STL",
    "downloads": "16,6 mil",
    "downloadsCount": 16600,
    "href": "https://drive.google.com/drive/folders/1VFDXtVdJ7piNMsEZZw17uEmdFbbhgZg0",
    "typeFilter": "Miniaturas",
    "collection": "Coleção Infantil",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "12% - 15%",
      "supports": "Suporte em Árvore",
      "material": "PLA Fosco / Resina",
      "estimatedWeightG": 85
    }
  },
  {
    "id": 71,
    "title": "Jesus Ensinando as Crianças (Infantil 15)",
    "category": "Jesus Cristo",
    "format": "STL",
    "downloads": "16,0 mil",
    "downloadsCount": 16000,
    "href": "https://drive.google.com/drive/folders/1LZ4yJr8AHL6VbE-yBBgUJ4nHJdNs0B8V",
    "typeFilter": "Miniaturas",
    "collection": "Coleção Infantil",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "12% - 15%",
      "supports": "Suporte em Árvore",
      "material": "PLA Fosco / Resina",
      "estimatedWeightG": 85
    }
  },
  {
    "id": 72,
    "title": "Casal Santo e Família Sagrada (Infantil 16)",
    "category": "Santos",
    "format": "STL",
    "downloads": "12,3 mil",
    "downloadsCount": 12300,
    "href": "https://drive.google.com/drive/folders/1GU0VcsWZuNIMgHM0dxYXaVuJG_x_CUw4",
    "typeFilter": "Miniaturas",
    "collection": "Coleção Infantil",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "12% - 15%",
      "supports": "Suporte em Árvore",
      "material": "PLA Fosco / Resina",
      "estimatedWeightG": 85
    }
  },
  {
    "id": 73,
    "title": "Presépio em Bloco Natalino (Infantil 17)",
    "category": "Presépios",
    "format": "STL",
    "downloads": "12,7 mil",
    "downloadsCount": 12700,
    "href": "https://drive.google.com/drive/folders/1bTsxUX4FWW5jfVfD5hIAceMJNMsAeFlH",
    "typeFilter": "Presépios",
    "collection": "Coleção Infantil",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "12% - 15%",
      "supports": "Suporte em Árvore",
      "material": "PLA Fosco / Resina",
      "estimatedWeightG": 85
    }
  },
  {
    "id": 74,
    "title": "Estatueta Bíblica de Louvor (Infantil 18)",
    "category": "Santos",
    "format": "STL",
    "downloads": "6,4 mil",
    "downloadsCount": 6400,
    "href": "https://drive.google.com/drive/folders/1PM2fP7LYgJDQEFJw6LsWV0a805pAt-B0",
    "typeFilter": "Miniaturas",
    "collection": "Coleção Infantil",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "12% - 15%",
      "supports": "Suporte em Árvore",
      "material": "PLA Fosco / Resina",
      "estimatedWeightG": 85
    }
  },
  {
    "id": 75,
    "title": "Jesus Carpinteiro em Estilo Madeira (Infantil 19)",
    "category": "Jesus Cristo",
    "format": "STL",
    "downloads": "11,5 mil",
    "downloadsCount": 11500,
    "href": "https://drive.google.com/drive/folders/16FddziHTlIpP0hMKAWu6FpVWcsItU4G7",
    "typeFilter": "Miniaturas",
    "collection": "Coleção Infantil",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "12% - 15%",
      "supports": "Suporte em Árvore",
      "material": "PLA Fosco / Resina",
      "estimatedWeightG": 85
    }
  },
  {
    "id": 76,
    "title": "Lâmpada e Luz da Fé (Infantil 20)",
    "category": "Santos",
    "format": "STL",
    "downloads": "6,9 mil",
    "downloadsCount": 6900,
    "href": "https://drive.google.com/drive/folders/1EHCeQdMPIyAacaTGa46eV6Gn16IpQCVE",
    "typeFilter": "Miniaturas",
    "collection": "Coleção Infantil",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "12% - 15%",
      "supports": "Suporte em Árvore",
      "material": "PLA Fosco / Resina",
      "estimatedWeightG": 85
    }
  },
  {
    "id": 77,
    "title": "Criança com o Cordeiro de Deus (Infantil 21)",
    "category": "Santos",
    "format": "STL",
    "downloads": "13,0 mil",
    "downloadsCount": 13000,
    "href": "https://drive.google.com/drive/folders/1W6Q_wCYKLYpxxBsKIvF9xYdXrKpzBF5E",
    "typeFilter": "Miniaturas",
    "collection": "Coleção Infantil",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "12% - 15%",
      "supports": "Suporte em Árvore",
      "material": "PLA Fosco / Resina",
      "estimatedWeightG": 85
    }
  },
  {
    "id": 78,
    "title": "Porta-Retrato do Sagrado Coração (Infantil 22)",
    "category": "Santos",
    "format": "STL",
    "downloads": "14,4 mil",
    "downloadsCount": 14400,
    "href": "https://drive.google.com/drive/folders/10MAgiXdOOSOZ6VIhZNOcfmg1bvaV6Ii-",
    "typeFilter": "Miniaturas",
    "collection": "Coleção Infantil",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "12% - 15%",
      "supports": "Suporte em Árvore",
      "material": "PLA Fosco / Resina",
      "estimatedWeightG": 85
    }
  },
  {
    "id": 79,
    "title": "Discípulo e Apóstolo Kids (Infantil 23)",
    "category": "Santos",
    "format": "STL",
    "downloads": "11,7 mil",
    "downloadsCount": 11700,
    "href": "https://drive.google.com/drive/folders/1EIkV08a2BtxGxbeb323fj0MOsoc2FuP7",
    "typeFilter": "Miniaturas",
    "collection": "Coleção Infantil",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "12% - 15%",
      "supports": "Suporte em Árvore",
      "material": "PLA Fosco / Resina",
      "estimatedWeightG": 85
    }
  },
  {
    "id": 80,
    "title": "Anjinho e Estrela do Presépio (Infantil 24)",
    "category": "Presépios",
    "format": "STL",
    "downloads": "5,0 mil",
    "downloadsCount": 5000,
    "href": "https://drive.google.com/drive/folders/1gQSkLxLl8TteCzC2klRpvoKFtvaY6GCe",
    "typeFilter": "Presépios",
    "collection": "Coleção Infantil",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "12% - 15%",
      "supports": "Suporte em Árvore",
      "material": "PLA Fosco / Resina",
      "estimatedWeightG": 85
    }
  },
  {
    "id": 81,
    "title": "Pai e Filho na Fé (Infantil 25)",
    "category": "Santos",
    "format": "STL",
    "downloads": "5,5 mil",
    "downloadsCount": 5500,
    "href": "https://drive.google.com/drive/folders/1L_HKqeJf8gOgq8TopxBoJ55TA2dP18qA",
    "typeFilter": "Miniaturas",
    "collection": "Coleção Infantil",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "12% - 15%",
      "supports": "Suporte em Árvore",
      "material": "PLA Fosco / Resina",
      "estimatedWeightG": 85
    }
  },
  {
    "id": 82,
    "title": "STL dos Anúncios — Presépio Natalino (Modelo 1)",
    "category": "Presépios",
    "format": "STL",
    "downloads": "12,6 mil",
    "downloadsCount": 12600,
    "href": "https://drive.google.com/drive/folders/1KSElhuECbWWDdvKSpkf-KjWQAnHt8f0z",
    "typeFilter": "Presépios",
    "collection": "STL dos Anúncios",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "15% Gyroid",
      "supports": "Suporte em Árvore (45°)",
      "material": "PLA Mármore / Resina",
      "estimatedWeightG": 210
    }
  },
  {
    "id": 83,
    "title": "STL dos Anúncios — Pomba da Paz Divina (Modelo 2)",
    "category": "Santos",
    "format": "STL",
    "downloads": "7,2 mil",
    "downloadsCount": 7200,
    "href": "https://drive.google.com/drive/folders/1Ajc-nE6a-tSUBycgbKXX3XbtQ4TfbxgN",
    "typeFilter": "Estátuas",
    "collection": "STL dos Anúncios",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "15% Gyroid",
      "supports": "Suporte em Árvore (45°)",
      "material": "PLA Mármore / Resina",
      "estimatedWeightG": 210
    }
  },
  {
    "id": 84,
    "title": "STL dos Anúncios — Estátua em Oração (Modelo 3)",
    "category": "Santos",
    "format": "STL",
    "downloads": "11,0 mil",
    "downloadsCount": 11000,
    "href": "https://drive.google.com/drive/folders/1sSx2Yw5ueUUHu87Nw_uGKk1aiUGysQ4c",
    "typeFilter": "Estátuas",
    "collection": "STL dos Anúncios",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "15% Gyroid",
      "supports": "Suporte em Árvore (45°)",
      "material": "PLA Mármore / Resina",
      "estimatedWeightG": 210
    }
  },
  {
    "id": 85,
    "title": "STL dos Anúncios — Busto Clássico Sagrado (Modelo 4)",
    "category": "Santos",
    "format": "STL",
    "downloads": "6,2 mil",
    "downloadsCount": 6200,
    "href": "https://drive.google.com/drive/folders/1w57OYBtZcFn6vEp4J_G075oPdk3zFT42",
    "typeFilter": "Bustos",
    "collection": "STL dos Anúncios",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "15% Gyroid",
      "supports": "Suporte em Árvore (45°)",
      "material": "PLA Mármore / Resina",
      "estimatedWeightG": 210
    }
  },
  {
    "id": 86,
    "title": "STL dos Anúncios — Cruz com Versículo Bíblico (Modelo 5)",
    "category": "Crucifixos",
    "format": "STL",
    "downloads": "11,6 mil",
    "downloadsCount": 11600,
    "href": "https://drive.google.com/drive/folders/1b-IOIl1e3vm15eX4oncWFkKqY5VurYe2",
    "typeFilter": "Estátuas",
    "collection": "STL dos Anúncios",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "15% Gyroid",
      "supports": "Suporte em Árvore (45°)",
      "material": "PLA Mármore / Resina",
      "estimatedWeightG": 210
    }
  },
  {
    "id": 87,
    "title": "STL dos Anúncios — Estátua Devocional Sagrada (Modelo 6)",
    "category": "Santos",
    "format": "STL",
    "downloads": "16,7 mil",
    "downloadsCount": 16700,
    "href": "https://drive.google.com/drive/folders/1YTb6MSkUjvfNeMLI-0fCyQPGoxUkXiDk",
    "typeFilter": "Estátuas",
    "collection": "STL dos Anúncios",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "15% Gyroid",
      "supports": "Suporte em Árvore (45°)",
      "material": "PLA Mármore / Resina",
      "estimatedWeightG": 210
    }
  },
  {
    "id": 88,
    "title": "STL dos Anúncios — Santo com Menino Jesus (Modelo 7)",
    "category": "Jesus Cristo",
    "format": "STL",
    "downloads": "7,3 mil",
    "downloadsCount": 7300,
    "href": "https://drive.google.com/drive/folders/1dnfj6VjE89oqfB5ea_8ySoUI9xXOtsbu",
    "typeFilter": "Estátuas",
    "collection": "STL dos Anúncios",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "15% Gyroid",
      "supports": "Suporte em Árvore (45°)",
      "material": "PLA Mármore / Resina",
      "estimatedWeightG": 210
    }
  },
  {
    "id": 89,
    "title": "STL dos Anúncios — Painel Religioso em Relevo (Modelo 8)",
    "category": "Oratórios",
    "format": "STL",
    "downloads": "12,9 mil",
    "downloadsCount": 12900,
    "href": "https://drive.google.com/drive/folders/1JobgXx72DBlwb5hplZ-VOJHaQ5srempw",
    "typeFilter": "Decoração",
    "collection": "STL dos Anúncios",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "15% Gyroid",
      "supports": "Sem suportes (plano)",
      "material": "PLA Seda Dourado / Madeira",
      "estimatedWeightG": 180
    }
  },
  {
    "id": 90,
    "title": "STL dos Anúncios — Madonna com Menino Jesus (Modelo 9)",
    "category": "Jesus Cristo",
    "format": "STL",
    "downloads": "16,8 mil",
    "downloadsCount": 16800,
    "href": "https://drive.google.com/drive/folders/1cVA9rBFD0AcoOoK0BFK4YQIfGS-hIpqW",
    "typeFilter": "Estátuas",
    "collection": "STL dos Anúncios",
    "isNew": false,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "15% Gyroid",
      "supports": "Suporte em Árvore (45°)",
      "material": "PLA Mármore / Resina",
      "estimatedWeightG": 210
    }
  },
  {
    "id": 91,
    "title": "Pack Premium — As Imagens Mais Procuradas",
    "category": "Santos",
    "format": "3MF / STL",
    "downloads": "34,2 mil",
    "downloadsCount": 34200,
    "href": "https://drive.google.com/drive/folders/1UhhPiqKkKwkaKvBuUIDGoyZUNSMCPEpd",
    "typeFilter": "Estátuas",
    "collection": "Bônus & Packs",
    "isNew": true,
    "printSpec": {
      "layerHeight": "0.12 - 0.16 mm",
      "infill": "15% Gyroid",
      "supports": "Suporte em Árvore (45°)",
      "material": "PLA Mármore / Resina",
      "estimatedWeightG": 210
    }
  }
];

export const SACRED_MODELS: SacredModel[] = [...PEN_HOLDERS, ...DRIVE_MODELS, ...BASE_MODELS];
