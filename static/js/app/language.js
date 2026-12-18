import { t, setupPageLanguage } from '../i18n/i18n.js?v=2';

export const pageLanguage = setupPageLanguage({ titleKey: 'pageTitle', descriptionKey: 'pageDescription' });
// 单选菜单在选中项变化时派发 change；菜单项内部焦点元素会拦截 click。
const languageMenu = document.querySelector('.language-menu');
languageMenu?.addEventListener('change', async () => {
  const code = languageMenu.value;
  if (!code) return;
  try {
    await pageLanguage.change(code);
  } catch (err) {
    mdui.snackbar({ message: t('languageFailed', { reason: err.message }) });
  }
});
