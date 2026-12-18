// 共享状态：皮肤列表与当前页索引
export const state = { skins: [], idx: 0 }; // skins: [{ name, slim, data, url }]

export function current() { return state.skins[state.idx]; }
