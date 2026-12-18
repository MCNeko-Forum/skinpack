import { t } from '../i18n/i18n.js?v=2';
import { $ } from '../core/dom.js';
import { state } from '../core/state.js';
import { newUuid } from '../core/compat.js';
import { inAppWebView } from '../ui/clipboard.js';

// 导出 .mcpack
export async function exportPack() {
  if (!state.skins.length) { mdui.snackbar({ message: t('addSkinFirst') }); return; }
  const packName = $('packName').value.trim() || t('defaultPackName');
  $('packName').value = packName;
  const loc = packName.replace(/[^A-Za-z0-9_]/g, '_') || 'Neko_skin_pack';

  const desc = [$('packDesc').value.trim(), '皮肤由 www.mcneko.com/tools/skinpack 生成'].filter(Boolean).join('\n');
  const manifest = {
    format_version: 2,
    header: { name: packName, description: desc, uuid: newUuid(), version: [1, 0, 0] },
    modules: [{ type: 'skin_pack', uuid: newUuid(), version: [1, 0, 0] }],
  };
  const skins = {
    skins: state.skins.map((s, i) => ({
      localization_name: `skin_${i + 1}`,
      geometry: s.slim ? 'geometry.humanoid.customSlim' : 'geometry.humanoid.custom',
      texture: `skin_${i + 1}.png`,
      type: 'free',
    })),
    serialize_name: loc,
    localization_name: loc,
  };
  const langLine = () =>
    `skinpack.${loc}=${packName}\n` + state.skins.map((s, i) => `skin.${loc}.skin_${i + 1}=${s.name || `Skin ${i + 1}`}`).join('\n') + '\n';

  const enc = new TextEncoder();
  const files = [
    { name: 'manifest.json', data: enc.encode(JSON.stringify(manifest, null, 2)) },
    { name: 'skins.json', data: enc.encode(JSON.stringify(skins, null, 2)) },
    ...state.skins.map((s, i) => ({ name: `skin_${i + 1}.png`, data: s.data })),
    { name: 'texts/en_US.lang', data: enc.encode(langLine()) },
    { name: 'texts/zh_CN.lang', data: enc.encode(langLine()) },
    { name: 'pack_icon.png', data: new Uint8Array(await (await fetch('./static/pack_icon.png')).arrayBuffer()) },
  ];
  const fileName = `${packName}.mcpack`;
  // 用 application/zip：套壳 App 下载时按 MIME 猜后缀，octet-stream 会变成 .bin
  const mcpack = new File([createZip(files)], fileName, { type: 'application/zip' });
  // 移动端优先系统分享（保留 .mcpack 文件名不被改成 .zip）；失败则回退下载
  if ('ontouchstart' in window && navigator.canShare && navigator.canShare({ files: [mcpack] })) {
    try {
      await navigator.share({ files: [mcpack], title: packName });
      mdui.snackbar({ message: t('sharedExport') });
      return;
    } catch (err) {
      if (err.name === 'AbortError') return; // 用户取消
      // 分享不可用（如微信内置浏览器），继续走下载
    }
  }
  const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(mcpack), download: fileName });
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  if (inAppWebView()) {
    $('appFileName').textContent = fileName;
    $('appDialog').open = true;
  } else {
    mdui.snackbar({ message: t('exported', { name: packName }) });
  }
}

$('exportBtn').onclick = exportPack;
