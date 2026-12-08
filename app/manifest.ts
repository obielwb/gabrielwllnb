import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name} Newsletter`,
    short_name: 'Newsletter',
    description: site.description,
    start_url: '/',
    display: 'browser',
    background_color: '#fbfbfa',
    theme_color: '#fbfbfa',
    icons: [{ src: '/assets/ink-drop.svg', sizes: 'any', type: 'image/svg+xml' }, { src: '/assets/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  };
}
