// js/unlock-guard.js
// 子页面 / 皮肤的解锁守卫。
// 未解锁（既无 ?unlocked=true，也无 sessionStorage 标记 cbddl_unlocked）时，
// 重定向到伪装白皮书页（由本脚本标签的 data-redirect 指定相对路径）。
// 与 index.html 内置的守卫逻辑保持一致：直接裸链打开子页面也会被弹回伪装页。
// 用法：<script src=".../unlock-guard.js" data-redirect="../white-paper.html"></script>
(function () {
  'use strict';

  // 找到带 data-redirect 的那个脚本标签（即本文件自身）
  var me = null;
  var scripts = document.scripts;
  for (var i = 0; i < scripts.length; i++) {
    if (scripts[i].getAttribute('data-redirect')) { me = scripts[i]; break; }
  }
  if (!me) return; // 未配置重定向目标，跳过（避免误拦截）

  var target = me.getAttribute('data-redirect');

  try {
    var params = new URLSearchParams(window.location.search);
    var unlocked =
      params.get('unlocked') === 'true' ||
      sessionStorage.getItem('cbddl_unlocked') === 'true';

    if (!unlocked) {
      window.location.replace(target);
    }
  } catch (e) {
    // 极端环境（无 URLSearchParams / sessionStorage）下保守处理：弹回伪装页
    window.location.replace(target);
  }
})();
