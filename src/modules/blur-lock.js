/**
 * 视线切换自锁系统 (Tab Blur Lock)
 * 当用户切换到其他标签页时自动隐藏敏感内容
 * 
 * 功能：
 * - 自动暂停视频/音频
 * - 隐藏小说/敏感内容
 * - 显示安全占位符
 * - 支持自定义隐藏策略
 */

(function() {
  'use strict';

  // ============================
  // 配置
  // ============================
  const config = {
    // 延迟执行时间（毫秒）
    blurDelay: 100,
    
    // 是否显示占位符
    showPlaceholder: true,
    
    // 占位符文字
    placeholderText: '💼 正在工作中...',
    
    // 需要隐藏的选择器
    hideSelectors: [
      '.novel-content',      // 小说内容
      '.video-container',    // 视频容器
      '.mofa-content',      // 摸鱼内容
      '[data-sensitive]'     // 标记了敏感属性的元素
    ],
    
    // 需要暂停的媒体选择器
    mediaSelectors: [
      'video',
      'audio',
      'iframe[src*="youtube"]',
      'iframe[src*="bilibili"]'
    ]
  };

  // ============================
  // 状态管理
  // ============================
  const state = {
    isBlurred: false,
    hiddenElements: [],
    pausedMedia: [],
    placeholder: null
  };

  // ============================
  // 创建占位符
  // ============================
  function createPlaceholder() {
    if (state.placeholder) return state.placeholder;

    const placeholder = document.createElement('div');
    placeholder.className = 'blur-placeholder';
    placeholder.innerHTML = `
      <div style="
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        height: 100%;
        min-height: 300px;
        background: var(--color-off-white, #F5F2ED);
        border-radius: var(--radius-lg, 16px);
        padding: var(--space-2xl, 48px);
        text-align: center;
      ">
        <div style="font-size: 64px; margin-bottom: var(--space-lg, 24px);">
          📊
        </div>
        <h3 style="
          font-size: var(--font-size-xl, 20px);
          color: var(--color-text-primary, #3D3A36);
          margin-bottom: var(--space-sm, 8px);
        ">
          数据分析进行中
        </h3>
        <p style="
          font-size: var(--font-size-md, 15px);
          color: var(--color-text-secondary, #7A7570);
        ">
          正在处理数据，请稍候...
        </p>
      </div>
    `;

    state.placeholder = placeholder;
    return placeholder;
  }

  // ============================
  // 隐藏敏感内容
  // ============================
  function hideSensitiveContent() {
    if (state.isBlurred) return;
    state.isBlurred = true;

    // 隐藏匹配选择器的元素
    config.hideSelectors.forEach(selector => {
      const elements = document.querySelectorAll(selector);
      elements.forEach(el => {
        // 保存原始状态
        el._originalDisplay = el.style.display;
        el.style.display = 'none';
        state.hiddenElements.push(el);

        // 如果是视频容器，插入占位符
        if (config.showPlaceholder && selector.includes('video')) {
          const placeholder = createPlaceholder();
          el.parentNode.insertBefore(placeholder, el.nextSibling);
        }
      });
    });

    // 暂停媒体
    config.mediaSelectors.forEach(selector => {
      const media = document.querySelectorAll(selector);
      media.forEach(m => {
        if (m.tagName === 'VIDEO' || m.tagName === 'AUDIO') {
          if (!m.paused) {
            m.pause();
            state.pausedMedia.push(m);
          }
        } else if (m.tagName === 'IFRAME') {
          // 对于 iframe，尝试发送暂停消息
          try {
            m.contentWindow.postMessage('{"event":"command","func":"pauseVideo","args":""}', '*');
          } catch (e) {
            // 跨域限制，忽略
          }
        }
      });
    });

    // 触发自定义事件
    document.dispatchEvent(new CustomEvent('blurlock:activated'));
  }

  // ============================
  // 恢复内容
  // ============================
  function restoreContent() {
    if (!state.isBlurred) return;
    state.isBlurred = false;

    // 恢复隐藏的元素
    state.hiddenElements.forEach(el => {
      if (el._originalDisplay !== undefined) {
        el.style.display = el._originalDisplay;
        delete el._originalDisplay;
      }
    });
    state.hiddenElements = [];

    // 移除占位符
    if (state.placeholder && state.placeholder.parentNode) {
      state.placeholder.parentNode.removeChild(state.placeholder);
    }

    // 注意：不自动恢复媒体播放，需要用户手动操作
    state.pausedMedia = [];

    // 触发自定义事件
    document.dispatchEvent(new CustomEvent('blurlock:deactivated'));
  }

  // ============================
  // 设置事件监听
  // ============================
  function setupListeners() {
    let blurTimeout = null;
    let focusTimeout = null;

    // 页面失去焦点
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        blurTimeout = setTimeout(() => {
          hideSensitiveContent();
        }, config.blurDelay);
      } else {
        if (blurTimeout) {
          clearTimeout(blurTimeout);
          blurTimeout = null;
        }
        focusTimeout = setTimeout(() => {
          restoreContent();
        }, 50);
      }
    });

    // window blur/focus（备用）
    window.addEventListener('blur', () => {
      blurTimeout = setTimeout(() => {
        if (document.hidden) return; // visibilitychange 会处理
        hideSensitiveContent();
      }, config.blurDelay);
    });

    window.addEventListener('focus', () => {
      if (blurTimeout) {
        clearTimeout(blurTimeout);
        blurTimeout = null;
      }
      focusTimeout = setTimeout(() => {
        restoreContent();
      }, 50);
    });

    // 清理定时器
    window.addEventListener('beforeunload', () => {
      if (blurTimeout) clearTimeout(blurTimeout);
      if (focusTimeout) clearTimeout(focusTimeout);
    });
  }

  // ============================
  // 公开API
  // ============================
  window.BlurLock = {
    /**
     * 注册需要隐藏的元素
     * @param {Element|string} elementOrSelector - 元素或选择器
     */
    register: function(elementOrSelector) {
      if (typeof elementOrSelector === 'string') {
        if (!config.hideSelectors.includes(elementOrSelector)) {
          config.hideSelectors.push(elementOrSelector);
        }
      } else {
        elementOrSelector.setAttribute('data-sensitive', 'true');
      }
    },

    /**
     * 手动触发隐藏
     */
    hide: hideSensitiveContent,

    /**
     * 手动恢复
     */
    restore: restoreContent,

    /**
     * 检查是否处于隐藏状态
     */
    isActive: function() {
      return state.isBlurred;
    },

    /**
     * 更新配置
     */
    configure: function(newConfig) {
      Object.assign(config, newConfig);
    }
  };

  // ============================
  // 初始化
  // ============================
  function init() {
    setupListeners();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
