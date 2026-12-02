'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { ServiceId } from '@/data/services';
import type { RoomId } from '@/data/rooms';
import { trackEvent } from '@/lib/analytics';

export type ContactTopic = ServiceId | 'general';

export type DialogState =
  | { kind: 'none' }
  | { kind: 'detail'; service: ServiceId }
  | { kind: 'contact'; topic: ContactTopic }
  | { kind: 'callback' }
  | { kind: 'photo' };

interface DialogApi {
  state: DialogState;
  activeRoom: RoomId;
  /** Пользователь сам выбрал номер — тогда подставляем его в форму */
  roomChosen: boolean;
  openDetail: (service: ServiceId) => void;
  openContact: (topic: ContactTopic) => void;
  openCallback: () => void;
  openPhoto: () => void;
  close: () => void;
  selectRoom: (room: RoomId) => void;
}

const DialogContext = createContext<DialogApi | null>(null);

/** Состояние всех модальных окон и выбранного номера. Сами окна — в DialogHost. */
export function DialogProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<DialogState>({ kind: 'none' });
  const [activeRoom, setActiveRoom] = useState<RoomId>('vip');
  const [roomChosen, setRoomChosen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle('modal-open', state.kind !== 'none');
  }, [state.kind]);

  const openDetail = useCallback((service: ServiceId) => {
    trackEvent({ name: 'open_service', params: { service } });
    setState({ kind: 'detail', service });
  }, []);
  const openContact = useCallback((topic: ContactTopic) => setState({ kind: 'contact', topic }), []);
  const openCallback = useCallback(() => setState({ kind: 'callback' }), []);
  const openPhoto = useCallback(() => setState({ kind: 'photo' }), []);
  const close = useCallback(() => setState({ kind: 'none' }), []);
  const selectRoom = useCallback((room: RoomId) => {
    trackEvent({ name: 'select_room', params: { room } });
    setActiveRoom(room);
    setRoomChosen(true);
  }, []);

  const value = useMemo(
    () => ({ state, activeRoom, roomChosen, openDetail, openContact, openCallback, openPhoto, close, selectRoom }),
    [state, activeRoom, roomChosen, openDetail, openContact, openCallback, openPhoto, close, selectRoom],
  );

  return <DialogContext.Provider value={value}>{children}</DialogContext.Provider>;
}

export function useDialogs(): DialogApi {
  const ctx = useContext(DialogContext);
  if (!ctx) throw new Error('useDialogs должен использоваться внутри <DialogProvider>');
  return ctx;
}
