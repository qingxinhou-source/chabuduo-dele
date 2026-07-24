// js/disguise-common.js
// 伪装皮肤（skins/*）共用的「小说文件读取」与「视频安全嵌入」逻辑。
// 目的：消除 5 个皮肤里重复的 FileReader / XSS 风险视频拼接代码。
// 加载方式：在皮肤 <head> 中 <script src="../js/disguise-common.js"></script>
(function (global) {
  'use strict';

  // 读取本地文本文件（.txt/.md/.epub/.csv 等），按行拆分（过滤空行）。
  // opts: { accept, onLoaded(filename, lines), onError(reason) }
  // 各皮肤的差异（accept 过滤、加载后动作、提示文案）由 onLoaded 回调自己处理，
  // 这里只负责「选文件 → FileReader 读文本 → 拆行」这一段真正的重复逻辑。
  function pickAndReadFile(opts) {
    opts = opts || {};
    var input = document.createElement('input');
    input.type = 'file';
    input.accept = opts.accept || '.txt,.md';
    input.onchange = function (e) {
      var file = e.target.files && e.target.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function (ev) {
        var text = typeof ev.target.result === 'string' ? ev.target.result : '';
        var lines = text.split(/\r?\n/).filter(function (l) { return l.trim(); });
        if (typeof opts.onLoaded === 'function') opts.onLoaded(file.name, lines);
      };
      reader.onerror = function () {
        if (typeof opts.onError === 'function') opts.onError('read');
      };
      reader.readAsText(file, 'UTF-8');
    };
    input.click();
  }

  // 视频地址安全校验：拦截 javascript:/data:/vbscript: 等危险协议。
  function isSafeVideoUrl(url) {
    var u = (url || '').trim();
    if (/^(javascript|data|vbscript):/i.test(u)) return false;
    if (/^(https?:)?\/\//i.test(u)) return true;
    if (/^[\w.-]+\.(mp4|webm|ogg|m3u8)(\?.*)?$/i.test(u)) return true;
    if (/^[\/.]/.test(u)) return true;
    return false;
  }

  // 安全嵌入视频：通过 DOM 属性赋值，避免 innerHTML 拼接导致 XSS。
  // 返回 video 元素（地址不安全时返回 null）。
  // onError(reason): 'unsafe' | 'load'
  function embedVideo(container, url, onError) {
    if (!container) return null;
    container.innerHTML = '';
    if (!isSafeVideoUrl(url)) {
      if (typeof onError === 'function') onError('unsafe');
      return null;
    }
    var video = document.createElement('video');
    video.id = 'embedVideo';
    video.src = url;
    video.controls = true;
    video.autoplay = true;
    video.style.maxWidth = '100%';
    video.style.maxHeight = '100%';
    container.appendChild(video);
    video.addEventListener('error', function () {
      if (typeof onError === 'function') onError('load');
    });
    return video;
  }

  global.Disguise = {
    pickAndReadFile: pickAndReadFile,
    isSafeVideoUrl: isSafeVideoUrl,
    embedVideo: embedVideo
  };
})(window);
