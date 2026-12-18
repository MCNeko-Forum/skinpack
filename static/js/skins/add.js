import { t } from '../i18n/i18n.js?v=2';
import { $ } from '../core/dom.js';
import { state } from '../core/state.js';
import { readBytes, decodeImage } from '../core/compat.js';
import { imageSize } from '../core/png.js';
import { render } from '../preview/render.js';
import { importPackBytes } from './import-pack.js';

// 添加皮肤：校验、识别、入列、渲染（本地文件与网络下载共用）
export async function addSkinData(data, baseName) {
  const dim = imageSize(data);
  const square = dim.w === dim.h;
  const twoToOne = dim.w === dim.h * 2 && !(dim.w === 128 && dim.h === 64);
  if (!square && !twoToOne) {
    mdui.snackbar({ message: t('unsupportedSize', { name: baseName, w: dim.w, h: dim.h }) });
    return false;
  }
  const warning = !((dim.w === 64 && [32, 64].includes(dim.h)) || (dim.w === 128 && dim.h === 128));
  const slim = await detectSlim(data);
  if (slim) mdui.snackbar({ message: t('slimDetected', { name: baseName }) });
  state.skins.push({ name: baseName || t('defaultSkinName', { n: state.skins.length + 1 }), slim, warning, data, url: URL.createObjectURL(new Blob([data], { type: 'image/png' })) });
  state.idx = state.skins.length - 1;
  render();
  return true;
}

// addTile 点击：合并打开皮肤/皮肤包选择器，按文件内容分发
$('addTile').onclick = () => $('fileInput').click();
$('importBtn').onclick = () => $('fileInput').click();

// 文件分发：zip→皮肤包，PNG→皮肤，其他图片→转 PNG
async function handleFiles(files) {
  for (const file of files) {
    const data = await readBytes(file);
    if (data[0] === 0x50 && data[1] === 0x4b) { await importPackBytes(data, file.name); continue; } // zip 魔数 PK
    let png = data;
    const base = file.name.replace(/\.(png|jpe?g|webp|gif|bmp)$/i, '');
    // 按内容而非文件名判断格式：PNG 魔数 89 50 4E 47
    if (!(data[0] === 0x89 && data[1] === 0x50 && data[2] === 0x4e && data[3] === 0x47)) {
      if (!file.type.startsWith('image/')) { mdui.snackbar({ message: t('notImage', { name: file.name }) }); continue; }
      mdui.snackbar({ message: t('convertedToPng', { name: file.name, type: file.type || t('otherFormat') }) });
      png = await toPngBytes(file);
    }
    await addSkinData(png, base);
  }
}

$('fileInput').onchange = async (e) => {
  await handleFiles(e.target.files);
  e.target.value = '';
};

// 拖放导入：整页可拖，松手即加入
document.body.addEventListener('dragover', (e) => { e.preventDefault(); });
document.body.addEventListener('drop', async (e) => {
  e.preventDefault();
  if (e.dataTransfer.files.length) await handleFiles(e.dataTransfer.files);
});

// 其他图片格式 → PNG（经 canvas 重编码，透明通道保留）
async function toPngBytes(file) {
  const bmp = await decodeImage(file);
  const c = document.createElement('canvas');
  c.width = bmp.width; c.height = bmp.height;
  c.getContext('2d').drawImage(bmp, 0, 0);
  if (bmp.close) bmp.close();
  const blob = await new Promise(r => c.toBlob(r, 'image/png'));
  return readBytes(blob);
}

// 纤细模型启发式识别：纤细手臂宽 3px（经典为 4px），
// 其右臂顶/底面纹理在 (50,16)-(52,20) 区域留空 → 全透明即判定纤细。
// ponytail: 仅检测这一个矩形，极端手绘皮肤可能误判，用户可用开关手动纠正。
const detectCanvas = document.createElement('canvas');
async function detectSlim(data) {
  const bmp = await decodeImage(new Blob([data], { type: 'image/png' }));
  detectCanvas.width = bmp.width; detectCanvas.height = bmp.height;
  const ctx = detectCanvas.getContext('2d', { willReadFrequently: true });
  ctx.clearRect(0, 0, detectCanvas.width, detectCanvas.height);
  ctx.drawImage(bmp, 0, 0);
  if (bmp.close) bmp.close();
  const s = detectCanvas.width / 64;
  const px = ctx.getImageData(50 * s, 16 * s, 2 * s, 4 * s).data;
  for (let i = 3; i < px.length; i += 4) if (px[i] !== 0) return false; // 有不透明像素 → 经典
  return true;
}
