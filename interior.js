/* Fiona's Garden · 收藏室
   Bento Grid 明亮杂志版 · 纯静态，无 WebGL，手机 / 微信内置浏览器可打开
   ------------------------------------------------------------------
   内置内容：只改下面 DATA 这一段
     photos    摄影作品（换图替换 works/plates/ 下同名 jpg）
     portraits 个人照片
     sites     我做的小站（改 href / desc / 配图）
     socials   自媒体账号（改 href / account / 二维码）

   自己上传：页面里点「＋ 上传照片」
     照片存在本机浏览器（IndexedDB），立即在页面上生效；
     点「导出更新包」拿到 zip，发给 WorkBuddy 同步后全网可见。
   ------------------------------------------------------------------ */
(function () {
  'use strict';

  var $ = function (id) { return document.getElementById(id); };
  var PLATE = 'works/plates/', THUMB = 'works/plates/thumbs/';
  var WB = 'https://www.workbuddy.cn/';

  var DATA = {
    photos: [
      { f: 'study-photo-01.jpg', t: '曲线的白', n: '一面弧形的白墙，把天空切成两半。' },
      { f: 'study-photo-02.jpg', t: '树与波纹', n: '新叶刚长出来，背后是一整面起伏的立面。' },
      { f: 'study-photo-03.jpg', t: '倒影里的黄昏', n: '水面把屋檐、人群和晚霞都收了进去。' },
      { f: 'study-photo-04.jpg', t: '海边的蓝', n: '紫色花坡、几辆自行车，和远处港口的红色吊机。' },
      { f: 'study-photo-05.jpg', t: '树荫下的午后', n: '光影落在电动车和石板路上，很安静的一小段路。' },
      { f: 'study-photo-06.jpg', t: '云上的金', n: '傍晚的云被烧成金色，压在城市上头。' },
      { f: 'study-photo-07.jpg', t: '掠过的山', n: '车窗外，树影和山坡一起往后退。' },
      { f: 'study-photo-08.jpg', t: '粼粼的海', n: '跨海大桥很长，海面碎成一片亮。' },
      { f: 'study-photo-09.jpg', t: '林间的落日', n: '太阳卡在树干之间，前景几片叶子红得刚好。' },
      { f: 'study-photo-10.jpg', t: '一树临海', n: '一棵树站在浅水里，远处是山和桥。' },
      { f: 'up-photo-1798165859275-0.jpg', t: '雪山', n: '图们-中朝边境' }
    ],
    portraits: [
      { f: 'bedchamber-photo-01.jpg', t: '黑裙与水晶', n: '亮片把光折成许多份，落在裙摆上。' },
      { f: 'bedchamber-photo-02.jpg', t: '花展的午后', n: '草帽、黑裙子，和一整片开好的花。' },
      { f: 'bedchamber-photo-03.jpg', t: '毕业那天', n: '南科大的草坪，橙蓝色的学位服。' },
      { f: 'bedchamber-photo-04.jpg', t: '渔港与花冠', n: '簪花、旗袍，和身后停着的蓝船。' },
      { f: 'bedchamber-photo-05.jpg', t: '肖像', n: '一张安静的、看向别处的照片。' },
      { f: 'bedchamber-photo-06.jpg', t: '延吉的夜', n: '霓虹亮起，在街边留下的一张合影。' }
    ],
    sites: [
      { name: 'BioLab Atlas · 生物学实验图谱', en: 'A PROTOCOL ATLAS', badge: 'BIOLAB ATLAS',
        desc: '按学科收录 127 个常用生物学实验的原理、方案、统计图解与关键文献，给博士阶段快速查阅用。',
        href: 'https://biolab-atlas.netlify.app',
        img: 'social/site-biolab.jpg', grid: false },
      { name: '生活事务所 · LIFE OS', en: 'PIXEL LIFE GAME', badge: 'LIFE OS',
        desc: '把衣橱搭配、健身手册、菜谱和记账做成像素风小游戏，用做任务的方式管理日常。',
        href: 'https://pixel-life-game-fiona.netlify.app',
        grid: true,
        imgs: ['social/site-pixel-1.jpg', 'social/site-pixel-2.jpg',
               'social/site-pixel-3.jpg', 'social/site-pixel-4.jpg'] }
    ],
    socials: [
      { key: 'wechat', name: '微信公众号', en: 'WECHAT', account: '流浪诗人 Fiona', id: '流浪诗人 Fiona',
        color: '#3fa96b', icon: '微', href: '', qr: 'social/qr-wechat.png',
        tip: '在微信里扫一扫，或复制名称到微信搜索关注。公众号没有网页版主页。' },
      { key: 'douyin', name: '抖音', en: 'DOUYIN', account: '流浪诗人', id: 'tongyan69171',
        color: '#1c1f24', icon: '抖', href: 'https://www.douyin.com/search/tongyan69171',
        qr: 'social/qr-douyin.png', tip: '用抖音 App 扫一扫，或搜索抖音号 tongyan69171。' },
      { key: 'xhs', name: '小红书', en: 'REDNOTE', account: 'Fiona 菲菲菲', id: '360376689',
        color: '#ff3b52', icon: '红', href: 'https://www.xiaohongshu.com/search_result?keyword=360376689',
        qr: 'social/qr-xhs.png', tip: '用小红书 App 扫一扫，或搜索小红书号 360376689。' },
      { key: 'bili', name: '哔哩哔哩', en: 'BILIBILI', account: '菲同学 Fiona', id: 'UID 502387911',
        color: '#38a7db', icon: 'B', href: 'https://space.bilibili.com/502387911',
        qr: 'social/qr-bili.png', tip: '用 B站 App 扫一扫，或直接访问我的个人空间。' }
    ]
  };

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function pad(n) { return ('0' + n).slice(-2); }

  /* ================= 我上传的照片 · 存储层 =================
     IndexedDB 为主（可存几十张），不支持时回退 localStorage。 */
  var LS = 'fiona-uploads-v1';
  var MY = { photos: [], portraits: [] };
  var upSet = 'photos';

  function emptyMY() { return { photos: [], portraits: [] }; }
  function openIDB(cb) {
    if (!window.indexedDB) { cb(null); return; }
    try {
      var req = window.indexedDB.open('fiona-garden-db', 1);
      req.onupgradeneeded = function () {
        if (!req.result.objectStoreNames.contains('kv')) req.result.createObjectStore('kv');
      };
      req.onsuccess = function () { cb(req.result); };
      req.onerror = function () { cb(null); };
    } catch (e) { cb(null); }
  }
  function storeLoad(cb) {
    openIDB(function (db) {
      if (!db) {
        try { cb(JSON.parse(localStorage.getItem(LS) || 'null') || emptyMY()); }
        catch (e) { cb(emptyMY()); }
        return;
      }
      try {
        var r = db.transaction('kv', 'readonly').objectStore('kv').get('uploads');
        r.onsuccess = function () { cb(r.result || emptyMY()); };
        r.onerror = function () { cb(emptyMY()); };
      } catch (e) { cb(emptyMY()); }
    });
  }
  function storeSave(cb) {
    var snapshot = { photos: MY.photos, portraits: MY.portraits };
    openIDB(function (db) {
      if (!db) {
        var ok = true;
        try { localStorage.setItem(LS, JSON.stringify(snapshot)); } catch (e) { ok = false; }
        cb && cb(ok);
        return;
      }
      try {
        var tx = db.transaction('kv', 'readwrite');
        tx.objectStore('kv').put(snapshot, 'uploads');
        tx.oncomplete = function () { cb && cb(true); };
        tx.onerror = function () { cb && cb(false); };
      } catch (e) { cb && cb(false); }
    });
  }

  /* 内置 + 我上传的，统一成一个数组 */
  function arrOf(set) {
    return set === 'photos'
      ? DATA.photos.concat(MY.photos)
      : DATA.portraits.concat(MY.portraits);
  }
  function srcOf(p) { return p.data ? p.data : PLATE + p.f; }
  function thumbOf(p) { return p.thumb ? p.thumb : THUMB + p.f; }

  function renderArticles() {
    var section = $('journalGrid');
    if (!section) return;
    fetch('articles/index.json?v=' + Date.now(), { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : []; })
      .then(function (items) {
        var published = (items || []).filter(function (a) { return a.published; });
        section.innerHTML = published.map(function (a) {
          return '<article class="journalCard card"><div class="kick">' + esc(a.date || 'JOURNAL') + '</div><h3>' + esc(a.title) + '</h3><p>' + esc(a.summary || '') + '</p><details><summary>阅读全文</summary><div class="journalBody">' + esc(a.body || '').replace(/\n/g, '<br>') + '</div></details></article>';
        }).join('') || '<p class="muted">新的文字正在路上。</p>';
      }).catch(function () { section.innerHTML = '<p class="muted">暂时无法加载文章。</p>'; });
  }

  /* ================= 各项渲染 ================= */
  function renderHero() {
    var np = arrOf('photos').length, nr = arrOf('portraits').length;
    $('hPhoto').innerHTML =
      '<img src="' + srcOf(arrOf('photos')[0]) + '" alt="摄影作品">' +
      '<div class="num">' + pad(np) + ' FRAMES</div>' +
      '<div class="lab"><b>摄影作品</b><span>PHOTOGRAPHY / VIEW ALL ↗</span></div>';

    var profile = DATA.profile || {};
    if (profile.name) {
      var h1 = document.querySelector('.hMain h1');
      if (h1) h1.innerHTML = '你好，我是<br><em>' + esc(profile.name) + '</em>';
      var intro = document.querySelector('.hDesc');
      if (intro) intro.textContent = profile.intro || '';
      var chips = document.querySelector('.hMain .chips');
      if (chips) chips.innerHTML = (profile.tags || []).map(function (t) { return '<span class="chip">' + esc(t) + '</span>'; }).join('');
    }
    $('hAbout').innerHTML =
      '<div class="kick">ABOUT / 关于我</div>' +
      '<ul>' + (profile.about || []).map(function (a) {
        return '<li><b>' + esc(a.label) + '</b><span>' + esc(a.detail) + '</span></li>';
      }).join('') + '</ul>';

    var strip = arrOf('portraits').slice(0, 5).map(function (p) {
      return '<img src="' + thumbOf(p) + '" alt="' + esc(p.t) + '">';
    }).join('');
    $('hDark').innerHTML =
      '<div class="txt"><div class="kick">PRIVATE ALBUM / ' + pad(nr) + '</div>' +
      '<b>一些记得住的下午</b>' +
      '<p>花展、毕业典礼、海边的风。<br>都收在这一格黑色的相簿里。</p>' +
      '<a class="lnk" href="#portraits">查看相簿 &nbsp;→</a></div>' +
      '<div class="hStrip">' + strip + '</div>';
  }

  /* ---------------- 摄影自动放映 ---------------- */
  var pIdx = 0, pPaused = false, pTimer = null;

  function renderFilm() {
    var arr = arrOf('photos');
    $('pBar').innerHTML = arr.map(function () { return '<i></i>'; }).join('');
    $('film').innerHTML = arr.map(function (p, i) {
      return '<button data-i="' + i + '" title="' + esc(p.t) + '">' +
             '<img src="' + thumbOf(p) + '" alt="' + esc(p.t) + '"></button>';
    }).join('');
    Array.prototype.forEach.call($('film').querySelectorAll('button'), function (b) {
      b.addEventListener('click', function () { showPhoto(+b.dataset.i, true); });
    });
  }

  function showPhoto(i, immediate) {
    var arr = arrOf('photos');
    pIdx = (i + arr.length) % arr.length;
    var p = arr[pIdx], im = $('bigPhoto');
    im.style.opacity = 0;
    window.setTimeout(function () {
      im.src = srcOf(p);
      im.alt = p.t;
      im.style.opacity = 1;
      im.classList.remove('zoom');
      void im.offsetWidth;
      im.classList.add('zoom');
    }, immediate ? 0 : 240);
    $('pNum').textContent = pad(pIdx + 1);
    $('pTitle').textContent = p.t;
    $('pNote').textContent = p.n;
    var bars = $('pBar').children;
    for (var k = 0; k < bars.length; k++) bars[k].classList.toggle('on', k === pIdx);
    var btns = $('film').querySelectorAll('button');
    for (var j = 0; j < btns.length; j++) btns[j].classList.toggle('on', j === pIdx);
    if (btns[pIdx]) {
      var f = $('film'), b = btns[pIdx];
      var target = b.offsetLeft - f.clientWidth / 2 + b.clientWidth / 2;
      f.scrollTo({ left: Math.max(0, target), behavior: 'smooth' });
    }
  }

  function startPhoto() {
    stopPhoto();
    pTimer = window.setInterval(function () {
      if (!pPaused) showPhoto(pIdx + 1);
    }, 4600);
  }
  function stopPhoto() { if (pTimer) { window.clearInterval(pTimer); pTimer = null; } }

  function renderPhoto() { renderFilm(); showPhoto(0, true); startPhoto(); }

  function bindPhoto() {
    $('pNext').addEventListener('click', function () { showPhoto(pIdx + 1, true); });
    $('pPrev').addEventListener('click', function () { showPhoto(pIdx - 1, true); });
    $('pPlay').addEventListener('click', function () {
      pPaused = !pPaused;
      $('pPlay').textContent = pPaused ? '▶' : '❚❚';
      $('pPlay').title = pPaused ? '继续放映' : '暂停放映';
    });
    $('film').addEventListener('mouseenter', function () { pPaused = true; });
    $('film').addEventListener('mouseleave', function () { pPaused = false; $('pPlay').textContent = '❚❚'; });
    $('stage').addEventListener('click', function (e) {
      if (e.target.closest('.stCtrls')) return;
      openLB('photos', pIdx);
    });
    $('bigPhoto').style.transition = 'opacity .55s ease, transform 7s ease';
  }

  /* ---------------- 个人照片 ---------------- */
  function renderPortraits() {
    var html = DATA.portraits.map(function (p, i) {
      return '<div class="pItem' + (i === 0 ? ' pBig' : '') + '" data-i="' + i + '">' +
             '<img src="' + srcOf(p) + '" alt="' + esc(p.t) + '">' +
             '<div class="pCap">' + esc(p.t) + ' · ' + pad(i + 1) + '</div></div>';
    }).join('');
    html += '<div class="pText"><div class="kick">PORTRAITS / ' + pad(arrOf('portraits').length) + ' FRAMES</div>' +
            '<b>Some afternoons<br>worth keeping.</b>' +
            '<span>照片会一直加，这里不设终点。</span>' +
            '<button class="pTextUp" data-up="portraits">＋ 加新照片 ↗</button></div>';
    $('pGrid').innerHTML = html;
    Array.prototype.forEach.call($('pGrid').querySelectorAll('.pItem'), function (el) {
      el.addEventListener('click', function () { openLB('portraits', +el.dataset.i); });
    });

    /* 我上传的照片单独成区，保持上方 Bento 网格不被撑乱 */
    var extra = MY.portraits;
    if (!extra.length) {
      $('pExtra').innerHTML = '';
      $('pExtra').style.display = 'none';
      return;
    }
    $('pExtra').style.display = '';
    $('pExtra').innerHTML = extra.map(function (p, j) {
      return '<div class="pItem" data-j="' + j + '">' +
             '<img src="' + srcOf(p) + '" alt="' + esc(p.t) + '">' +
             '<span class="localTag">本机</span>' +
             '<div class="pCap">' + esc(p.t) + '</div></div>';
    }).join('');
    Array.prototype.forEach.call($('pExtra').querySelectorAll('.pItem'), function (el) {
      el.addEventListener('click', function () {
        openLB('portraits', DATA.portraits.length + (+el.dataset.j));
      });
    });
  }

  /* ---------------- 做的小站 ---------------- */
  function renderSites() {
    $('sitesGrid').innerHTML = DATA.sites.map(function (s) {
      var shot = s.grid
        ? '<div class="siteShot grid">' + s.imgs.map(function (x) {
            return '<img src="' + x + '" alt="' + esc(s.name) + '">';
          }).join('') + '</div>'
        : '<div class="siteShot"><img src="' + s.img + '" alt="' + esc(s.name) + '"></div>';
      return '<a class="siteCard card" href="' + s.href + '" target="_blank" rel="noopener">' +
        shot +
        '<div class="siteBody">' +
          '<div class="siteBadge">' + esc(s.en) + '</div>' +
          '<h3>' + esc(s.name) + '</h3>' +
          '<p class="siteDesc">' + esc(s.desc) + '</p>' +
          '<div class="siteFoot"><span class="btn btnDark btnSm">前往网站 &nbsp;↗</span>' +
          '<small>' + esc(s.badge) + '</small></div>' +
        '</div></a>';
    }).join('');
  }

  /* ---------------- 自媒体账号 ---------------- */
  function socialBtns(s) {
    var go = s.href
      ? '<a class="btn btnDark btnSm" href="' + s.href + '" target="_blank" rel="noopener">前往主页 &nbsp;↗</a>'
      : '<button class="btn btnDark btnSm" data-copy="' + esc(s.account) + '">复制名称</button>';
    return go + '<button class="btn btnGhost btnSm" data-qr="' + s.key + '">扫码</button>';
  }

  function renderSocial() {
    $('socGrid').innerHTML = DATA.socials.map(function (s, i) {
      var cls = i === 0 ? 'socBig' : (i === 3 ? 'socWide' : '');
      var ico = '<div class="socIco" style="background:' + s.color + '">' + s.icon + '</div>';
      var qr = i === 0
        ? '<img class="qrMini" src="' + s.qr + '" alt="公众号二维码">'
        : '';
      return '<div class="socCard card ' + cls + '">' + qr + ico +
        '<div class="l"><h3>' + esc(s.name) + '</h3>' +
        '<div class="en">' + esc(s.en) + '</div>' +
        '<div class="acc">' + esc(s.account) + '</div>' +
        '<div class="id">' + esc(s.id) + '</div></div>' +
        '<div class="socBtns">' + socialBtns(s) + '</div></div>';
    }).join('');

    Array.prototype.forEach.call($('socGrid').querySelectorAll('[data-qr]'), function (b) {
      b.addEventListener('click', function (e) { e.stopPropagation(); openQR(b.dataset.qr); });
    });
    Array.prototype.forEach.call($('socGrid').querySelectorAll('[data-copy]'), function (b) {
      b.addEventListener('click', function (e) { e.stopPropagation(); copyText(b.dataset.copy, b); });
    });
  }

  function copyText(txt, btn) {
    var done = function () {
      var old = btn.textContent; btn.textContent = '已复制 ✓';
      window.setTimeout(function () { btn.textContent = old; }, 1600);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(done, function () { fallback(); });
    } else fallback();
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = txt; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch (err) { /* noop */ }
      document.body.removeChild(ta);
    }
  }

  /* ---------------- 二维码弹层 ---------------- */
  function openQR(key) {
    var s = null;
    DATA.socials.forEach(function (x) { if (x.key === key) s = x; });
    if (!s) return;
    $('qrKick').textContent = 'SCAN TO FOLLOW · ' + s.en;
    $('qrImg').src = s.qr;
    $('qrName').textContent = s.name + ' · ' + s.account;
    $('qrTip').textContent = s.tip;
    $('qrRow').innerHTML =
      (s.href ? '<a class="btn btnDark btnSm" href="' + s.href + '" target="_blank" rel="noopener">前往主页 ↗</a>' : '') +
      '<button class="btn btnGhost btnSm" id="qrCopy">复制名称 / 号</button>';
    $('qrCopy').addEventListener('click', function () { copyText(s.account, $('qrCopy')); });
    $('qrModal').classList.add('show');
  }
  function closeQR() { $('qrModal').classList.remove('show'); }

  /* ---------------- 灯箱 ---------------- */
  var lbSet = 'photos', lbIdx = 0;
  function openLB(set, i) {
    lbSet = set; lbIdx = i;
    drawLB();
    $('lb').classList.add('show');
  }
  function drawLB() {
    var arr = arrOf(lbSet), p = arr[lbIdx];
    if (!p) return;
    $('lbImg').src = srcOf(p);
    $('lbTitle').textContent = p.t + '  ·  ' + pad(lbIdx + 1) + ' / ' + pad(arr.length);
    $('lbNote').textContent = p.n;
  }
  function closeLB() { $('lb').classList.remove('show'); }
  function stepLB(d) {
    var n = arrOf(lbSet).length;
    lbIdx = (lbIdx + d + n) % n;
    drawLB();
  }

  /* ================= 上传管理面板 ================= */
  function fileToImage(file, cb) {
    var fr = new FileReader();
    fr.onload = function () {
      var im = new Image();
      im.onload = function () { cb(im); };
      im.onerror = function () { cb(null); };
      im.src = fr.result;
    };
    fr.onerror = function () { cb(null); };
    fr.readAsDataURL(file);
  }
  function drawToData(im, maxSide, q) {
    var w = im.naturalWidth || im.width, h = im.naturalHeight || im.height;
    var s = Math.min(1, maxSide / Math.max(w, h));
    var c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(w * s));
    c.height = Math.max(1, Math.round(h * s));
    var cx = c.getContext('2d');
    cx.fillStyle = '#fff'; cx.fillRect(0, 0, c.width, c.height);
    cx.drawImage(im, 0, 0, c.width, c.height);
    return c.toDataURL('image/jpeg', q);
  }

  function addFiles(set, list) {
    var files = Array.prototype.slice.call(list || []).filter(function (f) {
      return /^image\//i.test(f.type) || /\.(jpe?g|png|webp|gif|bmp)$/i.test(f.name);
    });
    if (!files.length) { alert('请选择 JPG / PNG / WebP 等图片文件'); return; }
    $('upBusy').textContent = '正在处理 ' + files.length + ' 张照片…';
    var left = files.length, added = 0;
    files.forEach(function (file, idx) {
      fileToImage(file, function (im) {
        if (im) {
          try {
            var big = drawToData(im, 1500, 0.84);
            var thumb = drawToData(im, 360, 0.78);
            MY[set].push({
              f: 'up-' + (set === 'photos' ? 'photo' : 'portrait') + '-' +
                 Date.now() + '-' + idx + '.jpg',
              t: (file.name || '新照片').replace(/\.[^.]+$/, '').slice(0, 26) || '新照片',
              n: '', data: big, thumb: thumb, local: true
            });
            added++;
          } catch (e) { /* 单张失败不影响其余 */ }
        }
        left--;
        if (!left) {
          storeSave(function () {
            $('upBusy').textContent = added ? ('已添加 ' + added + ' 张') : '处理失败，请换张图试试';
            refresh();
            renderUpList();
            window.setTimeout(function () { $('upBusy').textContent = ''; }, 2600);
          });
        }
      });
    });
  }

  function renderUpList() {
    var arr = MY[upSet];
    Array.prototype.forEach.call(document.querySelectorAll('.upTabs button'), function (b) {
      b.classList.toggle('on', b.dataset.us === upSet);
    });
    if (!arr.length) {
      $('upList').innerHTML = '<div class="upEmpty">还没有上传照片。点上面「＋ 选择照片」加几张吧。</div>';
    } else {
      $('upList').innerHTML = arr.map(function (p, i) {
        return '<div class="upRow" data-i="' + i + '">' +
          '<img src="' + thumbOf(p) + '" alt="">' +
          '<div class="upFields">' +
            '<input class="upT" type="text" value="' + esc(p.t) + '" placeholder="标题" maxlength="40">' +
            '<input class="upN" type="text" value="' + esc(p.n) + '" placeholder="一句话说明（可不填）" maxlength="80">' +
          '</div>' +
          '<div class="upOps">' +
            '<button data-act="up" title="上移">↑</button>' +
            '<button data-act="down" title="下移">↓</button>' +
            '<button data-act="del" title="删除" class="del">×</button>' +
          '</div></div>';
      }).join('');
    }
    var total = MY.photos.length + MY.portraits.length;
    $('upStat').innerHTML = '本机已保存 <b>' + total + '</b> 张（摄影 ' + MY.photos.length +
      ' · 个人 ' + MY.portraits.length + '）';
    $('upExport').disabled = total === 0;
    $('upClear').disabled = total === 0;
  }

  function openUp(set) {
    upSet = set || 'photos';
    renderUpList();
    $('upModal').classList.add('show');
    document.body.style.overflow = 'hidden';
  }
  function closeUp() {
    $('upModal').classList.remove('show');
    document.body.style.overflow = '';
  }

  function stamp() {
    var d = new Date();
    return '' + d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) +
      '-' + pad(d.getHours()) + pad(d.getMinutes());
  }

  function exportZip() {
    if (!window.JSZip) { alert('导出组件没加载成功，请刷新页面再试'); return; }
    var total = MY.photos.length + MY.portraits.length;
    if (!total) return;
    var zip = new window.JSZip();
    var manifest = { photos: [], portraits: [] };
    ['photos', 'portraits'].forEach(function (set) {
      MY[set].forEach(function (p) {
        if (!p.data || !p.thumb) return;
        zip.file('works/plates/' + p.f, p.data.split(',')[1], { base64: true });
        zip.file('works/plates/thumbs/' + p.f, p.thumb.split(',')[1], { base64: true });
        manifest[set].push({ f: p.f, t: p.t, n: p.n });
      });
    });
    zip.file('my-uploads.json', JSON.stringify(manifest, null, 2));
    zip.file('使用说明.txt',
      'Fiona\'s Garden · 照片更新包\n' +
      '生成时间：' + new Date().toLocaleString('zh-CN') + '\n' +
      '共 ' + total + ' 张（摄影作品 ' + MY.photos.length + ' 张 / 个人照片 ' + MY.portraits.length + ' 张）\n\n' +
      '【怎么用】\n' +
      '方式 A（最省事）：把整个 zip 发给我（WorkBuddy），我会把照片合并进站点并同步到原网址，网址不变。\n' +
      '方式 B（自己部署）：解压后把 works/plates/ 与 works/plates/thumbs/ 里的 jpg 放进网站同名目录，\n' +
      '  再把 my-uploads.json 里的条目加进 interior.js 的 DATA.photos / DATA.portraits，重新上传整个站点。\n\n' +
      '【包里有什么】\n' +
      '  works/plates/*.jpg          大图（最长边 1500px）\n' +
      '  works/plates/thumbs/*.jpg   缩略图（最长边 360px）\n' +
      '  my-uploads.json             每张照片属于哪个板块、标题、说明\n');

    $('upBusy').textContent = '正在打包…';
    zip.generateAsync({ type: 'blob', compression: 'STORE' }).then(function (blob) {
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'Fiona-photos-' + stamp() + '.zip';
      document.body.appendChild(a);
      a.click();
      window.setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 1200);
      $('upBusy').textContent = '✓ 已导出，把 zip 发给我即可同步上线';
      window.setTimeout(function () { $('upBusy').textContent = ''; }, 4000);
    }, function () {
      $('upBusy').textContent = '打包失败，请重试';
    });
  }

  function bindUpload() {
    /* 页面上所有「上传 / 管理」入口（含动态生成的）走事件委托 */
    document.addEventListener('click', function (e) {
      var b = e.target.closest('[data-up]');
      if (b) { e.preventDefault(); openUp(b.dataset.up); }
    });

    $('upClose').addEventListener('click', closeUp);
    $('upModal').addEventListener('click', function (e) {
      if (e.target === $('upModal')) closeUp();
    });
    Array.prototype.forEach.call(document.querySelectorAll('.upTabs button'), function (b) {
      b.addEventListener('click', function () { upSet = b.dataset.us; renderUpList(); });
    });

    $('upFile').addEventListener('change', function (e) {
      addFiles(upSet, e.target.files);
      e.target.value = '';
    });
    var drop = $('upDrop');
    drop.addEventListener('click', function () { $('upFile').click(); });
    ['dragenter', 'dragover'].forEach(function (ev) {
      drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.add('over'); });
    });
    ['dragleave', 'drop'].forEach(function (ev) {
      drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.remove('over'); });
    });
    drop.addEventListener('drop', function (e) {
      if (e.dataTransfer && e.dataTransfer.files) addFiles(upSet, e.dataTransfer.files);
    });

    /* 列表里的编辑 / 排序 / 删除 */
    $('upList').addEventListener('change', function (e) {
      var row = e.target.closest('.upRow'); if (!row) return;
      var i = +row.dataset.i, p = MY[upSet][i]; if (!p) return;
      if (e.target.classList.contains('upT')) p.t = e.target.value.slice(0, 40) || '新照片';
      if (e.target.classList.contains('upN')) p.n = e.target.value.slice(0, 80);
      storeSave(function () { refresh(); });
    });
    $('upList').addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-act]'); if (!btn) return;
      var row = btn.closest('.upRow'), i = +row.dataset.i, arr = MY[upSet];
      var act = btn.dataset.act;
      if (act === 'up' && i > 0) { var t = arr[i - 1]; arr[i - 1] = arr[i]; arr[i] = t; }
      if (act === 'down' && i < arr.length - 1) { var t2 = arr[i + 1]; arr[i + 1] = arr[i]; arr[i] = t2; }
      if (act === 'del') arr.splice(i, 1);
      storeSave(function () { refresh(); renderUpList(); });
    });

    $('upExport').addEventListener('click', exportZip);
    $('upClear').addEventListener('click', function () {
      if (!window.confirm('确定清空本机保存的全部上传照片吗？（不影响网站已有的照片）')) return;
      MY = emptyMY();
      storeSave(function () { refresh(); renderUpList(); });
    });
  }

  /* ================= 计数 / 本机状态提示 ================= */
  function updateCounts() {
    var np = arrOf('photos').length, nr = arrOf('portraits').length;
    $('photoCount').textContent = pad(np) + ' FRAMES';
    $('photoTotal').textContent = pad(np);
    $('portraitCount').textContent = pad(nr) + ' FRAMES';

    var lp = MY.photos.length, lr = MY.portraits.length;
    $('worksLocal').innerHTML = lp
      ? '<span class="dot"></span>你在本机加了 <b>' + lp + '</b> 张摄影作品 · 仅此设备可见 · ' +
        '<button data-up="photos">管理 / 导出 ↗</button>'
      : '';
    $('portraitsLocal').innerHTML = lr
      ? '<span class="dot"></span>你在本机加了 <b>' + lr + '</b> 张个人照片 · 仅此设备可见 · ' +
        '<button data-up="portraits">管理 / 导出 ↗</button>'
      : '';
    $('worksLocal').style.display = lp ? '' : 'none';
    $('portraitsLocal').style.display = lr ? '' : 'none';
  }

  /* ================= 重新渲染（数据变化后） ================= */
  function refresh() {
    renderHero();
    renderPhoto();
    renderPortraits();
    updateCounts();
  }

  /* ================= 入场动画 / 导航高亮 ================= */
  function initReveal() {
    var els = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (list) {
        list.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px 40px 0px' });
      Array.prototype.forEach.call(els, function (el) { io.observe(el); });
    }
    window.setTimeout(function () {
      Array.prototype.forEach.call(els, function (el) { el.classList.add('in'); });
    }, 1400);
  }

  function initNav() {
    var links = document.querySelectorAll('#navLinks a');
    if (!('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (list) {
      list.forEach(function (en) {
        if (!en.isIntersecting) return;
        Array.prototype.forEach.call(links, function (a) {
          a.classList.toggle('on', a.dataset.nav === en.target.id);
        });
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    ['works', 'portraits', 'journal', 'sites', 'social'].forEach(function (id) {
      var el = $(id); if (el) io.observe(el);
    });
  }

  /* ================= 已同步照片：自动清掉本机副本 =================
     用户把导出的 zip 发给我、我合并上线后，会把文件名写进 works/synced.json。
     网页加载时读它，把本机 IndexedDB 里同名的临时副本删除，避免刷新后照片重复。 */
  function pruneSynced(cb) {
    fetch('works/synced.json?t=' + Date.now(), { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : []; })
      .then(function (list) {
        if (!list || !list.length) { cb(); return; }
        var before = MY.photos.length + MY.portraits.length;
        ['photos', 'portraits'].forEach(function (set) {
          MY[set] = MY[set].filter(function (p) { return list.indexOf(p.f) < 0; });
        });
        if (MY.photos.length + MY.portraits.length !== before) {
          storeSave(function () { cb(); });
        } else { cb(); }
      })
      .catch(function () { cb(); });
  }

  /* ================= 启动 ================= */
  function boot() {
    /* 静态元素的事件（只绑一次） */
    $('qrClose').addEventListener('click', closeQR);
    $('qrModal').addEventListener('click', function (e) { if (e.target === $('qrModal')) closeQR(); });
    $('lbClose').addEventListener('click', closeLB);
    $('lbPrev').addEventListener('click', function (e) { e.stopPropagation(); stepLB(-1); });
    $('lbNext').addEventListener('click', function (e) { e.stopPropagation(); stepLB(1); });
    $('lb').addEventListener('click', function (e) { if (e.target === $('lb') || e.target.id === 'lbImg') closeLB(); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { closeLB(); closeQR(); closeUp(); }
      if ($('lb').classList.contains('show')) {
        if (e.key === 'ArrowLeft') stepLB(-1);
        if (e.key === 'ArrowRight') stepLB(1);
      }
    });
    bindPhoto();
    bindUpload();

    /* 先读本机上传 → 剔除已同步到线上的 → 再渲染 */
    storeLoad(function (data) {
      MY = {
        photos: (data && data.photos) || [],
        portraits: (data && data.portraits) || []
      };
      pruneSynced(function () {
        refresh();
        renderSites();
        renderSocial();
        renderArticles();
        initReveal();
        initNav();
      });
    });
  }

  function loadContentThenBoot() {
    fetch('site-content.json?v=' + Date.now(), { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (remote) {
        if (remote) ['photos','portraits','sites','socials','profile'].forEach(function (k) {
          if (remote[k] !== undefined) DATA[k] = remote[k];
        });
      })
      .catch(function () {})
      .then(boot);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadContentThenBoot);
  } else { loadContentThenBoot(); }
})();
