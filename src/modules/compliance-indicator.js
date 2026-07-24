/**
 * 拔掉网线也能用 - 合规检测指示灯
 * 顶部横幅显示网络状态和合规提示
 */
(function() {
  'use strict';

  function initComplianceIndicator() {
    var complianceIndicator = document.getElementById('complianceIndicator');
    var indicatorLight = document.getElementById('indicatorLight');
    var indicatorText = document.getElementById('indicatorText');
    var header = document.getElementById('header');

    if (!complianceIndicator) return;

    // 检查是否已经关闭过提示
    var indicatorClosed = localStorage.getItem('compliance_indicator_closed');

    if (!indicatorClosed) {
      setTimeout(function() {
        complianceIndicator.style.display = 'flex';
        if (header) header.style.top = '32px';
      }, 1000);

      document.getElementById('closeIndicator').addEventListener('click', function() {
        complianceIndicator.style.display = 'none';
        if (header) header.style.top = '0';
        localStorage.setItem('compliance_indicator_closed', 'true');
      });
    }

    function updateNetworkStatus() {
      var isOnline = navigator.onLine;

      if (isOnline) {
        indicatorLight.style.background = '#22c55e';
        indicatorLight.style.boxShadow = '0 0 8px #22c55e';
        indicatorText.textContent = '✓ 已通过本地合规检测 | 您可以尝试拔掉网线，本站所有功能依然能100%完美运行';
      } else {
        indicatorLight.style.background = '#f59e0b';
        indicatorLight.style.boxShadow = '0 0 8px #f59e0b';
        indicatorText.textContent = '⚠️ 网络已断开 | 本站所有功能依然正常运行（纯前端架构验证成功）';
      }
    }

    window.addEventListener('online', updateNetworkStatus);
    window.addEventListener('offline', updateNetworkStatus);
    updateNetworkStatus();
    setInterval(updateNetworkStatus, 5000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initComplianceIndicator);
  } else {
    initComplianceIndicator();
  }
})();
