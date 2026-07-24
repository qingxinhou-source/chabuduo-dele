/**
 * 导航栏组件 - 消除12+个文件中的重复HTML
 */

const NAV_ITEMS = [
  { href: '/#tools', icon: '🥊', label: '核心工具箱', section: 'tools' },
  { href: '/#defense', icon: '🛡️', label: '防御工事', section: 'defense' },
  { href: '/pages/templates/', icon: '📋', label: '标准模板', section: 'templates' },
  { href: '/pages/golden-balance/', icon: '⚖️', label: '黄金中庸秤', section: 'golden-balance' },
  { href: '/pages/extensions/', icon: '🧩', label: '浏览器插件', section: 'extensions' },
  { href: '/pages/navigation/', icon: '🌐', label: '网址导航', section: 'navigation' },
]

function getBasePath() {
  const path = window.location.pathname
  const depth = path.split('/').filter(Boolean).length
  if (depth <= 1) return ''
  return '../'.repeat(depth - 1)
}

function resolveHref(href) {
  if (href.startsWith('/#') || href.startsWith('http')) return href
  return getBasePath() + href
}

function getActiveSection() {
  const path = window.location.pathname
  if (path.includes('templates')) return 'templates'
  if (path.includes('golden-balance')) return 'golden-balance'
  if (path.includes('extensions')) return 'extensions'
  if (path.includes('navigation')) return 'navigation'
  if (path.includes('defense')) return 'defense'
  if (path.includes('tools')) return 'tools'
  if (path.includes('games')) return 'games'
  if (path.includes('skins')) return 'skins'
  return ''
}

export function renderHeader() {
  const active = getActiveSection()
  const base = getBasePath()

  const navHTML = NAV_ITEMS.map(item => {
    const isActive = item.section === active ? ' active' : ''
    const href = resolveHref(item.href)
    return `<li class="nav-item">
      <a href="${href}" class="nav-link${isActive}" data-section="${item.section}">
        <span>${item.icon}</span>
        <span>${item.label}</span>
      </a>
    </li>`
  }).join('\n          ')

  const logoHref = base ? base + 'index.html' : 'index.html'

  return `<header class="header" id="header">
    <div class="header-inner">
      <a href="${logoHref}" class="logo">
        <span class="logo-icon">🤷</span>
        <span class="logo-text">差不多得了</span>
      </a>
      <nav>
        <ul class="nav" id="mainNav">
          ${navHTML}
        </ul>
      </nav>
    </div>
  </header>`
}

export function initNavigation() {
  const navLinks = document.querySelectorAll('.nav-link')
  const currentPage = window.location.pathname.split('/').pop() || 'index.html'
  const currentPath = window.location.pathname

  navLinks.forEach(link => {
    link.classList.remove('active')
    const href = link.getAttribute('href')

    if ((currentPage === 'index.html' || currentPage === '') && (href === '/#tools' || href === '/#defense' || href === 'index.html')) {
      link.classList.add('active')
    } else if (currentPath.includes('templates') && href.includes('templates')) {
      link.classList.add('active')
    } else if (currentPath.includes('golden-balance') && href.includes('golden-balance')) {
      link.classList.add('active')
    } else if (currentPath.includes('navigation') && href.includes('navigation')) {
      link.classList.add('active')
    } else if (currentPath.includes('extensions') && href.includes('extensions')) {
      link.classList.add('active')
    } else if (currentPath.includes('defense') && href.includes('defense')) {
      link.classList.add('active')
    }
  })

  // 首页锚点平滑滚动
  if (currentPage === 'index.html' || currentPage === '') {
    const sections = document.querySelectorAll('section[id]')

    navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href')
        if (href && href.startsWith('/#')) {
          e.preventDefault()
          const target = document.querySelector(href.substring(1))
          if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' })
            navLinks.forEach(l => l.classList.remove('active'))
            link.classList.add('active')
          }
        }
      })
    })

    let scrollTicking = false
    function onScroll() {
      if (scrollTicking) return
      scrollTicking = true
      requestAnimationFrame(() => {
        const scrollPos = window.scrollY + 100
        sections.forEach(section => {
          const top = section.offsetTop
          const bottom = top + section.offsetHeight
          const id = section.getAttribute('id')
          if (scrollPos >= top && scrollPos < bottom) {
            const correspondingLink = document.querySelector(`.nav-link[href="/#${id}"]`)
            if (correspondingLink) {
              navLinks.forEach(l => l.classList.remove('active'))
              correspondingLink.classList.add('active')
            }
          }
        })
        scrollTicking = false
      })
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
  }
}
