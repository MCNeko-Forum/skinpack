import { onLanguageChange } from '../i18n/i18n.js?v=2';
import { pageLanguage } from './language.js';
import { render, updateCounter } from '../preview/render.js';
import { syncUsernamePlaceholder } from '../skins/online.js';

// 语言切换后只刷新动态文案（计数、占位符）；静态文案由 i18n 自动刷新，
// 这里不再调用 render()，避免把用户正在输入的皮肤名等表单内容重置掉
onLanguageChange(() => { syncUsernamePlaceholder(); updateCounter(); });
syncUsernamePlaceholder();
render();
pageLanguage.ready.then(() => { syncUsernamePlaceholder(); updateCounter(); }).catch(() => {});
