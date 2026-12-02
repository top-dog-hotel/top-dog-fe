import type messages from '../../messages/ru.json';
import type { routing } from './routing';

// Типизация ключей: опечатка в t('...') ловится при сборке.
declare module 'next-intl' {
  interface AppConfig {
    Locale: (typeof routing.locales)[number];
    Messages: typeof messages;
  }
}
