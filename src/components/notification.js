/**
 * 统一通知系统 - 合并3套独立通知为1套
 */

let container = null

function getContainer() {
  if (container) return container
  container = document.createElement('div')
  container.className = 'notification-container'
  document.body.appendChild(container)
  return container
}

export function showNotification(message, type = 'info', duration = 3000) {
  const c = getContainer()

  while (c.children.length >= 5) {
    c.removeChild(c.firstChild)
  }

  const notification = document.createElement('div')
  notification.className = `notification notification-${type}`

  const span = document.createElement('span')
  span.textContent = message
  notification.appendChild(span)

  const closeBtn = document.createElement('button')
  closeBtn.textContent = '\u00d7'
  closeBtn.className = 'notification-close'
  closeBtn.onclick = () => removeNotification(notification)
  notification.appendChild(closeBtn)

  c.appendChild(notification)
  setTimeout(() => removeNotification(notification), duration)
}

function removeNotification(notification) {
  if (!notification || !notification.parentNode) return
  notification.style.opacity = '0'
  notification.style.transform = 'translateX(100%)'
  notification.style.transition = 'all 0.3s ease'
  setTimeout(() => {
    if (notification.parentNode) notification.parentNode.removeChild(notification)
  }, 300)
}

// 兼容旧的 showHint 接口
export function showHint(text, duration = 2000) {
  const hint = document.getElementById('shortcutHint')
  const hintText = document.getElementById('hintText')
  if (!hint || !hintText) {
    // 如果没有快捷键提示元素，使用通知系统
    showNotification(text, 'info', duration)
    return
  }
  hintText.textContent = text
  hint.style.opacity = '1'
  clearTimeout(hint._timeout)
  hint._timeout = setTimeout(() => {
    hint.style.opacity = '0'
  }, duration)
}

// 全局暴露
window.App = window.App || {}
window.App.showNotification = showNotification
window.App.showHint = showHint
