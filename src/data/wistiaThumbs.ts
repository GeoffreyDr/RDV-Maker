/* Miniatures Wistia (récupérées via l'oEmbed Wistia le 18/12/2026).
   Pour une nouvelle vidéo : https://fast.wistia.com/oembed?url=https://home.wistia.com/medias/<id> → thumbnail_url. */
export const wistiaThumbs: Record<string, string> = {
  att9acligp: '8c65bae77f2b38f010a7c6fc5630f4e6',
  '03knjufe5c': 'a832e076d32950b6362e0fe217af49a8',
  ooepxt0rvm: '40f4f3d8fe4b7df25226ca7c11f051a3',
  vvh2dcpljd: '9b8e27ac5f7f8910a48f9e1394c34cf7',
  '37mqalmqt9': 'a29883d280cc9f9f37244459a6b4e90b',
  zgvw6oz4h3: 'e6174eb92623484e73cb04ae4ed89853',
  m5ewq7qjzw: 'ee0455694f4999938996988361b39a9a',
  dwv6dcxq15: '90c8f660f082b79eae02072fd37fca41',
  d9o5q0cblb: '0770791096c40240b7dad4ba5765775d',
  deosojl47v: 'e8cc13b37ef43ebea48682dbe41ea374',
  '3mmmi9rnv8': '0762103e283c2d6423c2868aa575fff9',
  r22j2uvr7x: '8a933c3b49e4ebc7e4930e4251fc22ef',
  '79t2kwrgne': '8c3b58ac511a4c2427a70e8643fcccdb',
};

export const wistiaThumb = (id: string, w: number) => {
  const h = wistiaThumbs[id];
  return h ? `https://embed-ssl.wistia.com/deliveries/${h}.webp?image_crop_resized=${w}x${Math.round((w * 9) / 16)}` : `https://fast.wistia.com/embed/medias/${id}/swatch`;
};
