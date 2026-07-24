/**
 * 页脚组件 - 消除3+个文件中的重复HTML
 */

function getBasePath() {
  const path = window.location.pathname
  const depth = path.split('/').filter(Boolean).length
  if (depth <= 1) return ''
  return '../'.repeat(depth - 1)
}

function resolveHref(href) {
  if (href.startsWith('http') || href.startsWith('javascript:')) return href
  return getBasePath() + href
}

export function renderFooter() {
  const base = getBasePath()
  const logoHref = base ? base + 'index.html' : 'index.html'

  return `<footer class="footer">
    <div class="footer-inner">
      <div class="footer-brand">
        <a href="${logoHref}" class="footer-logo">
          <span class="footer-logo-icon">🤷</span>
          <span>差不多得了</span>
        </a>
        <p class="footer-desc">
          职场中庸效率工具平台，帮你在职场中达成"既不锋芒毕露，也不无能蠢货"的黄金平衡状态。
        </p>
        <div class="footer-social">
          <a href="javascript:void(0)" title="GitHub">💻</a>
          <a href="javascript:void(0)" title="微信">💬</a>
          <a href="javascript:void(0)" title="邮箱">📧</a>
        </div>
      </div>

      <div class="footer-section">
        <h4 class="footer-title">核心工具</h4>
        <ul class="footer-links">
          <li><a href="${resolveHref('pages/tools/text-polish.html')}"><span class="link-icon">→</span>文本润色器</a></li>
          <li><a href="${resolveHref('pages/tools/task-breakdown.html')}"><span class="link-icon">→</span>任务拆解器</a></li>
          <li><a href="${resolveHref('pages/tools/meeting-filter.html')}"><span class="link-icon">→</span>会议纪要过滤</a></li>
          <li><a href="${resolveHref('pages/templates/index.html')}"><span class="link-icon">→</span>标准模板</a></li>
          <li><a href="${resolveHref('pages/golden-balance/index.html')}"><span class="link-icon">→</span>黄金中庸秤</a></li>
        </ul>
      </div>

      <div class="footer-section">
        <h4 class="footer-title">摸鱼防御</h4>
        <ul class="footer-links">
          <li><a href="${resolveHref('skins/vscode.html')}"><span class="link-icon">→</span>VS Code 伪装</a></li>
          <li><a href="${resolveHref('skins/dingtalk.html')}"><span class="link-icon">→</span>钉钉伪装</a></li>
          <li><a href="${resolveHref('skins/excel.html')}"><span class="link-icon">→</span>Excel 伪装</a></li>
          <li><a href="${resolveHref('pages/defense/system-crash.html')}"><span class="link-icon">→</span>系统崩溃伪装</a></li>
          <li><a href="${resolveHref('pages/defense/shortcuts-config.html')}"><span class="link-icon">→</span>快捷键设置</a></li>
        </ul>
      </div>

      <div class="footer-section">
        <h4 class="footer-title">更多资源</h4>
        <ul class="footer-links">
          <li><a href="${resolveHref('pages/extensions/index.html')}"><span class="link-icon">→</span>浏览器插件</a></li>
          <li><a href="${resolveHref('pages/navigation/index.html')}"><span class="link-icon">→</span>网址导航</a></li>
          <li><a href="javascript:void(0)"><span class="link-icon">→</span>使用指南</a></li>
          <li><a href="javascript:void(0)"><span class="link-icon">→</span>更新日志</a></li>
          <li><a href="javascript:void(0)"><span class="link-icon">→</span>意见反馈</a></li>
        </ul>
      </div>
    </div>

    <div class="footer-bottom">
      <p class="footer-copyright">
        © 2026 差不多得了 - 职场中庸效率工具平台
        <br>
        本地运行 · 数据安全 · 无服务器上传
      </p>
      <div class="footer-badges">
        <span class="footer-badge">🛡️ 纯前端运行</span>
        <span class="footer-badge">🔒 无数据上传</span>
        <span class="footer-badge">⚡ 即开即用</span>
      </div>
    </div>
  </footer>`
}

export function renderIncinerator() {
  return `<div id="incineratorSection" class="incinerator-section">
    <div style="max-width: 600px; margin: 0 auto;">
      <h3 class="incinerator-title">🔥 阅后即焚 - 本地缓存清理大铡刀</h3>
      <p class="incinerator-desc">
        下班前点一下，彻底粉碎今天的本地摸鱼痕迹，干净得像从来没打开过这个网站
      </p>
      <div id="incineratorMachine" class="incinerator-machine">
        <div id="shredderSlot" class="incinerator-slot">将拖入此处或点击清理</div>
        <div id="shredderBlade" class="incinerator-blade"></div>
        <div id="shredderOutput" class="incinerator-output">
          <div id="shreddedPaper" class="incinerator-shredded"></div>
        </div>
        <button id="incineratorBtn" class="incinerator-btn">🗑️ 就地正法</button>
      </div>
      <div id="cleanupComplete" class="incinerator-complete">✓ 本地缓存已全部清理完毕，您可以安心下班了！</div>
    </div>
  </div>`
}
