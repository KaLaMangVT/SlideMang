/*
 * fonts.js — names of the fonts installed on this computer (for the Titlebar font picker)
 *  - Reads only the "name" table of each .ttf / .otf / .ttc file, so it stays fast.
 *  - Family name: typographic family (name ID 16) when present, otherwise family (ID 1),
 *    English (Windows platform) first. That is the name CSS font-family expects.
 *  - fixConfigFonts(): a config made on another computer may name a font this one does not have;
 *    those Titlebar presets go back to the design font ('').
 */
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');

function fontDirs() {
    const d = [];
    if (process.platform === 'win32') {
        d.push(path.join(process.env.WINDIR || 'C:\\Windows', 'Fonts'));
        if (process.env.LOCALAPPDATA) d.push(path.join(process.env.LOCALAPPDATA, 'Microsoft', 'Windows', 'Fonts')); // fonts installed "for me only"
    } else if (process.platform === 'darwin') {
        d.push('/System/Library/Fonts', '/Library/Fonts', path.join(os.homedir(), 'Library', 'Fonts'));
    } else {
        d.push('/usr/share/fonts', '/usr/local/share/fonts', path.join(os.homedir(), '.local', 'share', 'fonts'), path.join(os.homedir(), '.fonts'));
    }
    return d;
}

function walk(dir, out, depth) {
    let ents;
    try { ents = fs.readdirSync(dir, { withFileTypes: true }); } catch (e) { return; }
    for (const e of ents) {
        const p = path.join(dir, e.name);
        if (e.isDirectory()) { if (depth < 4) walk(p, out, depth + 1); }
        else if (/\.(ttf|otf|ttc|otc)$/i.test(e.name)) out.push(p);
    }
}

function readAt(fd, pos, len) {
    const b = Buffer.alloc(len);
    const n = fs.readSync(fd, b, 0, len, pos);
    return n === len ? b : b.subarray(0, n);
}

function decode(buf, platform) {
    if (platform === 3 || platform === 0) {               // UTF-16BE
        const even = buf.length - (buf.length % 2);
        const b = Buffer.from(buf.subarray(0, even));
        b.swap16();
        return b.toString('utf16le');
    }
    return buf.toString('latin1');                         // Mac Roman (close enough for family names)
}

/** family name of the face that starts at `off` in the open file, or '' */
function faceFamily(fd, off) {
    const head = readAt(fd, off, 12);
    if (head.length < 12) return '';
    const numTables = head.readUInt16BE(4);
    if (!numTables || numTables > 200) return '';
    const dir = readAt(fd, off + 12, numTables * 16);
    let nameOff = -1, nameLen = 0;
    for (let i = 0; i + 16 <= dir.length; i += 16) {
        if (dir.toString('latin1', i, i + 4) === 'name') { nameOff = dir.readUInt32BE(i + 8); nameLen = dir.readUInt32BE(i + 12); break; }
    }
    if (nameOff < 0 || nameLen < 6 || nameLen > 4 * 1024 * 1024) return '';
    const t = readAt(fd, nameOff, nameLen);
    if (t.length < 6) return '';
    const count = t.readUInt16BE(2), strOff = t.readUInt16BE(4);
    // best[id] = { score, value }: English Windows (3) > other Windows > Unicode (0) > Mac (1)
    const best = {};
    for (let i = 0; i < count; i++) {
        const r = 6 + i * 12;
        if (r + 12 > t.length) break;
        const platform = t.readUInt16BE(r), lang = t.readUInt16BE(r + 4), id = t.readUInt16BE(r + 6);
        const len = t.readUInt16BE(r + 8), o = t.readUInt16BE(r + 10);
        if (id !== 1 && id !== 16) continue;
        const s = strOff + o;
        if (s + len > t.length || !len) continue;
        let score = 0;
        if (platform === 3) score = lang === 0x409 ? 4 : 3;
        else if (platform === 0) score = 2;
        else if (platform === 1 && lang === 0) score = 1;
        else continue;
        if (!best[id] || score > best[id].score) best[id] = { score: score, value: decode(t.subarray(s, s + len), platform) };
    }
    const v = (best[16] || best[1] || {}).value || '';
    return v.replace(/\0/g, '').trim();
}

function familiesOfFile(file) {
    let fd;
    try {
        fd = fs.openSync(file, 'r');
        const tag = readAt(fd, 0, 12);
        if (tag.length < 12) return [];
        if (tag.toString('latin1', 0, 4) === 'ttcf') {      // collection: every face
            const n = Math.min(tag.readUInt32BE(8), 64);
            const offs = readAt(fd, 12, n * 4);
            const out = [];
            for (let i = 0; i + 4 <= offs.length; i += 4) out.push(faceFamily(fd, offs.readUInt32BE(i)));
            return out;
        }
        return [faceFamily(fd, 0)];
    } catch (e) {
        return [];
    } finally {
        if (fd !== undefined) { try { fs.closeSync(fd); } catch (e) {} }
    }
}

/** sorted, de-duplicated family names from the given folders (default: this computer's font folders) */
function scanFonts(dirs) {
    const files = [];
    (dirs || fontDirs()).forEach((d) => walk(d, files, 0));
    const seen = new Map();
    files.forEach((f) => addNames(seen, familiesOfFile(f)));
    return sortNames(seen);
}
function addNames(seen, names) {
    names.forEach((name) => {
        // hidden system faces (".SF NS", "@MS Gothic" vertical) are not usable from CSS
        if (!name || name.length > 100 || name[0] === '.' || name[0] === '@') return;
        const k = name.toLowerCase();
        if (!seen.has(k)) seen.set(k, name);
    });
}
function sortNames(seen) {
    return Array.from(seen.values()).sort((a, b) => a.localeCompare(b, 'en', { sensitivity: 'base' }));
}

let cache = null, pending = null;
/** cached list for this run of the app (blocking; tests and small tools) */
function listFonts() {
    if (!cache) { try { cache = scanFonts(); } catch (e) { cache = []; } }
    return cache;
}
/** same list without blocking the app: the files are read a few at a time between other work */
function listFontsAsync() {
    if (cache) return Promise.resolve(cache);
    if (!pending) {
        pending = new Promise((resolve) => {
            const files = [];
            fontDirs().forEach((d) => walk(d, files, 0));
            const seen = new Map();
            let i = 0;
            (function step() {
                const end = Math.min(i + 20, files.length);
                for (; i < end; i++) addNames(seen, familiesOfFile(files[i]));
                if (i < files.length) { setImmediate(step); return; }
                cache = sortNames(seen);
                resolve(cache);
            })();
        }).catch(() => (cache = []));
    }
    return pending;
}

/**
 * Titlebar presets whose font is not installed here go back to the design font.
 * An empty list means "could not read the fonts": nothing is changed then.
 */
function fixConfigFonts(cfg, fonts) {
    if (!cfg || !Array.isArray(cfg.titlebars) || !fonts || !fonts.length) return { cfg: cfg, changed: [] };
    const have = new Set(fonts.map((f) => f.toLowerCase()));
    const changed = [];
    const titlebars = cfg.titlebars.map((t) => {
        if (t && t.font && !have.has(String(t.font).toLowerCase())) {
            changed.push(t.font);
            const c = Object.assign({}, t);
            delete c.font;
            return c;
        }
        return t;
    });
    return { cfg: changed.length ? Object.assign({}, cfg, { titlebars: titlebars }) : cfg, changed: changed };
}

module.exports = { listFonts, listFontsAsync, scanFonts, familiesOfFile, fixConfigFonts, fontDirs };
