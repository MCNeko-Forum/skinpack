// 皮肤包创建器入口：只负责引用各功能模块，具体实现按功能分目录存放。
// 目录约定：
//   app/      启动流程与页面语言菜单
//   core/     DOM 查询、共享状态、旧内核兼容与 PNG 尺寸
//   export/   导出 .mcpack
//   i18n/     词典与界面翻译
//   preview/  3D 预览、翻页与计数
//   skins/    皮肤添加、在线获取与皮肤包导入
//   ui/       删除确认与套壳 App 提示/复制

import './core/dom.js';
import './core/state.js';
import './core/compat.js';
import './core/png.js';
import './app/language.js';
import './preview/render.js';
import './skins/import-pack.js';
import './skins/add.js';
import './skins/online.js';
import './ui/delete.js';
import './ui/clipboard.js';
import './export/export-pack.js';
import './app/bootstrap.js';
