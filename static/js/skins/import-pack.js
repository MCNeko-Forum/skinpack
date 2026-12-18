import { t } from '../i18n/i18n.js?v=2';
import { $ } from '../core/dom.js';
import { state } from '../core/state.js';
import { imageSize } from '../core/png.js';
import { render } from '../preview/render.js';

// 导入皮肤包：解析 zip → manifest / skins.json / 语言文件 / PNG 重建列表
export async function importPackBytes(bytes, filename) {
  try {
    const entries = await parseZip(bytes);
    const map = Object.fromEntries(entries.map(en => [en.name, en.data]));
    const dec = new TextDecoder();
    const manifest = JSON.parse(dec.decode(map['manifest.json']));
    const skins = JSON.parse(dec.decode(map['skins.json']));
    // 皮肤名优先取中文语言文件
    const names = {};
    if (map['texts/zh_CN.lang']) dec.decode(map['texts/zh_CN.lang']).split('\n').forEach(l => {
      const m = l.match(/^skin\.[^.]+\.([^=]+)=(.+)$/); if (m) names[m[1].trim()] = m[2].trim();
    });
    // 追加到现有列表，不覆盖已有皮肤
    const offset = state.skins.length;
    const added = skins.skins.flatMap((sk, i) => {
      const data = map[sk.texture];
      if (!data) return [];
      const blob = new Blob([data], { type: 'image/png' });
      const dim = imageSize(data);
      const warning = !((dim.w === 64 && [32, 64].includes(dim.h)) || (dim.w === 128 && dim.h === 128));
      return [{ name: names[sk.localization_name] || t('defaultSkinName', { n: offset + i + 1 }), slim: sk.geometry === 'geometry.humanoid.customSlim', warning, data: new Uint8Array(data), url: URL.createObjectURL(blob) }];
    });
    state.skins.push(...added);
    const header = manifest.header || {};
    if (!$('packName').value.trim()) $('packName').value = header.name || '';
    if (!$('packDesc').value.trim()) $('packDesc').value = (header.description || '').replace(/\n?皮肤由 www\.mcneko\.com\/tools\/skinpack 生成\s*/, '').trim();
    state.idx = state.skins.length - added.length; // 定位到新导入的第一张
    render();
    mdui.snackbar({ message: t('packImported', { n: added.length, total: state.skins.length }) });
  } catch (err) {
    mdui.snackbar({ message: t('packImportFailed', { name: filename, reason: err.message || t('unparsable') }) });
  }
}
