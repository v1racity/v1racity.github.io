/*
 * Минимальный MP4-муксер: одна дорожка H.264 (avc1) и, по желанию, одна дорожка звука (AAC или Opus).
 * Файл собирается целиком в памяти, moov стоит перед mdat (быстрый старт, подходит для соцсетей).
 *
 *   const m = new Mp4Muxer({width, height, fps, avcC: Uint8Array, audio: {codec:'aac'|'opus', sampleRate, channels, desc: Uint8Array|null}});
 *   m.addVideo(bytes, timestampUs, isKey);   // в порядке декодирования
 *   m.addAudio(bytes, durationUs);           // в порядке времени
 *   const file = m.finish();                 // Uint8Array
 */
(function (root) {
  const te = new TextEncoder();
  const cat = (arrs) => { let n = 0; for (const a of arrs) n += a.length; const o = new Uint8Array(n); let p = 0; for (const a of arrs) { o.set(a, p); p += a.length } return o };
  const b8 = (...v) => Uint8Array.from(v);
  const b16 = (v) => b8((v >> 8) & 255, v & 255);
  const b32 = (v) => b8((v >>> 24) & 255, (v >>> 16) & 255, (v >>> 8) & 255, v & 255);
  const str = (s) => te.encode(s);
  const zeros = (n) => new Uint8Array(n);
  const u8 = (k) => (k instanceof Uint8Array ? k : Uint8Array.from(k));
  const box = (type, ...kids) => { const body = cat(kids.map(u8)); return cat([b32(body.length + 8), str(type), body]) };
  const full = (type, ver, flags, ...kids) => box(type, b8(ver, (flags >> 16) & 255, (flags >> 8) & 255, flags & 255), ...kids);
  const MATRIX = cat([b32(0x00010000), b32(0), b32(0), b32(0), b32(0x00010000), b32(0), b32(0), b32(0), b32(0x40000000)]);
  const MOVIE_TS = 1000, VIDEO_TS = 90000;

  /* длина в формате MPEG-4 descriptor: 4 байта, чтобы не думать о размерах */
  const dlen = (n) => b8(0x80 | ((n >> 21) & 0x7f), 0x80 | ((n >> 14) & 0x7f), 0x80 | ((n >> 7) & 0x7f), n & 0x7f);
  const desc = (tag, ...kids) => { const body = cat(kids.map(u8)); return cat([b8(tag), dlen(body.length), body]) };

  function esds(asc) {
    const dsi = desc(0x05, asc);
    const dec = desc(0x04, b8(0x40, 0x15), b8(0, 0, 0), b32(0), b32(0), dsi);
    const es = desc(0x03, b16(2), b8(0), dec, desc(0x06, b8(2)));
    return full('esds', 0, 0, es);
  }
  function dOps(channels, sampleRate) {
    return box('dOps', b8(0, channels), b16(312), b32(sampleRate), b16(0), b8(0));
  }
  /* AudioSpecificConfig для AAC-LC, если кодировщик его не отдал */
  function makeAsc(sampleRate, channels) {
    const rates = [96000, 88200, 64000, 48000, 44100, 32000, 24000, 22050, 16000, 12000, 11025, 8000, 7350];
    const idx = Math.max(0, rates.indexOf(sampleRate));
    return b8((2 << 3) | (idx >> 1), ((idx & 1) << 7) | (channels << 3));
  }

  class Mp4Muxer {
    constructor(o) {
      this.o = o; this.vs = []; this.as = [];
      this.frameDur = Math.round(VIDEO_TS / o.fps);
      this.audio = o.audio || null;
    }
    addVideo(bytes, tsUs, key) { this.vs.push({ d: bytes, pts: Math.round(tsUs * VIDEO_TS / 1e6), key: !!key }) }
    addAudio(bytes, durUs) {
      const a = this.audio, units = a.codec === 'aac' ? 1024 : Math.max(1, Math.round((durUs || 20000) * a.sampleRate / 1e6));
      this.as.push({ d: bytes, dur: units });
    }

    /* ── описание дорожек ── */
    _videoTrak(chunkOffsets, id) {
      const o = this.o, n = this.vs.length, dts = this.vs.map((_, i) => i * this.frameDur);
      let minD = 0; this.vs.forEach((s, i) => { minD = Math.min(minD, s.pts - dts[i]) });
      const delay = -minD;                       // сдвиг, чтобы composition offset не был отрицательным
      const ctts = this.vs.map((s, i) => s.pts - dts[i] + delay);
      const needCtts = ctts.some((v) => v !== 0);
      const dur = n * this.frameDur;
      const stts = full('stts', 0, 0, b32(1), b32(n), b32(this.frameDur));
      const keys = []; this.vs.forEach((s, i) => { if (s.key) keys.push(i + 1) });
      const stss = full('stss', 0, 0, b32(keys.length), ...keys.map(b32));
      let cttsBox = new Uint8Array(0);
      if (needCtts) {
        const runs = []; for (const v of ctts) { const l = runs[runs.length - 1]; if (l && l[1] === v) l[0]++; else runs.push([1, v]) }
        cttsBox = full('ctts', 0, 0, b32(runs.length), ...runs.flatMap(([c, v]) => [b32(c), b32(v)]));
      }
      const avc1 = box('avc1', zeros(6), b16(1), zeros(16), b16(o.width), b16(o.height), b32(0x00480000), b32(0x00480000), b32(0), b16(1), zeros(32), b16(0x18), b16(0xffff), box('avcC', o.avcC));
      const stsd = full('stsd', 0, 0, b32(1), avc1);
      const stbl = box('stbl', stsd, stts, cttsBox, stss, ...this._chunkBoxes(this.vs, chunkOffsets));
      const minf = box('minf', full('vmhd', 0, 1, b16(0), zeros(6)), box('dinf', full('dref', 0, 0, b32(1), full('url ', 0, 1))), stbl);
      const mdia = box('mdia', full('mdhd', 0, 0, b32(0), b32(0), b32(VIDEO_TS), b32(dur), b16(0x55c4), b16(0)),
        full('hdlr', 0, 0, b32(0), str('vide'), zeros(12), str('VideoHandler\0')), minf);
      const mdur = Math.round(dur * MOVIE_TS / VIDEO_TS);
      const edts = delay > 0 ? box('edts', full('elst', 0, 0, b32(1), b32(mdur), b32(delay), b16(1), b16(0))) : new Uint8Array(0);
      const tkhd = full('tkhd', 0, 3, b32(0), b32(0), b32(id), b32(0), b32(mdur), zeros(8), b16(0), b16(0), b16(0), b16(0), MATRIX, b32(o.width << 16), b32(o.height << 16));
      return { trak: box('trak', tkhd, edts, mdia), mdur };
    }
    _audioTrak(chunkOffsets, id) {
      const a = this.audio, n = this.as.length;
      let total = 0; for (const s of this.as) total += s.dur;
      const stts = []; for (const s of this.as) { const l = stts[stts.length - 1]; if (l && l[1] === s.dur) l[0]++; else stts.push([1, s.dur]) }
      const sttsBox = full('stts', 0, 0, b32(stts.length), ...stts.flatMap(([c, d]) => [b32(c), b32(d)]));
      const head = [zeros(6), b16(1), zeros(8), b16(a.channels), b16(16), b16(0), b16(0), b32((a.sampleRate << 16) >>> 0)];
      const entry = a.codec === 'aac'
        ? box('mp4a', ...head, esds(a.desc && a.desc.length ? a.desc : makeAsc(a.sampleRate, a.channels)))
        : box('Opus', ...head, dOps(a.channels, a.sampleRate));
      const stsd = full('stsd', 0, 0, b32(1), entry);
      const stbl = box('stbl', stsd, sttsBox, ...this._chunkBoxes(this.as, chunkOffsets));
      const minf = box('minf', full('smhd', 0, 0, b16(0), b16(0)), box('dinf', full('dref', 0, 0, b32(1), full('url ', 0, 1))), stbl);
      const mdia = box('mdia', full('mdhd', 0, 0, b32(0), b32(0), b32(a.sampleRate), b32(total), b16(0x55c4), b16(0)),
        full('hdlr', 0, 0, b32(0), str('soun'), zeros(12), str('SoundHandler\0')), minf);
      const mdur = Math.round(total * MOVIE_TS / a.sampleRate);
      const tkhd = full('tkhd', 0, 3, b32(0), b32(0), b32(id), b32(0), b32(mdur), zeros(8), b16(0), b16(1), b16(0x0100), b16(0), MATRIX, b32(0), b32(0));
      return { trak: box('trak', tkhd, mdia), mdur };
    }
    /* stsc + stsz + stco для списка выборок, разложенных кусками (chunks) */
    _chunkBoxes(samples, chunks) {
      const runs = []; for (const c of chunks) { const l = runs[runs.length - 1]; if (l && l.n === c.n) continue; runs.push({ first: c.idx + 1, n: c.n }) }
      const stsc = full('stsc', 0, 0, b32(runs.length), ...runs.flatMap((r) => [b32(r.first), b32(r.n), b32(1)]));
      const stsz = full('stsz', 0, 0, b32(0), b32(samples.length), ...samples.map((s) => b32(s.d.length)));
      const stco = full('stco', 0, 0, b32(chunks.length), ...chunks.map((c) => b32(c.off)));
      return [stsc, stsz, stco];
    }
    /* куски по ~1 секунде, видео и звук по очереди */
    _layout() {
      const vFps = this.o.fps, perV = Math.max(1, Math.round(vFps)), items = [];
      const a = this.audio;
      const perA = a ? Math.max(1, Math.round((a.codec === 'aac' ? a.sampleRate / 1024 : 50))) : 1;
      let vi = 0, ai = 0, t = 0;
      const vc = [], ac = [];
      while (vi < this.vs.length || ai < this.as.length) {
        if (vi < this.vs.length) { const n = Math.min(perV, this.vs.length - vi); vc.push({ idx: vc.length, n, from: vi }); items.push(['v', vc[vc.length - 1]]); vi += n }
        if (a && ai < this.as.length) { const n = Math.min(perA, this.as.length - ai); ac.push({ idx: ac.length, n, from: ai }); items.push(['a', ac[ac.length - 1]]); ai += n }
      }
      return { items, vc, ac };
    }
    finish() {
      const o = this.o, L = this._layout();
      const ftyp = box('ftyp', str('isom'), b32(512), str('isom'), str('iso2'), str('avc1'), str('mp41'));
      const build = (base) => {
        let pos = base;
        for (const [k, c] of L.items) {
          c.off = pos; const list = k === 'v' ? this.vs : this.as;
          for (let i = 0; i < c.n; i++) pos += list[c.from + i].d.length;
        }
        const v = this._videoTrak(L.vc, 1);
        const a = this.audio && this.as.length ? this._audioTrak(L.ac, 2) : null;
        const mdur = Math.max(v.mdur, a ? a.mdur : 0);
        const mvhd = full('mvhd', 0, 0, b32(0), b32(0), b32(MOVIE_TS), b32(mdur), b32(0x00010000), b16(0x0100), b16(0), zeros(8), MATRIX, zeros(24), b32(a ? 3 : 2));
        return box('moov', mvhd, v.trak, a ? a.trak : new Uint8Array(0));
      };
      const moov0 = build(0);
      const moov = build(ftyp.length + moov0.length + 8);
      const parts = [ftyp, moov];
      let mdatLen = 0; for (const s of this.vs) mdatLen += s.d.length; for (const s of this.as) mdatLen += s.d.length;
      parts.push(b32(mdatLen + 8), str('mdat'));
      for (const [k, c] of L.items) { const list = k === 'v' ? this.vs : this.as; for (let i = 0; i < c.n; i++) parts.push(list[c.from + i].d) }
      return cat(parts);
    }
  }
  Mp4Muxer.makeAsc = makeAsc;
  root.Mp4Muxer = Mp4Muxer;
  if (typeof module !== 'undefined') module.exports = Mp4Muxer;
})(typeof window !== 'undefined' ? window : globalThis);
