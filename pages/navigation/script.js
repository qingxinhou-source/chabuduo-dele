/**
 * 网址导航页面脚本
 * 实现分类筛选和搜索功能
 */

document.addEventListener('DOMContentLoaded', () => {
  initCategoryTabs();
  initSearch();
});

/**
 * 初始化分类标签切换
 */
function initCategoryTabs() {
  const tabs = document.querySelectorAll('.nav-tab');
  const sections = document.querySelectorAll('.category-section');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // 更新标签状态
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      // 筛选显示
      const category = tab.dataset.category;
      filterByCategory(category, sections);
    });
  });
}

/**
 * 按分类筛选
 */
function filterByCategory(category, sections) {
  const searchInput = document.getElementById('searchInput');
  const searchTerm = searchInput ? searchInput.value.trim().toLowerCase() : '';

  sections.forEach(section => {
    const sectionCategory = section.dataset.category;

    // 检查分类匹配
    const categoryMatch = category === 'all' || sectionCategory === category;

    // 检查搜索匹配（如果有搜索词）
    let searchMatch = true;
    if (searchTerm) {
      const cards = section.querySelectorAll('.site-card');
      let hasVisibleCard = false;

      cards.forEach(card => {
        const text = card.textContent.toLowerCase();
        const match = text.includes(searchTerm);
        card.style.display = match ? '' : 'none';
        if (match) hasVisibleCard = true;
      });

      searchMatch = hasVisibleCard;
    } else {
      // 重置所有卡片显示
      section.querySelectorAll('.site-card').forEach(card => {
        card.style.display = '';
      });
    }

    // 显示/隐藏整个分类
    section.style.display = (categoryMatch && searchMatch) ? '' : 'none';
  });

  // 检查空状态
  checkEmptyState();
}

/**
 * 初始化搜索功能
 */
function initSearch() {
  const searchInput = document.getElementById('searchInput');
  if (!searchInput) return;

  let debounceTimer;

  searchInput.addEventListener('input', () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      const activeTab = document.querySelector('.nav-tab.active');
      const category = activeTab ? activeTab.dataset.category : 'all';
      const sections = document.querySelectorAll('.category-section');

      // 清除之前的高亮
      clearMarks();

      // 如果有搜索词，添加高亮
      const searchTerm = searchInput.value.trim().toLowerCase();
      if (searchTerm) {
        highlightSearchTerm(searchTerm);
      }

      // 重新筛选
      filterByCategory(category, sections);
    }, 300);
  });
}

/**
 * 高亮搜索词
 */
function highlightSearchTerm(term) {
  const cards = document.querySelectorAll('.site-card');

  cards.forEach(card => {
    const name = card.querySelector('.site-name');
    const desc = card.querySelector('.site-desc');

    if (name && name.textContent.toLowerCase().includes(term)) {
      name.innerHTML = highlightText(name.textContent, term);
    }

    if (desc && desc.textContent.toLowerCase().includes(term)) {
      desc.innerHTML = highlightText(desc.textContent, term);
    }
  });
}

/**
 * 高亮文本
 */
function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function highlightText(text, term) {
  const safeTerm = escapeRegExp(term);
  const regex = new RegExp('(' + safeTerm + ')', 'gi');
  return text.replace(regex, '<span class="marked">$1</span>');
}

/**
 * 清除高亮
 */
function clearMarks() {
  document.querySelectorAll('.marked').forEach(mark => {
    const parent = mark.parentNode;
    parent.replaceChild(document.createTextNode(mark.textContent), mark);
    parent.normalize();
  });
}

/**
 * 检查空状态
 */
function checkEmptyState() {
  const siteList = document.getElementById('siteList');
  const emptyState = document.getElementById('emptyState');
  if (!siteList || !emptyState) return;

  let hasVisible = false;

  siteList.querySelectorAll('.category-section').forEach(section => {
    if (section.style.display !== 'none') {
      const cards = section.querySelectorAll('.site-card');
      let hasCard = false;
      cards.forEach(card => {
        if (card.style.display !== 'none') hasCard = true;
      });
      if (hasCard) hasVisible = true;
    }
  });

  // 检查是否有搜索词
  const searchInput = document.getElementById('searchInput');
  const hasSearch = searchInput && searchInput.value.trim();

  emptyState.style.display = (hasSearch && !hasVisible) ? '' : 'none';
  siteList.style.display = (hasSearch && !hasVisible) ? 'none' : '';
}
