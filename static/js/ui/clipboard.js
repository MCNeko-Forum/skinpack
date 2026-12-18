import { t } from '../i18n/i18n.js?v=2';
import { $ } from '../core/dom.js';

// Android WebView（套壳 App）的下载由宿主 App 处理，blob 地址拿不到 download 属性里的文件名，
// 只能按 MIME 猜后缀，因此导出后要提示用户手动重命名。
export function inAppWebView() {
  const ua = navigator.userAgent;
  return /Android/i.test(ua) && (/;\s*wv\)/i.test(ua) || (typeof navigator.canShare !== 'function' && 'ontouchstart' in window));
}

function copyText(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    return navigator.clipboard.writeText(text).then(() => true, () => legacyCopy(text));
  }
  return Promise.resolve(legacyCopy(text));
}

function legacyCopy(text) {
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}

$('appClose').onclick = () => { $('appDialog').open = false; };
$('appCopy').onclick = async () => {
  const ok = await copyText($('appFileName').textContent);
  mdui.snackbar({ message: t(ok ? 'fileNameCopied' : 'copyFailed') });
};
