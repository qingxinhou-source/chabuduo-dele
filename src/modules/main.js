/**
 * 主逻辑文件
 * 处理页面交互、导航、动画等
 */

(function() {
  'use strict';

  // ============================
  // 导航高亮
  // ============================
  function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');

    // 根据当前页面高亮导航
    function highlightCurrentPage() {
      const currentPage = window.location.pathname.split('/').pop() || 'index.html';
      const currentPath = window.location.pathname;

      navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');

        // 首页
        if ((currentPage === 'index.html' || currentPage === '') && href === 'index.html') {
          link.classList.add('active');
        }
        // 标准模板页
        else if (currentPath.includes('templates') && href.includes('templates')) {
          link.classList.add('active');
        }
        // 黄金中庸秤页
        else if (currentPath.includes('golden-balance') && href.includes('golden-balance')) {
          link.classList.add('active');
        }
        // 网址导航页
        else if (currentPath.includes('navigation') && href.includes('navigation')) {
          link.classList.add('active');
        }
        // 其他页面（工具页、防御工事页），高亮对应分类
        else if (href === currentPage) {
          link.classList.add('active');
        }
      });
    }

    // 如果是首页，保留锚点平滑滚动
    if (currentPage === 'index.html' || currentPage === '') {
      const sections = document.querySelectorAll('section[id]');

      navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
          const href = link.getAttribute('href');
          
          // 如果是锚点链接（首页内导航）
          if (href.startsWith('#')) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
              target.scrollIntoView({ behavior: 'smooth', block: 'start' });
              
              // 高亮对应的导航项
              navLinks.forEach(l => l.classList.remove('active'));
              link.classList.add('active');
            }
          }
        });
      });

      // 滚动时高亮当前区域（使用 rAF 节流）
      let scrollTicking = false;

      function onScroll() {
        if (scrollTicking) return;
        scrollTicking = true;

        requestAnimationFrame(function() {
          const scrollPos = window.scrollY + 100;

          sections.forEach(function(section) {
            const top = section.offsetTop;
            const bottom = top + section.offsetHeight;
            const id = section.getAttribute('id');

            if (scrollPos >= top && scrollPos < bottom) {
              const correspondingLink = document.querySelector('.nav-link[href="#' + id + '"]');
              if (correspondingLink) {
                navLinks.forEach(function(l) { l.classList.remove('active'); });
                correspondingLink.classList.add('active');
              }
            }
          });

          scrollTicking = false;
        });
      }

      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }

    // 初始高亮
    highlightCurrentPage();
  }

  // ============================
  // 卡片点击效果
  // ============================
  function setupCardInteractions() {
    const cards = document.querySelectorAll('.card');
    
    cards.forEach(card => {
      // 添加点击反馈
      card.addEventListener('click', function() {
        this.style.transform = 'scale(0.98)';
        setTimeout(() => {
          this.style.transform = '';
        }, 150);
      });

      // 键盘无障碍
      card.setAttribute('tabindex', '0');
      card.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
          card.click();
        }
      });
    });
  }

  // ============================
  // 动画效果
  // ============================
  function setupAnimations() {
    // 使用 Intersection Observer 实现滚动动画
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade-in');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    // 观察所有卡片和分区
    document.querySelectorAll('.card, section').forEach(el => {
      observer.observe(el);
    });
  }

  // ============================
  // 安全静态化（用于伪装模式）
  // ============================
  function setupSecurityFeatures() {
    // 禁用右键菜单（可选，通过data属性控制）
    document.addEventListener('contextmenu', (e) => {
      if (document.body.hasAttribute('data-disable-rightclick')) {
        e.preventDefault();
        return false;
      }
    });

    // 自动隐藏光标（鼠标静止3秒）
    let cursorTimeout = null;
    let lastMouseMove = Date.now();

    document.addEventListener('mousemove', () => {
      lastMouseMove = Date.now();
      
      if (document.body.style.cursor === 'none') {
        document.body.style.cursor = '';
      }

      if (cursorTimeout) {
        clearTimeout(cursorTimeout);
      }

      cursorTimeout = setTimeout(() => {
        if (Date.now() - lastMouseMove >= 3000) {
          if (document.body.hasAttribute('data-auto-hide-cursor')) {
            document.body.style.cursor = 'none';
          }
        }
      }, 3000);
    });
  }

  // ============================
  // 设备检测功能
  // ============================
  var deviceTypeCache = null;

  function detectDeviceType() {
    if (deviceTypeCache) return deviceTypeCache;

    var userAgent = navigator.userAgent || navigator.vendor || window.opera;
    
    // 检测移动设备
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(userAgent);
    
    // 检测具体设备类型
    let deviceType = 'desktop';
    let deviceName = '桌面端';
    let deviceIcon = '🖥️';
    
    if (isMobile) {
      deviceType = 'mobile';
      deviceName = '移动端';
      deviceIcon = '📱';
      
      // 更详细的移动设备检测
      if (/iPad|tablet/i.test(userAgent)) {
        deviceName = '平板端';
        deviceIcon = '📱';
      } else if (/Android/i.test(userAgent)) {
        deviceName = '安卓手机';
        deviceIcon = '📱';
      } else if (/iPhone|iPod/i.test(userAgent)) {
        deviceName = '苹果手机';
        deviceIcon = '📱';
      }
    } else {
      // 桌面设备检测
      if (/Windows/i.test(userAgent)) {
        deviceName = 'Windows 桌面';
        deviceIcon = '🖥️';
      } else if (/Mac/i.test(userAgent)) {
        deviceName = 'Mac 桌面';
        deviceIcon = '🖥️';
      } else if (/Linux/i.test(userAgent)) {
        deviceName = 'Linux 桌面';
        deviceIcon = '🖥️';
      }
    }
    
    // 检测浏览器类型
    let browserType = 'unknown';
    let browserName = '未知浏览器';
    let browserIcon = '🌐';
    
    // 重要：必须先检测 Edge，因为 Edge 的 User Agent 也包含 Chrome 字样
    if (/Edg|AEdg/i.test(userAgent)) {
      browserType = 'edge';
      browserName = 'Microsoft Edge';
      browserIcon = '🔷';
    } else if (/Chrome/i.test(userAgent) && !/Edg|AEdg/i.test(userAgent)) {
      browserType = 'chrome';
      browserName = 'Google Chrome';
      browserIcon = '🔴';
    } else if (/Firefox/i.test(userAgent)) {
      browserType = 'firefox';
      browserName = 'Mozilla Firefox';
      browserIcon = '🦊';
    } else if (/Safari/i.test(userAgent) && !/Chrome/i.test(userAgent)) {
      browserType = 'safari';
      browserName = 'Apple Safari';
      browserIcon = '🧭';
    } else if (/Opera|OPR/i.test(userAgent)) {
      browserType = 'opera';
      browserName = 'Opera';
      browserIcon = '🔴';
    }
    
    var result = {
      isMobile: isMobile,
      deviceType: deviceType,
      deviceName: deviceName,
      deviceIcon: deviceIcon,
      browserType: browserType,
      browserName: browserName,
      browserIcon: browserIcon,
      userAgent: userAgent
    };
    deviceTypeCache = result;
    return result;
  }

  // 显示设备标识（显示 5 秒后自动淡出移除）
  function showDeviceBadge() {
    var deviceInfo = detectDeviceType();

    var badge = document.createElement('div');
    badge.id = 'device-badge';
    badge.innerHTML = '<span class="device-icon">' + deviceInfo.deviceIcon + '</span>'
      + '<span class="device-text">' + deviceInfo.deviceName + '</span>'
      + '<span class="browser-icon" style="margin-left:4px;">' + deviceInfo.browserIcon + '</span>'
      + '<span class="browser-text">' + deviceInfo.browserName + '</span>';

    Object.assign(badge.style, {
      position: 'fixed',
      bottom: '20px',
      left: '20px',
      background: 'var(--color-dark-grey, #2D2A26)',
      color: 'white',
      padding: '8px 16px',
      borderRadius: '20px',
      fontSize: 'var(--font-size-sm, 14px)',
      display: 'flex',
      alignItems: 'center',
      gap: '6px',
      zIndex: '9999',
      boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
      opacity: '0',
      transition: 'opacity 0.5s ease',
      cursor: 'pointer',
      flexWrap: 'wrap',
      maxWidth: '300px'
    });

    badge.addEventListener('click', function() {
      showNotification('设备: ' + deviceInfo.deviceName + ' | 浏览器: ' + deviceInfo.browserName, 'info', 4000);
    });

    document.body.appendChild(badge);

    // 淡入
    requestAnimationFrame(function() {
      badge.style.opacity = '0.8';
    });

    // 5 秒后淡出并移除
    setTimeout(function() {
      badge.style.opacity = '0';
      setTimeout(function() {
        if (badge.parentNode) badge.parentNode.removeChild(badge);
      }, 500);
    }, 5000);
  }

  // ============================
  // 工具函数：显示通知（使用容器管理，避免 DOM 堆积）
  // ============================
  var notificationContainer = null;

  function getNotificationContainer() {
    if (notificationContainer) return notificationContainer;

    notificationContainer = document.createElement('div');
    notificationContainer.id = 'notificationContainer';
    Object.assign(notificationContainer.style, {
      position: 'fixed',
      top: '20px',
      right: '20px',
      zIndex: '10001',
      display: 'flex',
      flexDirection: 'column',
      gap: '8px',
      maxWidth: '400px'
    });
    document.body.appendChild(notificationContainer);
    return notificationContainer;
  }

  function showNotification(message, type, duration) {
    type = type || 'info';
    duration = duration || 3000;

    var container = getNotificationContainer();

    // 限制容器内最多 5 个通知，超出移除最早的
    while (container.children.length >= 5) {
      container.removeChild(container.firstChild);
    }

    var bgColor = type === 'error' ? '#C47A6A' : type === 'success' ? '#8FA87A' : '#A0B0BE';

    var notification = document.createElement('div');
    notification.className = 'notification notification-' + type;
    notification.style.cssText = 'padding:16px 24px;background:' + bgColor
      + ';color:white;border-radius:10px;box-shadow:0 4px 12px rgba(0,0,0,0.15);'
      + 'display:flex;align-items:center;animation:slideIn 0.3s ease-out;max-width:400px;';

    var span = document.createElement('span');
    span.textContent = message;
    notification.appendChild(span);

    var closeBtn = document.createElement('button');
    closeBtn.textContent = '\u00d7';
    closeBtn.style.cssText = 'background:none;border:none;color:inherit;cursor:pointer;margin-left:12px;font-size:18px;';
    closeBtn.onclick = function() { removeNotification(notification); };
    notification.appendChild(closeBtn);

    container.appendChild(notification);

    setTimeout(function() { removeNotification(notification); }, duration);
  }

  function removeNotification(notification) {
    if (!notification || !notification.parentNode) return;
    notification.style.opacity = '0';
    notification.style.transform = 'translateX(100%)';
    notification.style.transition = 'all 0.3s ease';
    setTimeout(function() {
      if (notification.parentNode) notification.parentNode.removeChild(notification);
    }, 300);
  }

  // ============================
  // 公开API
  // ============================
  window.App = {
    showNotification: showNotification,
    setupNavigation: setupNavigation,
    setupCardInteractions: setupCardInteractions,
    setupAnimations: setupAnimations,
    detectDeviceType: detectDeviceType,
    showDeviceBadge: showDeviceBadge
  };

  // ============================
  // 初始化
  // ============================
  function init() {
    setupNavigation();
    setupCardInteractions();
    setupAnimations();
    setupSecurityFeatures();
    showDeviceBadge();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
