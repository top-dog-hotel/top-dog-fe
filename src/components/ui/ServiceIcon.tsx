import type { ServiceId } from '@/data/services';

const paths: Record<ServiceId, React.ReactNode> = {
  training: <path d="M9 30c0-9 4-12 11-12s11 3 11 12M15 18l-3-8 8 3 8-3-3 8M17 23h.01M24 23h.01M19 28h3M5 34h30M6 8l3-3m23 3-3-3" />,
  hotel: <path d="M7 34V15l13-9 13 9v19M13 34V22h14v12M4 34h32M17 15h6" />,
  daycare: (
    <>
      <circle cx="20" cy="20" r="8" />
      <path d="M20 4v4m0 24v4M4 20h4m24 0h4M9 9l3 3m16 16 3 3M9 31l3-3m16-16 3-3" />
    </>
  ),
  extras: <path d="M15 7h10v8h8v10h-8v8H15v-8H7V15h8Z" />,
  grooming: (
    <>
      <circle cx="11" cy="29" r="5" />
      <circle cx="29" cy="29" r="5" />
      <path d="m14 25 16-19M26 25 10 6M20 18l-1 1" />
    </>
  ),
  events: <path d="m12 8 21 19-27 8 6-27ZM17 13l-4 19m11-13-4 11M27 5l-2 6m9-1-4 3m5 6h-5M7 5l-3 3" />,
  education: <path d="m3 14 17-8 17 8-17 8-17-8ZM10 18v10c6 6 14 6 20 0V18M36 16v12" />,
  charity: <path d="M20 34 6 21C-5 9 12-1 20 12 28-1 45 9 34 21L20 34Z" />,
};

export function ServiceIcon({ id }: { id: ServiceId }) {
  return (
    <svg className="service-icon" viewBox="0 0 40 40" aria-hidden="true">
      {paths[id]}
    </svg>
  );
}
