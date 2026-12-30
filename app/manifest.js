export default function manifest() {
  return {
    name: 'Yaa Creations',
    short_name: 'Yaa Creations',
    description: 'AI products and custom software, from Rasipuram to the World.',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#080131',
    icons: [
      { src: '/mark.svg', sizes: 'any', type: 'image/svg+xml' },
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' },
    ],
  };
}
