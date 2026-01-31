import { register, init, getLocaleFromNavigator } from 'svelte-i18n';

register('ja', () => import('./ja.json'));

init({
  fallbackLocale: 'ja',
  initialLocale: getLocaleFromNavigator(),
});
