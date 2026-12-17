/**
 * Images du site. Elles sont servies par le CDN d'images de la plateforme
 * (redimensionnées et converties en WebP à la volée).
 * Pour les auto-héberger plus tard : déposer les fichiers dans /public/img/
 * et remplacer `cdn(...)` par '/img/nom-du-fichier'.
 */
const MAIN = 'n5nSYUypF6UZqRYSDEwo';

export const cdn = (file: string, width = 1200, bucket = MAIN) =>
  `https://images.leadconnectorhq.com/image/f_webp/q_80/r_${width}/u_https://assets.cdn.filesafe.space/${bucket}/media/${file}`;

export const media = {
  logo: cdn('028a31eb-efae-4cd6-9b86-4449485c4b17.svg', 640),
  dashboard: '/img/rdvmaker-dashboard.webp',
  geoffreyPortrait: '/img/geoffrey-hero-crop-v2.webp',
  geoffreyStanding: '/img/geoffrey-about.webp',
  geoffreyAvatar: '/img/geoffrey-avatar-v3.webp',
  translations: '/img/traductions-ghl-2col.webp',
  booking: cdn('2b25bd80-6513-4dee-acfb-0782b93b4807.svg', 1200),
  social: cdn('1a2d1dc3-8c37-4984-b321-408f5cb706a6.svg', 1200),
  workflow: cdn('f2c9a88a-f0f4-422b-8514-27d489c00d42.svg', 1200),
  crm: cdn('c34ec02c-3d2c-4c46-9080-d88e285a98b4.svg', 1200),
  payments: cdn('548e0ae6-1216-421d-806d-5b63a926d6a6.svg', 1200),
  reviews: cdn('90e4caa5-e897-4d8a-8c1a-9c94144b249a.svg', 1200),
  googleBadge: cdn('66b21c57292edfbac861e115.png', 640),
  googleIcon: cdn('c6ddfb42-ec4d-4e5f-885c-452af2fc2e2a.svg', 120),
  wistiaThumb: 'https://fast.wistia.com/embed/medias/03knjufe5c/swatch',
};
