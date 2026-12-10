// 最小 ZIP(STORE 不压缩)生成器 —— .mcpack 本质是 zip，无需引入 JSZip。
// ponytail: 不压缩导致包体偏大（皮肤 PNG 本身已是压缩格式，实际影响很小）。
// 如需 DEFLATE 再换 JSZip，升级路径：替换本文件即可，接口不变。
(function (global) {
  'use strict';

  var CRC_TABLE = (function () {
    var t = new Uint32Array(256);
    for (var n = 0; n < 256; n++) {
      var c = n;
      for (var k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      t[n] = c >>> 0;
    }
    return t;
  })();

  function crc32(bytes) {
    var c = 0xffffffff;
    for (var i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
  }

  function dosTimeDate(d) {
    var time = ((d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1)) & 0xffff;
    var date = (((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate()) & 0xffff;
    return [time, date];
  }

  // files: [{ name: string, data: Uint8Array }]  返回: Uint8Array(zip)
  function createZip(files) {
    var enc = new TextEncoder();
    var now = dosTimeDate(new Date());
    var chunks = [];
    var central = [];
    var offset = 0;

    function push(bytes) {
      chunks.push(bytes);
      offset += bytes.length;
    }

    files.forEach(function (f) {
      var name = enc.encode(f.name);
      var crc = crc32(f.data);
      var head = new Uint8Array(30);
      var dv = new DataView(head.buffer);
      dv.setUint32(0, 0x04034b50, true);
      dv.setUint16(4, 20, true);           // version needed
      dv.setUint16(6, 0x0800, true);       // UTF-8 文件名
      dv.setUint16(8, 0, true);            // STORE
      dv.setUint16(10, now[0], true);
      dv.setUint16(12, now[1], true);
      dv.setUint32(14, crc, true);
      dv.setUint32(18, f.data.length, true);
      dv.setUint32(22, f.data.length, true);
      dv.setUint16(26, name.length, true);
      dv.setUint16(28, 0, true);
      push(head);
      push(name);
      push(f.data);

      var cd = new Uint8Array(46);
      var cv = new DataView(cd.buffer);
      cv.setUint32(0, 0x02014b50, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(8, 0x0800, true);
      cv.setUint16(10, 0, true);
      cv.setUint16(12, now[0], true);
      cv.setUint16(14, now[1], true);
      cv.setUint32(16, crc, true);
      cv.setUint32(20, f.data.length, true);
      cv.setUint32(24, f.data.length, true);
      cv.setUint16(28, name.length, true);
      cv.setUint32(42, offset - f.data.length - name.length - 30, true);
      central.push(cd);
      central.push(name);
    });

    var cdSize = central.reduce(function (s, c) { return s + c.length; }, 0);
    var eocd = new Uint8Array(22);
    var ev = new DataView(eocd.buffer);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(8, files.length, true);
    ev.setUint16(10, files.length, true);
    ev.setUint32(12, cdSize, true);
    ev.setUint32(16, offset, true);
    return concat(chunks.concat(central, [eocd]));
  }

  function concat(chunks) {
    var total = chunks.reduce(function (s, c) { return s + c.length; }, 0);
    var out = new Uint8Array(total);
    var pos = 0;
    chunks.forEach(function (c) { out.set(c, pos); pos += c.length; });
    return out;
  }

  // 解析 zip（支持 STORE 与 DEFLATE），返回 Promise<[{
  //   name: string, data: Uint8Array }]>
  // ponytail: 不校验 CRC32（浏览器场景读自己导出的包足够），遇损坏文件由调用方兜底。
  async function parseZip(bytes) {
    var dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    var eocd = -1;
    for (var i = bytes.length - 22; i >= Math.max(0, bytes.length - 22 - 65535); i--) {
      if (dv.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
    }
    if (eocd < 0) throw new Error('不是有效的 zip 文件');
    var count = dv.getUint16(eocd + 10, true);
    var pos = dv.getUint32(eocd + 16, true);
    var dec = new TextDecoder();
    var out = [];
    for (var n = 0; n < count; n++) {
      if (dv.getUint32(pos, true) !== 0x02014b50) throw new Error('zip 目录损坏');
      var method = dv.getUint16(pos + 10, true);
      var compSize = dv.getUint32(pos + 20, true);
      var nameLen = dv.getUint16(pos + 28, true);
      var extraLen = dv.getUint16(pos + 30, true);
      var commentLen = dv.getUint16(pos + 32, true);
      var localOff = dv.getUint32(pos + 42, true);
      var name = dec.decode(bytes.subarray(pos + 46, pos + 46 + nameLen));
      pos += 46 + nameLen + extraLen + commentLen;
      var lNameLen = dv.getUint16(localOff + 26, true);
      var lExtraLen = dv.getUint16(localOff + 28, true);
      var start = localOff + 30 + lNameLen + lExtraLen;
      var data = bytes.subarray(start, start + compSize);
      if (method === 8) data = await inflateRaw(data);
      else if (method !== 0) throw new Error('不支持的压缩方法: ' + method);
      out.push({ name: name, data: data });
    }
    return out;
  }

  // DecompressionStream('deflate-raw') 需要 Chrome 80 / Firefox 113 / Safari 16.4，
  // 旧内核用下面的纯 JS 实现兜底，保证导入 DEFLATE 压缩的皮肤包仍可用。
  var LENGTH_BASE = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258];
  var LENGTH_EXTRA = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0];
  var DIST_BASE = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577];
  var DIST_EXTRA = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13];
  var CODE_LENGTH_ORDER = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];

  // 规范霍夫曼表：count[len] 为该长度码字数，symbols 按码值顺序排列（Puff 的构造方式）。
  function huffmanTable(lengths) {
    var count = new Array(16).fill(0);
    var max = 0;
    for (var i = 0; i < lengths.length; i++) {
      count[lengths[i]]++;
      if (lengths[i] > max) max = lengths[i];
    }
    count[0] = 0;
    var offsets = new Array(max + 1);
    offsets[1] = 0;
    for (var len = 1; len < max; len++) offsets[len + 1] = offsets[len] + count[len];
    var symbols = [];
    for (var symbol = 0; symbol < lengths.length; symbol++) {
      if (lengths[symbol]) symbols[offsets[lengths[symbol]]++] = symbol;
    }
    return { count: count, symbols: symbols };
  }

  function inflateRawJS(data) {
    var pos = 0, bitBuf = 0, bitCnt = 0;
    var out = new Uint8Array(Math.max(1024, data.length * 3));
    var outLen = 0;
    var fixedLit, fixedDist;

    function bits(n) {
      while (bitCnt < n) { bitBuf |= data[pos++] << bitCnt; bitCnt += 8; }
      var value = bitBuf & ((1 << n) - 1);
      bitBuf >>>= n;
      bitCnt -= n;
      return value;
    }

    function decode(table) {
      var code = 0, first = 0, index = 0;
      for (var len = 1; len <= 15; len++) {
        code |= bits(1);
        var count = table.count[len];
        if (code - count < first) return table.symbols[index + (code - first)];
        index += count;
        first = (first + count) << 1;
        code <<= 1;
      }
      throw new Error('deflate: 无效的霍夫曼编码');
    }

    function ensure(n) {
      if (outLen + n <= out.length) return;
      var next = new Uint8Array(Math.max(out.length * 2, outLen + n));
      next.set(out.subarray(0, outLen));
      out = next;
    }

    function block(litTable, distTable) {
      for (;;) {
        var symbol = decode(litTable);
        if (symbol < 256) { ensure(1); out[outLen++] = symbol; continue; }
        if (symbol === 256) return;
        symbol -= 257;
        if (symbol >= 29) throw new Error('deflate: 长度码无效');
        var length = LENGTH_BASE[symbol] + bits(LENGTH_EXTRA[symbol]);
        var distSymbol = decode(distTable);
        if (distSymbol >= 30) throw new Error('deflate: 距离码无效');
        var dist = DIST_BASE[distSymbol] + bits(DIST_EXTRA[distSymbol]);
        if (dist > outLen) throw new Error('deflate: 距离越界');
        ensure(length);
        for (var k = 0; k < length; k++) { out[outLen] = out[outLen - dist]; outLen++; }
      }
    }

    var last = 0;
    while (!last) {
      last = bits(1);
      var type = bits(2);
      if (type === 0) {
        // 存储块：丢弃当前字节剩余位后按 LEN 直接拷贝
        bitBuf = 0;
        bitCnt = 0;
        var storedLen = data[pos] | (data[pos + 1] << 8);
        pos += 4; // LEN + NLEN
        ensure(storedLen);
        out.set(data.subarray(pos, pos + storedLen), outLen);
        outLen += storedLen;
        pos += storedLen;
      } else if (type === 1) {
        if (!fixedLit) {
          var litLengths = [], i;
          for (i = 0; i < 144; i++) litLengths[i] = 8;
          for (; i < 256; i++) litLengths[i] = 9;
          for (; i < 280; i++) litLengths[i] = 7;
          for (; i < 288; i++) litLengths[i] = 8;
          var distLengths = [];
          for (i = 0; i < 30; i++) distLengths[i] = 5;
          fixedLit = huffmanTable(litLengths);
          fixedDist = huffmanTable(distLengths);
        }
        block(fixedLit, fixedDist);
      } else if (type === 2) {
        var hlit = bits(5) + 257;
        var hdist = bits(5) + 1;
        var hclen = bits(4) + 4;
        var codeLengths = new Array(19).fill(0);
        for (var c = 0; c < hclen; c++) codeLengths[CODE_LENGTH_ORDER[c]] = bits(3);
        var codeTable = huffmanTable(codeLengths);
        var lengths = [];
        while (lengths.length < hlit + hdist) {
          var sym = decode(codeTable);
          if (sym < 16) lengths.push(sym);
          else if (sym === 16) {
            var prev = lengths[lengths.length - 1] || 0;
            for (var repeat = 3 + bits(2); repeat > 0; repeat--) lengths.push(prev);
          } else if (sym === 17) {
            for (var repeat17 = 3 + bits(3); repeat17 > 0; repeat17--) lengths.push(0);
          } else {
            for (var repeat18 = 11 + bits(7); repeat18 > 0; repeat18--) lengths.push(0);
          }
        }
        block(huffmanTable(lengths.slice(0, hlit)), huffmanTable(lengths.slice(hlit)));
      } else {
        throw new Error('deflate: 无效的块类型');
      }
    }
    return out.slice(0, outLen);
  }

  function inflateRaw(data) {
    if (typeof DecompressionStream === 'function') {
      var ds = new DecompressionStream('deflate-raw');
      return new Response(new Blob([data]).stream().pipeThrough(ds)).arrayBuffer()
        .then(function (buf) { return new Uint8Array(buf); });
    }
    return Promise.resolve().then(function () { return inflateRawJS(data); });
  }

  global.createZip = createZip;
  global.parseZip = parseZip;
  if (typeof module !== 'undefined') module.exports = { createZip: createZip, parseZip: parseZip, crc32: crc32 };
})(typeof window !== 'undefined' ? window : globalThis);
