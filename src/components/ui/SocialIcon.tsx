import type { SocialLink } from '@/config/site';

export function SocialIcon({ id }: { id: SocialLink['id'] }) {
  switch (id) {
    case 'whatsapp':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20 11.5a8 8 0 0 1-12 7L3 20l1.5-5A8 8 0 1 1 20 11.5Z" />
          <path d="M8 8c0 4 3 7 7 7l1-2-3-1-1 1-2-2 1-1-1-3Z" />
        </svg>
      );
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M14 21v-8h3l.5-4H14V7c0-1 .5-2 2-2h2V1h-3c-4 0-6 2-6 6v2H6v4h3v8Z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <defs>
            <linearGradient id="instagram-color" x1="0" y1="1" x2="1" y2="0">
              <stop stopColor="#ffcc53" />
              <stop offset=".45" stopColor="#f54477" />
              <stop offset="1" stopColor="#a643e8" />
            </linearGradient>
          </defs>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r=".8" />
        </svg>
      );
    case 'youtube':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="2" y="5" width="20" height="14" rx="5" />
          <path d="m10 9 6 3-6 3Z" />
        </svg>
      );
  }
}
