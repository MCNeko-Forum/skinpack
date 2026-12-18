import { t, displayNumber } from '../i18n/i18n.js?v=2';
import { $ } from '../core/dom.js';
import { state, current } from '../core/state.js';

// 3D 预览（skinview3d，自动渲染外层/内层双层皮肤）
let skinViewer = null;
function ensureViewer() {
  if (skinViewer) return;
  skinViewer = new skinview3d.SkinViewer({ canvas: $('viewer'), width: 256, height: 320 });
  skinViewer.animation = new skinview3d.WalkingAnimation();
  // OrbitControls 默认已支持拖拽旋转与滚轮缩放
}

// 只刷新随语言变化的动态文案（分页计数），不要动输入框里的内容
export function updateCounter() {
  const pageCount = state.skins.length + 1; // 皮肤页 + 导入页
  $('counter').textContent = `${displayNumber(state.idx + 1)} / ${displayNumber(pageCount)}`;
}

// addTile 作为最后一页：无皮肤时独占展示，有皮肤时翻页可见
export function render() {
  const s = current();
  const onAddPage = state.idx >= state.skins.length; // 超出最后一页即导入页
  $('viewer').classList.toggle('hidden', onAddPage);
  $('addTile').classList.toggle('hidden', !onAddPage);
  $('skinWarning').classList.toggle('hidden', !s || !s.warning);
  if (s) {
    ensureViewer();
    skinViewer.loadSkin(s.url, { model: s.slim ? 'slim' : 'default' })
      .catch(() => mdui.snackbar({ message: t('skinLoadFailed') }));
  }
  updateCounter();
  // 只有一页（仅导入磁贴）时无需翻页按钮
  const single = state.skins.length + 1 <= 1;
  $('prev').style.visibility = $('next').style.visibility = single ? 'hidden' : 'visible';
  $('prev').disabled = $('next').disabled = single;
  $('delBtn').disabled = !s;
  $('skinName').value = s ? s.name : '';
  $('slim').checked = s ? s.slim : false;
}

export function select(i) { state.idx = Math.max(0, Math.min(i, state.skins.length)); render(); }

$('prev').onclick = () => select(state.idx - 1);
$('next').onclick = () => select(state.idx + 1);

$('skinName').addEventListener('input', () => { const s = current(); if (s) s.name = $('skinName').value; });
$('slim').addEventListener('change', () => { const s = current(); if (s) { s.slim = $('slim').checked; render(); } });
