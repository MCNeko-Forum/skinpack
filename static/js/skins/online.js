import { t } from '../i18n/i18n.js?v=2';
import { $ } from '../core/dom.js';
import { addSkinData } from './add.js';

// 下载皮肤 PNG 并校验文件签名
async function fetchSkinPng(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(t('pngDownloadFailed', { status: res.status }));
  const data = new Uint8Array(await res.arrayBuffer());
  if (!(data[0] === 0x89 && data[1] === 0x50 && data[2] === 0x4e && data[3] === 0x47)) {
    throw new Error(t('invalidPng'));
  }
  return data;
}

// Java 版：MineTools 查 UUID（Mojang 官方 API 无 CORS）→ 官方纹理地址下载
async function fetchJavaSkin(name) {
  const res = await fetch(`https://api.minetools.eu/uuid/${encodeURIComponent(name)}`);
  if (!res.ok) throw new Error(t('javaServiceUnavailable'));
  const info = await res.json();
  if (!info.id || info.status === 'ERR') throw new Error(t('javaUserNotFound', { name }));

  const profileRes = await fetch(`https://api.minetools.eu/profile/${info.id}`);
  if (!profileRes.ok) throw new Error(t('profileUnavailable'));
  const profile = await profileRes.json();
  const decoded = profile.decoded || {};
  const textures = decoded.textures || {};
  const textureUrl = textures.SKIN && textures.SKIN.url;
  if (!textureUrl) throw new Error(t('javaNoSkin', { name }));
  return fetchSkinPng(textureUrl.replace(/^http:\/\//, 'https://'));
}

// 基岩版：GeyserMC 用 Xbox 用户名查 xuid，再取该玩家被转换过的皮肤纹理
async function fetchBedrockSkin(name) {
  const res = await fetch(`https://api.geysermc.org/v2/xbox/xuid/${encodeURIComponent(name)}`);
  if (res.status === 503) throw new Error(t('bedrockServiceUnavailable'));
  if (!res.ok) throw new Error(t('bedrockPlayerNotFound', { name }));
  const { xuid } = await res.json();
  if (!xuid) throw new Error(t('bedrockPlayerNotFound', { name }));

  const skinRes = await fetch(`https://api.geysermc.org/v2/skin/${xuid}`);
  if (!skinRes.ok) throw new Error(t('bedrockProfileUnavailable'));
  const skin = await skinRes.json();
  if (!skin.texture_id) throw new Error(t('bedrockNoSkin', { name }));
  return fetchSkinPng(`https://textures.minecraft.net/texture/${skin.texture_id}`);
}

async function fetchSkin() {
  // NFKC 规范化：全角字母/数字（如 Ｎｏｔｃｈ）自动转半角
  const name = $('mcUser').value.trim().normalize('NFKC');
  const bedrock = $('mcEdition').value === 'bedrock';
  if (!name) {
    mdui.snackbar({ message: t('enterUsername', { edition: bedrock ? t('editionBedrock') : t('editionJava') }) });
    return;
  }
  $('fetchBtn').loading = true;
  try {
    const imageData = bedrock ? await fetchBedrockSkin(name) : await fetchJavaSkin(name);
    const added = await addSkinData(imageData, name);
    if (added) mdui.snackbar({ message: t('skinImported', { name, edition: bedrock ? t('editionBedrock') : t('editionJava') }) });
  } catch (err) {
    mdui.snackbar({ message: err.message || t('importFailedNetwork') });
  } finally {
    $('fetchBtn').loading = false;
  }
}
$('fetchBtn').onclick = fetchSkin;
$('mcUser').addEventListener('keydown', (e) => { if (e.key === 'Enter') fetchSkin(); });

// 用户名输入框占位随版本切换（同时也是语言切换时刷新的动态文案）
export function syncUsernamePlaceholder() {
  $('mcUser').placeholder = $('mcEdition').value === 'bedrock' ? t('usernamePlaceholderBedrock') : t('usernamePlaceholderJava');
}
$('mcEdition').addEventListener('change', syncUsernamePlaceholder);
