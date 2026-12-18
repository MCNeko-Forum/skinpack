import { $ } from '../core/dom.js';
import { state, current } from '../core/state.js';
import { render } from '../preview/render.js';

// 删除当前（二次确认）
$('delBtn').onclick = () => { $('delDialog').open = true; };
$('delCancel').onclick = () => { $('delDialog').open = false; };
$('delConfirm').onclick = () => {
  $('delDialog').open = false;
  const s = current();
  if (!s) return;
  URL.revokeObjectURL(s.url);
  state.skins.splice(state.idx, 1);
  state.idx = Math.min(state.idx, state.skins.length - 1);
  if (state.idx < 0) state.idx = 0;
  render();
};
