/* ===== Restaurant Adventure – fixed menu categories =====
 * Data only. App code lives in /js.
 * `count` = number of approved items expected in each category (110 total).
 * `folder` = image folder inside /images.
 * `photosReady` = change to true once that category's WebP photos are
 *   uploaded. Until then the cards show the "Photo coming soon" placeholder.
 */
window.RA = window.RA || {};

RA.CATEGORIES = [
  { id: "main",      en: "Main Dishes", ja: "メインディッシュ", count: 35, folder: "main", photosReady: false },
  { id: "fast-food", en: "Fast Food",   ja: "ファストフード",   count: 15, folder: "fast-food", photosReady: false },
  { id: "sides",     en: "Side Dishes", ja: "サイドメニュー",   count: 12, folder: "sides", photosReady: false },
  { id: "soups",     en: "Soups",       ja: "スープ",           count: 8,  folder: "soups", photosReady: false },
  { id: "drinks",    en: "Drinks",      ja: "ドリンク",         count: 15, folder: "drinks", photosReady: false },
  { id: "desserts",  en: "Desserts",    ja: "デザート",         count: 15, folder: "desserts", photosReady: false },
  { id: "sets",      en: "Set Meals",   ja: "セットメニュー",   count: 10, folder: "sets", photosReady: false }
];
