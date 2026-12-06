import { FloorDef } from '../types';

export const FLOOR_HEIGHT_METERS = 700;
export const TOTAL_FLOORS = 40;

export const FLOORS: FloorDef[] = [
  { floor: 1, name: 'Солнечный луг', baseBiome: 'meadow', skyTop: 0x67c5ff, skyBottom: 0xdff5ff, platTint: 0xffffff, ambientColor: 0xfff5b8, ambientKind: 'petal' },
  { floor: 2, name: 'Клеверные холмы', baseBiome: 'meadow', skyTop: 0x5abdf8, skyBottom: 0xd4f7e4, platTint: 0xeaffea, ambientColor: 0xb8ffcb, ambientKind: 'petal' },
  { floor: 3, name: 'Берёзовая роща', baseBiome: 'meadow', skyTop: 0x72d0ff, skyBottom: 0xf4ffe0, platTint: 0xf5ffe8, ambientColor: 0xe6ffb3, ambientKind: 'petal' },
  { floor: 4, name: 'Ягодная поляна', baseBiome: 'meadow', skyTop: 0x7dbdff, skyBottom: 0xffe4ec, platTint: 0xffeef4, ambientColor: 0xffa6c9, ambientKind: 'petal' },
  { floor: 5, name: 'Ветряные мельницы', baseBiome: 'meadow', skyTop: 0x5cb3f2, skyBottom: 0xfff1cc, platTint: 0xfff6dd, ambientColor: 0xffffff, ambientKind: 'cloud' },
  { floor: 6, name: 'Радужный водопад', baseBiome: 'meadow', skyTop: 0x4cc9f0, skyBottom: 0xd0f4ff, platTint: 0xd8f8ff, ambientColor: 0x80ffea, ambientKind: 'bubble' },
  { floor: 7, name: 'Туманные скалы', baseBiome: 'clouds', skyTop: 0x7c9eb2, skyBottom: 0xdce6ed, platTint: 0xdce4ea, ambientColor: 0xe8f1f5, ambientKind: 'cloud' },
  { floor: 8, name: 'Лавандовый пик', baseBiome: 'clouds', skyTop: 0x8c7ae6, skyBottom: 0xf0dcff, platTint: 0xf0e0ff, ambientColor: 0xdfb8ff, ambientKind: 'petal' },
  { floor: 9, name: 'Облачное королевство', baseBiome: 'clouds', skyTop: 0x6ea8fe, skyBottom: 0xffffff, platTint: 0xffffff, ambientColor: 0xffffff, ambientKind: 'cloud' },
  { floor: 10, name: 'Грозовой фронт', baseBiome: 'clouds', skyTop: 0x4d6285, skyBottom: 0x99b1cf, platTint: 0xd0dff2, ambientColor: 0xfff078, ambientKind: 'spark' },
  { floor: 11, name: 'Небесный архипелаг', baseBiome: 'clouds', skyTop: 0x4aa9ff, skyBottom: 0xcceeff, platTint: 0xdbf4ff, ambientColor: 0xffffff, ambientKind: 'cloud' },
  { floor: 12, name: 'Воздушная гавань', baseBiome: 'clouds', skyTop: 0x5680e9, skyBottom: 0xc1c8e4, platTint: 0xe6ecff, ambientColor: 0xffe6a3, ambientKind: 'spark' },
  { floor: 13, name: 'Закатные шпили', baseBiome: 'clouds', skyTop: 0xd4618b, skyBottom: 0xffc082, platTint: 0xffe3c8, ambientColor: 0xffd180, ambientKind: 'ember' },
  { floor: 14, name: 'Янтарные дюны', baseBiome: 'clouds', skyTop: 0xe08a3c, skyBottom: 0xffe6a8, platTint: 0xffeeC2, ambientColor: 0xffd875, ambientKind: 'petal' },
  { floor: 15, name: 'Каньон ветров', baseBiome: 'clouds', skyTop: 0xc46747, skyBottom: 0xf7c594, platTint: 0xf9d5bd, ambientColor: 0xffcfa3, ambientKind: 'cloud' },
  { floor: 16, name: 'Хрустальные пещеры', baseBiome: 'clouds', skyTop: 0x3b82ad, skyBottom: 0x9ed4e8, platTint: 0xc4f3ff, ambientColor: 0x80faff, ambientKind: 'spark' },
  { floor: 17, name: 'Ледяные вершины', baseBiome: 'clouds', skyTop: 0x4ea8de, skyBottom: 0xe8f9ff, platTint: 0xd6f4ff, ambientColor: 0xffffff, ambientKind: 'snow' },
  { floor: 18, name: 'Северное сияние', baseBiome: 'cosmos', skyTop: 0x263a6b, skyBottom: 0x38a88b, platTint: 0xc2ffef, ambientColor: 0x7affdf, ambientKind: 'snow' },
  { floor: 19, name: 'Морозная цитадель', baseBiome: 'clouds', skyTop: 0x396070, skyBottom: 0xb8e6e8, platTint: 0xd2f5f9, ambientColor: 0xe0fbff, ambientKind: 'snow' },
  { floor: 20, name: 'Вулканический кратер', baseBiome: 'cosmos', skyTop: 0x6b2828, skyBottom: 0xd95b38, platTint: 0xffc7b5, ambientColor: 0xff8c4d, ambientKind: 'ember' },
  { floor: 21, name: 'Огненные реки', baseBiome: 'cosmos', skyTop: 0x852b22, skyBottom: 0xf5783d, platTint: 0xffd3b0, ambientColor: 0xffb84d, ambientKind: 'ember' },
  { floor: 22, name: 'Пепельная кузня', baseBiome: 'cosmos', skyTop: 0x4f4343, skyBottom: 0xa66349, platTint: 0xe3c2b3, ambientColor: 0xffa05c, ambientKind: 'ember' },
  { floor: 23, name: 'Изумрудные джунгли', baseBiome: 'meadow', skyTop: 0x25824d, skyBottom: 0x8fd9ae, platTint: 0xc4f7d1, ambientColor: 0xb5ffab, ambientKind: 'petal' },
  { floor: 24, name: 'Грибной лес', baseBiome: 'clouds', skyTop: 0x67397a, skyBottom: 0xd1addf, platTint: 0xf0dcff, ambientColor: 0xffb3f7, ambientKind: 'bubble' },
  { floor: 25, name: 'Светящаяся чаща', baseBiome: 'cosmos', skyTop: 0x1a5173, skyBottom: 0x2299a6, platTint: 0xb0f9ff, ambientColor: 0x7affdf, ambientKind: 'bubble' },
  { floor: 26, name: 'Затерянный храм', baseBiome: 'clouds', skyTop: 0x826d38, skyBottom: 0xe8deb3, platTint: 0xf7ecc4, ambientColor: 0xffe478, ambientKind: 'spark' },
  { floor: 27, name: 'Паровой мегаполис', baseBiome: 'clouds', skyTop: 0x735445, skyBottom: 0xd6b087, platTint: 0xf0d8bd, ambientColor: 0xffe0b8, ambientKind: 'cloud' },
  { floor: 28, name: 'Медный часовой мир', baseBiome: 'clouds', skyTop: 0x8f5b33, skyBottom: 0xedc48e, platTint: 0xf9dfb8, ambientColor: 0xffd166, ambientKind: 'spark' },
  { floor: 29, name: 'Неоновый квартал', baseBiome: 'cosmos', skyTop: 0x2e1a59, skyBottom: 0x8538b5, platTint: 0xf3b8ff, ambientColor: 0xff70f3, ambientKind: 'spark' },
  { floor: 30, name: 'Кибер-магистраль', baseBiome: 'cosmos', skyTop: 0x1a3559, skyBottom: 0x2884bf, platTint: 0xb0e9ff, ambientColor: 0x66f3ff, ambientKind: 'spark' },
  { floor: 31, name: 'Лазерная арена', baseBiome: 'cosmos', skyTop: 0x3b1866, skyBottom: 0xad62e6, platTint: 0xe7c4ff, ambientColor: 0xff6699, ambientKind: 'spark' },
  { floor: 32, name: 'Стратосфера', baseBiome: 'cosmos', skyTop: 0x1c2a4d, skyBottom: 0x4f6a8a, platTint: 0xcce0ff, ambientColor: 0xffffff, ambientKind: 'star' },
  { floor: 33, name: 'Орбитальная станция', baseBiome: 'cosmos', skyTop: 0x212f47, skyBottom: 0x4b6580, platTint: 0xd8e8f5, ambientColor: 0x8ae6ff, ambientKind: 'spark' },
  { floor: 34, name: 'Лунные кратеры', baseBiome: 'cosmos', skyTop: 0x2a314d, skyBottom: 0x727da1, platTint: 0xe0e5f0, ambientColor: 0xebeffa, ambientKind: 'star' },
  { floor: 35, name: 'Пояс астероидов', baseBiome: 'cosmos', skyTop: 0x3a2a45, skyBottom: 0x856479, platTint: 0xebd6e0, ambientColor: 0xffc294, ambientKind: 'star' },
  { floor: 36, name: 'Кольца Сатурна', baseBiome: 'cosmos', skyTop: 0x402f52, skyBottom: 0xc99d6b, platTint: 0xffe9c4, ambientColor: 0xffe28a, ambientKind: 'star' },
  { floor: 37, name: 'Туманность Ориона', baseBiome: 'cosmos', skyTop: 0x311852, skyBottom: 0xbd5391, platTint: 0xffcceb, ambientColor: 0xff99de, ambientKind: 'star' },
  { floor: 38, name: 'Звёздный космос', baseBiome: 'cosmos', skyTop: 0x1b204d, skyBottom: 0x3f4fa8, platTint: 0xd1daff, ambientColor: 0xfff59d, ambientKind: 'star' },
  { floor: 39, name: 'Горизонт событий', baseBiome: 'cosmos', skyTop: 0x221240, skyBottom: 0x672ca8, platTint: 0xdcc4ff, ambientColor: 0xc29eff, ambientKind: 'spark' },
  { floor: 40, name: 'Трон Абсолюта', baseBiome: 'cosmos', skyTop: 0x351b59, skyBottom: 0xe0b134, platTint: 0xfff3c4, ambientColor: 0xffe066, ambientKind: 'star' },
];

export function getFloorForAltitude(meters: number): FloorDef {
  const rawIndex = Math.floor(Math.max(0, meters) / FLOOR_HEIGHT_METERS);
  const clamped = Math.min(TOTAL_FLOORS - 1, rawIndex);
  return FLOORS[clamped];
}
