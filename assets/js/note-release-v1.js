/* Nowen Note Release service: verified links only, framework-free. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.NowenReleases = api;
})(typeof window !== 'undefined' ? window : null, function () {
  'use strict';
  const API = 'https://api.github.com/repos/cropflre/nowen-note/releases/latest';
  const FALLBACK = 'assets/data/nowen-note-stable.json';
  const RELEASES = 'https://github.com/cropflre/nowen-note/releases';
  const MIRROR = 'https://download.nowen.cn';
  const CACHE_KEY = 'nowen-note-release-v2';
  const CACHE_TTL = 10 * 60 * 1000;
  const allowedTag = /^v\d+\.\d+\.\d+$/;

  function validateRelease(raw) {
    if (!raw || !allowedTag.test(raw.tag_name || '') || raw.draft === true || raw.prerelease === true) return null;
    let releasePage;
    try { releasePage = new URL(raw.html_url); }
    catch { return null; }
    if (releasePage.origin !== 'https://github.com' || releasePage.pathname !== '/cropflre/nowen-note/releases/tag/' + raw.tag_name) return null;
    const assets = (Array.isArray(raw.assets) ? raw.assets : []).filter(function (a) {
      if (!a || typeof a.name !== 'string' || !Number.isFinite(a.size) || a.size <= 0) return false;
      if (/(\.blockmap|\.ya?ml|\.sha\d*|\.json|\.txt)$/i.test(a.name)) return false;
      if (/[\/\\<>]/.test(a.name)) return false;
      try {
        const u = new URL(a.browser_download_url);
        const prefix = '/cropflre/nowen-note/releases/download/' + raw.tag_name + '/';
        return u.protocol === 'https:' && u.origin === 'https://github.com' && !u.search && !u.hash &&
          u.pathname === prefix + encodeURIComponent(a.name).replace(/%2E/gi, '.').replace(/%2D/gi, '-').replace(/%5F/gi, '_');
      } catch { return false; }
    }).map(function (a) {
      return { name: a.name, size: a.size, url: a.browser_download_url };
    });
    return { version: raw.tag_name, published: raw.published_at || '', url: releasePage.href, assets: assets };
  }

  function classifyAsset(asset) {
    const name = asset && asset.name || '';
    if (/^Nowen-Note-v?\d+\.\d+\.\d+-setup\.exe$/i.test(name)) return 'winSetup';
    if (/^Nowen-Note-v?\d+\.\d+\.\d+-portable\.exe$/i.test(name)) return 'winPortable';
    if (/^Nowen-Note-v?\d+\.\d+\.\d+-arm64\.dmg$/i.test(name)) return 'macArm';
    if (/^Nowen-Note-v?\d+\.\d+\.\d+-(x64|x86_64)\.dmg$/i.test(name)) return 'macIntel';
    if (/^Nowen-Note-v?\d+\.\d+\.\d+-x86_64\.AppImage$/.test(name)) return 'linuxAppImage';
    if (/^Nowen-Note-v?\d+\.\d+\.\d+-amd64\.deb$/i.test(name)) return 'linuxDeb';
    if (/^Nowen-Note-Lite-v?\d+\.\d+\.\d+-x86_64\.AppImage$/.test(name)) return 'linuxLiteAppImage';
    if (/^Nowen-Note-Lite-v?\d+\.\d+\.\d+-amd64\.deb$/i.test(name)) return 'linuxLiteDeb';
    if (/^Nowen-Note-v?\d+\.\d+\.\d+\.apk$/i.test(name)) return 'androidApk';
    if (/^nowen-note-v?\d+\.\d+\.\d+(?:-fpk-r\d+)?\.fpk$/i.test(name)) return 'fnosFpk';
    if (/^nowen-note-native-v?\d+\.\d+\.\d+-x86_64\.fpk$/i.test(name)) return 'fnosNativeX64';
    if (/^nowen-note-native-v?\d+\.\d+\.\d+-arm64\.fpk$/i.test(name)) return 'fnosNativeArm64';
    if (/^amd64_io\.nowen\.note_\d+\.\d+\.\d+\.\d+\.upk$/i.test(name)) return 'ugosAmd64';
    if (/^arm64_io\.nowen\.note_\d+\.\d+\.\d+\.\d+\.upk$/i.test(name)) return 'ugosArm64';
    if (/^Nowen-Note-Lite-v?\d+\.\d+\.\d+-setup\.exe$/i.test(name)) return 'winLiteSetup';
    if (/^Nowen-Note-Lite-v?\d+\.\d+\.\d+-portable\.exe$/i.test(name)) return 'winLitePortable';
    if (/^nowen-clipper-\d+\.\d+\.\d+-edge\.zip$/i.test(name)) return 'clipperEdgeZip';
    if (/^nowen-clipper-\d+\.\d+\.\d+-firefox\.zip$/i.test(name)) return 'clipperFirefoxZip';
    if (/^nowen-note-v?\d+\.\d+\.\d+\.upk$/i.test(name)) return 'ugosUpk';
    if (/^nowen-clipper-(\d+\.\d+\.\d+)\.zip$/i.test(name)) return 'clipperZip';
    return null;
  }

  function matrix(release) {
    const result = Object.create(null);
    (release && release.assets || []).forEach(function (a) {
      const key = classifyAsset(a);
      if (key && (!result[key] || (key === 'fnosFpk' && /-fpk-r\d+\.fpk$/i.test(a.name)))) result[key] = a;
    });
    return result;
  }

  // Trust GitHub Release for the file identity and expected size; use R2 only for
  // objects explicitly enumerated in the verified, version-specific R2 manifest.
  function expectedMirrorNames(assets, tag) {
    const version = tag.slice(1);
    const names = assets.map(a => a.name);
    const preferredFpk = 'nowen-note-' + version + '-fpk-r1.fpk';
    const required = [
      'Nowen-Note-' + version + '-setup.exe',
      'Nowen-Note-' + version + '-arm64.dmg',
      'Nowen-Note-' + version + '-x64.dmg',
      'Nowen-Note-' + version + '-x86_64.AppImage',
      'Nowen-Note-' + version + '-amd64.deb',
      'Nowen-Note-' + version + '.apk',
      names.includes(preferredFpk) ? preferredFpk : 'nowen-note-' + version + '.fpk'
    ];
    if (required.some(name => names.filter(n => n === name).length !== 1)) return null;
    const clipper = [
      /^nowen-clipper-\d+\.\d+\.\d+-edge\.zip$/,
      /^nowen-clipper-\d+\.\d+\.\d+-firefox\.zip$/,
      /^nowen-clipper-\d+\.\d+\.\d+\.zip$/
    ].map(pattern => names.filter(name => pattern.test(name)));
    if (clipper.every(matches => matches.length === 0)) return new Set(required);
    if (!clipper.every(matches => matches.length === 1)) return null;
    return new Set(required.concat(clipper.map(matches => matches[0])));
  }

  async function resolveMirrors(release, fetcher) {
    if (!release || !allowedTag.test(release.version || '') || typeof fetcher !== 'function') return release;
    const tag = release.version;
    const manifestUrl = MIRROR + '/' + tag + '/manifest.json';
    try {
      const response = await fetcher(manifestUrl, { mode: 'cors', cache: 'no-store' });
      if (!response || !response.ok) return release;
      const manifest = await response.json();
      if (!manifest || manifest.schema !== 1 || manifest.version !== tag ||
        !Array.isArray(manifest.assets)) return release;
      const expected = expectedMirrorNames(release.assets, tag);
      if (!expected || manifest.assets.length !== expected.size) return release;
      const byName = new Map(release.assets.map(function (asset) { return [asset.name, asset]; }));
      const approved = new Map();
      for (const row of manifest.assets) {
        if (!row || typeof row.name !== 'string' || !Number.isSafeInteger(row.size) ||
          !expected.has(row.name) || !byName.has(row.name) ||
          byName.get(row.name).size !== row.size || approved.has(row.name)) return release;
        approved.set(row.name, row);
      }
      return Object.assign({}, release, { assets: release.assets.map(function (asset) {
        return approved.has(asset.name) ? Object.assign({}, asset, {
          url: MIRROR + '/' + tag + '/' + encodeURIComponent(asset.name),
          githubUrl: asset.url,
          source: 'r2'
        }) : asset;
      }) });
    } catch { return release; }
  }

  function detectPlatform(ua) {
    const u = String(ua || '').toLowerCase();
    if (/harmonyos/.test(u)) return 'harmony';
    if (/android/.test(u)) return 'android';
    if (/iphone|ipad|ipod/.test(u)) return 'ios';
    if (/macintosh|mac os x/.test(u)) return 'mac';
    if (/windows/.test(u)) return 'windows';
    if (/linux|x11/.test(u)) return 'linux';
    return 'windows';
  }

  function sizeLabel(bytes) {
    return Number.isFinite(bytes) && bytes > 0 ? (bytes / 1048576).toFixed(1) + ' MB' : '';
  }

  function compareVersions(a, b) {
    const av = String(a || '').replace(/^v/, '').split('.').map(Number);
    const bv = String(b || '').replace(/^v/, '').split('.').map(Number);
    for (let i = 0; i < 3; i++) {
      if ((av[i] || 0) !== (bv[i] || 0)) return (av[i] || 0) - (bv[i] || 0);
    }
    return 0;
  }

  function getCached(storage, now) {
    try {
      const entry = JSON.parse(storage.getItem(CACHE_KEY) || 'null');
      if (entry && Number.isFinite(entry.at) && now - entry.at >= 0 && now - entry.at < CACHE_TTL) {
        return validateRelease(entry.data);
      }
    } catch { /* private mode or malformed cache */ }
    return null;
  }

  async function fetchJson(url, timeout, fetcher) {
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = controller ? setTimeout(function () { controller.abort(); }, timeout) : null;
    try {
      const response = await fetcher(url, controller ? { signal: controller.signal, headers: { Accept: 'application/vnd.github+json' } } : {});
      if (!response.ok) throw new Error('HTTP ' + response.status);
      return await response.json();
    } finally { if (timer) clearTimeout(timer); }
  }

  async function load(onUpdate, options) {
    options = options || {};
    const fetcher = options.fetch || (typeof fetch !== 'undefined' ? fetch.bind(typeof window === 'undefined' ? globalThis : window) : null);
    const storage = options.storage !== undefined ? options.storage :
      (typeof sessionStorage !== 'undefined' ? sessionStorage : null);
    const now = options.now === undefined ? Date.now() : options.now;
    if (!fetcher) return { release: null, source: 'unavailable' };
    let fallback = null;
    try { fallback = validateRelease(await fetchJson(FALLBACK, 4500, fetcher)); }
    catch { /* manifest unavailable, API may still work */ }
    const cached = storage && getCached(storage, now);
    // A newly verified official fallback must not be hidden by an older browser cache.
    const newerFallback = cached && fallback && compareVersions(fallback.version, cached.version) > 0;
    const initial = {
      release: newerFallback ? fallback : (cached || fallback),
      source: newerFallback ? 'fallback' : cached ? 'cached' : fallback ? 'fallback' : 'unavailable'
    };
    if (typeof onUpdate === 'function') onUpdate(initial);
    if (cached && !newerFallback) return initial;
    try {
      const raw = await fetchJson(API, 6500, fetcher);
      const verified = validateRelease(raw);
      if (!verified) throw new Error('Invalid official release');
      if (fallback && compareVersions(verified.version, fallback.version) < 0) throw new Error('Older API release than verified fallback');
      if (storage) {
        try { storage.setItem(CACHE_KEY, JSON.stringify({ at: now, data: raw })); }
        catch { /* storage may be disabled */ }
      }
      const live = { release: verified, source: 'live' };
      if (typeof onUpdate === 'function') onUpdate(live);
      return live;
    } catch {
      return initial;
    }
  }

  return { API: API, RELEASES: RELEASES, MIRROR: MIRROR, validateRelease: validateRelease,
    classifyAsset: classifyAsset, matrix: matrix, detectPlatform: detectPlatform,
    sizeLabel: sizeLabel, getCached: getCached, load: load, resolveMirrors: resolveMirrors };
});
