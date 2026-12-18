// 从 PNG 字节读取宽高。
export function imageSize(data) {
  // PNG 宽高固定在 IHDR：偏移 16~24
  const view = new DataView(data.buffer, data.byteOffset, 24);
  return { w: view.getUint32(16), h: view.getUint32(20) };
}
