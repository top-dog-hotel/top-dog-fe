'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { siteConfig, primaryPhone } from '@/config/site';
import { trackEvent } from '@/lib/analytics';
import { buildCallbackText, buildContactText, isValidPhone, todayIso } from '@/lib/whatsapp';
import type { FormText, ServiceId } from '@/content/types';

type Topic = ServiceId | 'general';

interface Props {
  form: FormText;
  close: string;
  services: { id: ServiceId; name: string }[];
  rooms: string[];
}

const WA_ACTION = `https://wa.me/${siteConfig.whatsappNumber}`;

/**
 * Всё, что на сайте двигается: шапка при прокрутке, мобильное меню, появление блоков,
 * окна заявки и обратного звонка, события аналитики.
 * Кнопки на страницах — обычная разметка с data-contact / data-callback / data-room,
 * поэтому страницы остаются серверными и лёгкими.
 */
export function SiteInteractive({ form, close, services, rooms }: Props) {
  const contactRef = useRef<HTMLDialogElement>(null);
  const callbackRef = useRef<HTMLDialogElement>(null);
  const [topic, setTopic] = useState<Topic>('general');
  const [room, setRoom] = useState('any');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [today, setToday] = useState('');
  const [cbPhone, setCbPhone] = useState('');
  const [cbTime, setCbTime] = useState('');
  const contactText = useRef<HTMLInputElement>(null);
  const callbackText = useRef<HTMLInputElement>(null);
  const phoneInput = useRef<HTMLInputElement>(null);

  // Шапка, меню, появление блоков
  useEffect(() => {
    const body = document.body;
    const header = document.querySelector('.header');
    const sticky = document.querySelector('.sticky-cta');
    const burger = document.querySelector('.burger');
    const onScroll = () => {
      const y = window.scrollY;
      header?.classList.toggle('solid', y > 30 || body.classList.contains('menu-open'));
      sticky?.classList.toggle('show', y > window.innerHeight * 0.55);
    };
    const setMenu = (open: boolean) => {
      body.classList.toggle('menu-open', open);
      burger?.setAttribute('aria-expanded', String(open));
      document.documentElement.style.overflow = open ? 'hidden' : '';
      onScroll();
    };
    const onBurger = () => setMenu(!body.classList.contains('menu-open'));
    const onMenuLink = (e: Event) => {
      if ((e.target as Element).closest('.mobile-menu a')) setMenu(false);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    burger?.addEventListener('click', onBurger);
    document.addEventListener('click', onMenuLink);
    onScroll();

    const reveal = Array.from(document.querySelectorAll('.reveal'));
    let io: IntersectionObserver | undefined;
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver(
        (es) =>
          es.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add('in');
              io?.unobserve(e.target);
            }
          }),
        { rootMargin: '0px 0px -8% 0px' },
      );
      reveal.forEach((el) => io?.observe(el));
    } else reveal.forEach((el) => el.classList.add('in'));

    return () => {
      window.removeEventListener('scroll', onScroll);
      burger?.removeEventListener('click', onBurger);
      document.removeEventListener('click', onMenuLink);
      io?.disconnect();
    };
  }, []);

  // Кнопки «Написать», «Позвонить», карточки услуг, выбор языка
  useEffect(() => {
    const closeMenu = () => {
      document.body.classList.remove('menu-open');
      document.querySelector('.burger')?.setAttribute('aria-expanded', 'false');
      document.documentElement.style.overflow = '';
    };
    const open = (d: HTMLDialogElement | null) => {
      if (!d) return;
      closeMenu();
      if (typeof d.showModal === 'function') d.showModal();
      else d.setAttribute('open', '');
    };
    const onClick = (e: MouseEvent) => {
      const t = e.target as Element;
      const c = t.closest<HTMLElement>('[data-contact]');
      if (c) {
        e.preventDefault();
        const id = c.dataset.contact as Topic;
        const r = c.dataset.room;
        // Гостиница — через окно (даты и номер помогают ответить сразу).
        // Остальное — сразу в WhatsApp с готовым первым сообщением, без лишнего шага.
        if (id !== 'hotel' && !r) {
          const serviceName = services.find((s) => s.id === id)?.name;
          const url = `${WA_ACTION}?text=${encodeURIComponent(buildContactText(form.msg, { serviceName }))}`;
          const w = window.open(url, '_blank');
          if (w) {
            w.opener = null;
            closeMenu();
            trackEvent({ name: 'generate_lead', params: { method: 'whatsapp_direct', service: id } });
            return;
          }
        }
        setTopic(services.some((s) => s.id === id) ? id : 'general');
        setRoom(r && rooms.includes(r) ? r : 'any');
        if (r) trackEvent({ name: 'select_room', params: { room: r } });
        setError('');
        setToday(todayIso());
        open(contactRef.current);
        return;
      }
      if (t.closest('[data-callback]')) {
        e.preventDefault();
        open(callbackRef.current);
        return;
      }
      const tel = t.closest<HTMLAnchorElement>('a[href^="tel:"]');
      if (tel) {
        trackEvent({ name: 'click_to_call', params: { phone: tel.href.replace('tel:', ''), place: tel.dataset.place ?? 'page' } });
        return;
      }
      const card = t.closest<HTMLElement>('[data-service]');
      if (card?.dataset.service) {
        trackEvent({ name: 'open_service', params: { service: card.dataset.service } });
        return;
      }
      const lang = t.closest<HTMLAnchorElement>('.langs a');
      if (lang?.hreflang) trackEvent({ name: 'change_language', params: { language: lang.hreflang } });
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [services, rooms, form.msg]);

  const closeDialog = (d: HTMLDialogElement | null) => {
    if (!d) return;
    if (typeof d.close === 'function') d.close();
    else d.removeAttribute('open');
  };
  const onBackdrop = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === e.currentTarget) closeDialog(e.currentTarget);
  };

  const isHotel = topic === 'hotel';

  // Форма уходит обычной отправкой на wa.me (работает и там, где блокируют всплывающие окна);
  // перед отправкой подставляем готовый текст в скрытое поле.
  const submitContact = (e: FormEvent<HTMLFormElement>) => {
    if (isHotel && from && to && to < from) {
      e.preventDefault();
      setError(form.msg.err_dates);
      return;
    }
    const serviceName = services.find((s) => s.id === topic)?.name;
    if (contactText.current) {
      contactText.current.value = buildContactText(form.msg, {
        serviceName,
        stay: isHotel ? { from, to, room: room === 'any' ? '' : room } : undefined,
        note,
      });
    }
    trackEvent({ name: 'generate_lead', params: { method: 'whatsapp_form', service: topic } });
    window.setTimeout(() => closeDialog(contactRef.current), 300);
  };

  const submitCallback = (e: FormEvent<HTMLFormElement>) => {
    const input = phoneInput.current;
    if (!isValidPhone(cbPhone)) {
      e.preventDefault();
      input?.setCustomValidity(form.msg.err_phone);
      input?.reportValidity();
      return;
    }
    if (callbackText.current) callbackText.current.value = buildCallbackText(form.msg, cbPhone, cbTime);
    trackEvent({ name: 'generate_lead', params: { method: 'callback', service: 'callback' } });
    window.setTimeout(() => closeDialog(callbackRef.current), 300);
  };

  return (
    <>
      <dialog id="contact-dialog" aria-labelledby="dlg-title" ref={contactRef} onClick={onBackdrop}>
        <button className="dlg-close" aria-label={close} onClick={() => closeDialog(contactRef.current)}>
          ×
        </button>
        <div className="dlg light">
          <span className="eyebrow">{form.eyebrow}</span>
          <h2 id="dlg-title">{form.title}</h2>
          <p className="desc">{form.desc}</p>
          <form id="contact-form" action={WA_ACTION} method="get" target="_blank" rel="noopener" onSubmit={submitContact}>
            <input type="hidden" name="text" ref={contactText} />
            <div className="field">
              <label htmlFor="f-service">{form.service}</label>
              <select id="f-service" value={topic} onChange={(e) => { setTopic(e.target.value as Topic); setError(''); }}>
                <option value="general">{form.general}</option>
                {services.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>
            <div id="f-stay" hidden={!isHotel}>
              <div className="grid2">
                <div className="field">
                  <label htmlFor="f-from">{form.from}</label>
                  <input type="date" id="f-from" min={today || undefined} value={from} onChange={(e) => { setFrom(e.target.value); setError(''); }} />
                </div>
                <div className="field">
                  <label htmlFor="f-to">{form.to}</label>
                  <input type="date" id="f-to" min={from || today || undefined} value={to} onChange={(e) => { setTo(e.target.value); setError(''); }} />
                </div>
              </div>
              <div className="field">
                <label htmlFor="f-room">{form.room}</label>
                <select id="f-room" value={room} onChange={(e) => setRoom(e.target.value)}>
                  <option value="any">{form.roomAny}</option>
                  {rooms.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="field">
              <label htmlFor="f-note">
                {form.note} <small>{form.optional}</small>
              </label>
              <textarea id="f-note" rows={3} maxLength={1000} placeholder={form.notePlaceholder} value={note} onChange={(e) => setNote(e.target.value)} />
            </div>
            <p className="form-error" role="alert" hidden={!error}>
              {error}
            </p>
            <button className="btn btn-dark btn-full" type="submit">
              {form.submit}
            </button>
            <p className="form-note">{form.hint}</p>
            <a className="form-alt" href={`tel:${primaryPhone.tel}`} data-place="form">
              {form.orCall}: {primaryPhone.display}
            </a>
          </form>
        </div>
      </dialog>

      <dialog id="callback-dialog" aria-labelledby="cb-title" ref={callbackRef} onClick={onBackdrop}>
        <button className="dlg-close" aria-label={close} onClick={() => closeDialog(callbackRef.current)}>
          ×
        </button>
        <div className="dlg light">
          <span className="eyebrow">{form.eyebrow}</span>
          <h2 id="cb-title">{form.cbTitle}</h2>
          <p className="desc">{form.cbDesc}</p>
          <form id="callback-form" action={WA_ACTION} method="get" target="_blank" rel="noopener" onSubmit={submitCallback}>
            <input type="hidden" name="text" ref={callbackText} />
            <div className="field">
              <label htmlFor="cb-phone">{form.cbPhone}</label>
              <input
                id="cb-phone"
                ref={phoneInput}
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="+374 …"
                required
                maxLength={30}
                value={cbPhone}
                onChange={(e) => { setCbPhone(e.target.value); e.target.setCustomValidity(''); }}
              />
            </div>
            <div className="field">
              <label htmlFor="cb-time">
                {form.cbTime} <small>{form.optional}</small>
              </label>
              <input id="cb-time" type="text" maxLength={150} placeholder={form.cbTimePlaceholder} value={cbTime} onChange={(e) => setCbTime(e.target.value)} />
            </div>
            <button className="btn btn-dark btn-full" type="submit">
              {form.cbSubmit}
            </button>
            <p className="form-note">{form.cbHint}</p>
          </form>
        </div>
      </dialog>
    </>
  );
}
