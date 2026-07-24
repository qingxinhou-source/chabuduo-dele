/**
 * 阅后即焚 - 本地缓存清理逻辑
 * 包含铡刀动画和 localStorage/sessionStorage/indexedDB 清理
 */
(function() {
  'use strict';

  function initIncinerator() {
    const incineratorBtn = document.getElementById('incineratorBtn');
    const shredderBlade = document.getElementById('shredderBlade');
    const shreddedPaper = document.getElementById('shreddedPaper');
    const cleanupComplete = document.getElementById('cleanupComplete');

    if (!incineratorBtn) return;

    let isShredding = false;

    incineratorBtn.addEventListener('click', function() {
      if (isShredding) return;
      if (!window.confirm('⚠️ 确定要彻底清除所有本地数据吗？\n此操作不可恢复（含宠物设置、受难日记、功德记录等）！')) return;

      isShredding = true;
      incineratorBtn.disabled = true;
      incineratorBtn.textContent = '⏳ 清理中...';
      incineratorBtn.style.opacity = '0.7';

      // 步骤1：铡刀旋转动画
      shredderBlade.style.transform = 'translateX(-50%) rotate(360deg)';
      shredderBlade.style.transition = 'transform 0.5s ease';

      // 步骤2：显示碎纸
      setTimeout(function() {
        shreddedPaper.style.height = '60px';

        var shredCount = 0;
        var shredInterval = setInterval(function() {
          shredCount++;
          shreddedPaper.style.background = 'repeating-linear-gradient(0deg, #'
            + Math.floor(Math.random() * 256).toString(16).padStart(2, '0')
            + Math.floor(Math.random() * 256).toString(16).padStart(2, '0')
            + Math.floor(Math.random() * 256).toString(16).padStart(2, '0')
            + ' 0px, #'
            + Math.floor(Math.random() * 256).toString(16).padStart(2, '0')
            + Math.floor(Math.random() * 256).toString(16).padStart(2, '0')
            + Math.floor(Math.random() * 256).toString(16).padStart(2, '0')
            + ' 2px, #1a1a1a 2px, #1a1a1a 4px)';

          if (shredCount > 20) {
            clearInterval(shredInterval);
          }
        }, 100);
      }, 500);

      // 步骤3：清理 localStorage
      setTimeout(function() {
        localStorage.clear();
        sessionStorage.clear();

        // 尝试清理 indexedDB
        if ('indexedDB' in window) {
          indexedDB.databases().then(function(databases) {
            databases.forEach(function(db) {
              indexedDB.deleteDatabase(db.name);
            });
          }).catch(function() {});
        }

        // 显示完成提示
        setTimeout(function() {
          cleanupComplete.style.display = 'block';
          incineratorBtn.textContent = '✓ 已清理';
          incineratorBtn.style.background = 'linear-gradient(180deg, #22c55e 0%, #16a34a 100%)';

          // 3秒后重置
          setTimeout(function() {
            shredderBlade.style.transform = 'translateX(-50%) rotate(0deg)';
            shreddedPaper.style.height = '0';
            cleanupComplete.style.display = 'none';
            incineratorBtn.textContent = '🗑️ 就地正法';
            incineratorBtn.style.background = 'linear-gradient(180deg, #dc2626 0%, #991b1b 100%)';
            incineratorBtn.disabled = false;
            incineratorBtn.style.opacity = '1';
            isShredding = false;
          }, 3000);
        }, 1000);
      }, 1500);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initIncinerator);
  } else {
    initIncinerator();
  }
})();
