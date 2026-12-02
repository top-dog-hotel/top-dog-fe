/** Категории номеров гостиницы. Тексты — messages → hotel.rooms.<id>. */
export const ROOM_IDS = ['vip', 'comfort', 'standard'] as const;

export type RoomId = (typeof ROOM_IDS)[number];

export interface Room {
  id: RoomId;
  /** Название категории — одинаково на всех языках */
  name: 'VIP' | 'Comfort' | 'Standard';
  image: string;
  width: number;
  height: number;
}

export const rooms: Record<RoomId, Room> = {
  vip: { id: 'vip', name: 'VIP', image: '/assets/room-vip-v2.webp', width: 1312, height: 1199 },
  comfort: { id: 'comfort', name: 'Comfort', image: '/assets/room-comfort-approved.webp', width: 1312, height: 1199 },
  standard: { id: 'standard', name: 'Standard', image: '/assets/room-standard.webp', width: 1254, height: 1254 },
};

/** Порядок в списке категорий (от простой к премиальной) */
export const ROOM_ORDER_ASC: RoomId[] = ['standard', 'comfort', 'vip'];
