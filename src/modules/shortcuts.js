/**
 * 全局快捷键系统
 * 实现防翻车全局安全机制
 * 
 * 功能列表：
 * - M 键：一键静音（Mute Hotkey）
 * - ESC 键：暂停所有媒体并退出全屏
 * - Ctrl+B：一键雾化（Blur Fog）
 * - Tab 离开：视线切换自锁（Blur Lock）
 */

(function() {
  'use strict';

  // ============================
  // 状态管理
  // ============================
  const state = {
    isMuted: false,
    isBlurred: false,
    shortcutsEnabled: true
  };

  // ============================
  // 一键静音 (Mute Hotkey)
  // ============================
  function muteAllMedia() {
    // 暂停所有 audio 和 video 元素
    const mediaElements = document.querySelectorAll('audio, video');
    mediaElements.forEach(media => {
      if (!media.paused) {
        media.pause();
        media._wasPlaying = true;
      }
    });

    // 如果有音频上下文（Web Audio API）
    if (window._audioContexts) {
      window._audioContexts.forEach(ctx => {
        if (ctx.state === 'running') {
          ctx.suspend();
        }
      });
    }

    state.isMuted = true;
    showHint('🔇 已静音并暂停所有媒体');
    
    // 可选：设置页面标题闪烁提醒
    document.title = '⚠️ [已静音] ' + document.title.replace(/^⚠️ \[已静音\] /, '');
  }

  function restoreMedia() {
    const mediaElements = document.querySelectorAll('audio, video');
    mediaElements.forEach(media => {
      if (media._wasPlaying) {
        media.play().catch(() => {});
        media._wasPlaying = false;
      }
    });

    if (window._audioContexts) {
      window._audioContexts.forEach(ctx => {
        if (ctx.state === 'suspended') {
          ctx.resume();
        }
      });
    }

    state.isMuted = false;
    showHint('🔊 已恢复媒体播放');
    document.title = document.title.replace(/^⚠️ \[已静音\] /, '');
  }

  // ============================
  // 一键雾化 (Blur Fog)
  // ============================
  function toggleBlur() {
    const mainContent = document.getElementById('mainContent') || document.body;
    
    if (state.isBlurred) {
      mainContent.classList.remove('blur-fog');
      mainContent.classList.add('blur-none');
      state.isBlurred = false;
      showHint('👁️ 已清除雾化');
    } else {
      mainContent.classList.add('blur-fog');
      mainContent.classList.remove('blur-none');
      state.isBlurred = true;
      showHint('🌫️ 已启用雾化 - 内容已模糊');
    }
  }

  // ============================
  // ESC 退出全屏
  // ============================
  function handleEscape() {
    // 如果处于全屏模式，退出
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
      showHint('🚪 已退出全屏模式');
      return;
    }

    // 否则暂停所有媒体
    muteAllMedia();
  }

  // ============================
  // 视线切换自锁 (Tab Blur Lock)
  // ============================

  // ============================
  // 提示显示
  // ============================
  function showHint(text) {
    const hint = document.getElementById('shortcutHint');
    const hintText = document.getElementById('hintText');
    
    if (!hint || !hintText) return;

    hintText.textContent = text;
    hint.style.opacity = '1';

    // 2秒后自动隐藏
    clearTimeout(hint._timeout);
    hint._timeout = setTimeout(() => {
      hint.style.opacity = '0';
    }, 2000);
  }

  // ============================
  // 键盘事件监听
  // ============================
  function setupKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
      if (!state.shortcutsEnabled) return;

      // 忽略在输入框中的按键
      const tag = e.target.tagName.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') {
        return;
      }

      // M 键：静音/恢复
      if (e.key === 'm' || e.key === 'M') {
        e.preventDefault();
        if (state.isMuted) {
          restoreMedia();
        } else {
          muteAllMedia();
        }
      }

      // ESC 键：退出全屏/暂停
      if (e.key === 'Escape') {
        e.preventDefault();
        handleEscape();
      }

      // Ctrl+B：雾化切换
      if ((e.ctrlKey || e.metaKey) && (e.key === 'b' || e.key === 'B')) {
        e.preventDefault();
        toggleBlur();
      }
    });

    // 显示快捷键提示
    document.addEventListener('keydown', (e) => {
      if (e.key === '?' || (e.shiftKey && e.key === '/')) {
        e.preventDefault();
        showShortcutHelp();
      }
    });
  }

  // ============================
  // 快捷键帮助
  // ============================
  function showShortcutHelp() {
    const help = `
快捷键列表：
- M: 一键静音/恢复
- ESC: 退出全屏/暂停媒体
- Ctrl+B: 一键雾化切换
- ?: 显示此帮助
    `.trim();

    alert(help);
  }

  // ============================
  // 公开API
  // ============================
  window.Shortcuts = {
    enable: () => { state.shortcutsEnabled = true; },
    disable: () => { state.shortcutsEnabled = false; },
    mute: muteAllMedia,
    restore: restoreMedia,
    toggleBlur: toggleBlur,
    showHint: showHint
  };

  // ============================
  // 初始化
  // ============================
  function init() {
    setupKeyboardShortcuts();
    document.addEventListener('blurlock:activated', () => showHint('🔒 检测到离开标签页 - 已自动暂停'));
    document.addEventListener('blurlock:deactivated', () => showHint('👁️ 已恢复显示'));
  }

  // DOM 准备完毕后初始化
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
