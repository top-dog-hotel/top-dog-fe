import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Top Dog',
    short_name: 'Top Dog',
    start_url: '/',
    display: 'standalone',
    background_color: '#050505',
    theme_color: '#050505',
    icons: [{ src: '/assets/topdog-official-180.png', sizes: '180x180', type: 'image/png' }],
  };
}
