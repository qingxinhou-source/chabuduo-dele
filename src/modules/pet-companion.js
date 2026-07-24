/**
 * 差不多得了 - 屏幕宠物组件
 * 可爱的小狗/小猫，常驻所有页面
 * 点击宠物可以切换动物，双击可以互动
 */

(function() {
  'use strict';

  // 宠物配置
  const PET_CONFIG = {
    animals: [
      {
        id: 'dog',
        name: '小狗',
        emoji: '🐶',
        color: '#8B4513',
        messages: [
          '汪汪！一起加油！',
          '主人辛苦了！',
          '摸摸头~',
          '一起摸鱼吧！',
          '你是最棒的！',
          '要不要一起散步？',
          '我帮你看守屏幕！'
        ]
      },
      {
        id: 'cat',
        name: '小猫',
        emoji: '🐱',
        color: '#FF6B6B',
        messages: [
          '喵~ 休息一下吧',
          '不要加班了啦',
          '摸我一下嘛',
          '一起发呆吧',
          '你今天也很努力了',
          '帮我挠挠下巴~',
          '今天工作顺利吗？'
        ]
      },
      {
        id: 'rabbit',
        name: '小兔',
        emoji: '🐰',
        color: '#FFB6C1',
        messages: [
          '蹦蹦跳跳~',
          '主人好厉害！',
          '一起吃胡萝卜吧',
          '今天也要开心哦',
          '不要太累啦',
          '我陪你一起干活！',
          '长耳朵可以听到好消息！'
        ]
      },
      {
        id: 'panda',
        name: '熊猫',
        emoji: '🐼',
        color: '#2D2D2D',
        messages: [
          '滚滚~ 一起摸鱼',
          '主人，该休息了',
          '抱抱~',
          '我是国宝，你也是',
          '慢慢来，不着急',
          '黑眼圈是因为加班吗？',
          '竹子好好吃~'
        ]
      }
    ],
    speed: 0.5, // 移动速度（像素/帧）- 降低速度更可爱
    messageDuration: 3000, // 消息显示时长（毫秒）
    idleTimeout: 8000, // 空闲多久后开始闲逛（毫秒）- 延长空闲时间
  };

  // 当前宠物状态
  let currentPetIndex = 0;
  let petElement = null;
  let messageElement = null;
  let isDragging = false;
  let idleTimer = null;
  let animationFrame = null;
  let petState = 'idle'; // idle, walking, sleeping, happy
  let position = { x: 100, y: 100 };

  // ============================
  // 初始化宠物
  // ============================
  function initPet() {
    // 检查是否已经在页面上
    if (document.getElementById('petCompanion')) {
      return;
    }

    // 检查是否在伪装页面
    if (window.location.pathname.includes('white-paper.html')) {
      return;
    }

    // 检查是否隐藏
    const isVisible = localStorage.getItem('cbdl_pet_visible');
    if (isVisible === 'false') {
      return;
    }

    // 从 localStorage 读取上次的选择
    const savedPet = localStorage.getItem('cbdl_pet_index');
    if (savedPet !== null) {
      currentPetIndex = parseInt(savedPet);
    }

    // 创建宠物容器
    petElement = document.createElement('div');
    petElement.id = 'petCompanion';
    petElement.style.cssText = `
      position: fixed;
      z-index: 99998;
      cursor: pointer;
      user-select: none;
      transition: transform 0.3s ease;
      filter: drop-shadow(0 4px 8px rgba(0,0,0,0.2));
      pointer-events: auto;
    `;

    // 创建宠物图标
    const petIcon = document.createElement('div');
    petIcon.id = 'petIcon';
    petIcon.style.cssText = `
      font-size: 48px;
      animation: petIdle 2s ease-in-out infinite;
      transition: transform 0.2s ease;
    `;
    petElement.appendChild(petIcon);

    // 创建消息气泡
    messageElement = document.createElement('div');
    messageElement.id = 'petMessage';
    messageElement.style.cssText = `
      position: absolute;
      bottom: 100%;
      left: 50%;
      transform: translateX(-50%);
      background: white;
      border: 2px solid #ddd;
      border-radius: 12px;
      padding: 8px 12px;
      font-size: 12px;
      white-space: nowrap;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
      opacity: 0;
      transition: opacity 0.3s ease;
      pointer-events: none;
      margin-bottom: 8px;
    `;
    // 添加小三角
    messageElement.innerHTML = '<div style="position:absolute;bottom:-8px;left:50%;transform:translateX(-50%);width:0;height:0;border-left:8px solid transparent;border-right:8px solid transparent;border-top:8px solid white;"></div>';
    petElement.appendChild(messageElement);

    // 创建控制面板（悬停时显示）
    const controlPanel = document.createElement('div');
    controlPanel.id = 'petControlPanel';
    controlPanel.style.cssText = `
      position: absolute;
      top: -40px;
      left: 50%;
      transform: translateX(-50%);
      background: rgba(0,0,0,0.8);
      color: white;
      border-radius: 8px;
      padding: 4px 8px;
      font-size: 11px;
      white-space: nowrap;
      opacity: 0;
      transition: opacity 0.3s ease;
      pointer-events: none;
      display: flex;
      gap: 8px;
    `;
    controlPanel.innerHTML = `
      <span onclick="event.stopPropagation();window.petCompanion.prevPet()" style="cursor:pointer;padding:2px 4px;">◀</span>
      <span style="border-left:1px solid #666;"></span>
      <span onclick="event.stopPropagation();window.petCompanion.nextPet()" style="cursor:pointer;padding:2px 4px;">▶</span>
      <span style="border-left:1px solid #666;"></span>
      <span onclick="event.stopPropagation();window.petCompanion.hidePet()" style="cursor:pointer;padding:2px 4px;">✕</span>
    `;
    petElement.appendChild(controlPanel);

    // 添加到页面
    document.body.appendChild(petElement);

    // 恢复上次的位置
    const savedPosition = localStorage.getItem('cbdl_pet_position');
    if (savedPosition) {
      const pos = JSON.parse(savedPosition);
      position = pos;
      petElement.style.left = pos.x + 'px';
      petElement.style.top = pos.y + 'px';
    } else {
      // 默认位置：右下角
      position = {
        x: window.innerWidth - 100,
        y: window.innerHeight - 100
      };
      petElement.style.left = position.x + 'px';
      petElement.style.top = position.y + 'px';
    }

    // 绑定事件
    bindPetEvents();

    // 更新宠物显示
    updatePetDisplay();

    // 开始闲逛
    startIdleTimer();

    // 随机显示消息
    setInterval(() => {
      if (petState === 'idle' && Math.random() < 0.3) {
        showRandomMessage();
      }
    }, 10000);

    // 添加 CSS 动画
    addPetStyles();

    // 暴露 API
    window.petCompanion = {
      showPet: showPet,
      hidePet: hidePet,
      nextPet: nextPet,
      prevPet: prevPet,
      petElement: petElement
    };
  }

  // ============================
  // 更新宠物显示
  // ============================
  function updatePetDisplay() {
    const pet = PET_CONFIG.animals[currentPetIndex];
    const petIcon = document.getElementById('petIcon');
    if (petIcon) {
      petIcon.textContent = pet.emoji;
    }
  }

  // ============================
  // 绑定宠物事件
  // ============================
  function bindPetEvents() {
    let startX, startY, startLeft, startTop;

    // 鼠标按下 - 开始拖动
    petElement.addEventListener('mousedown', function(e) {
      if (e.target.closest('#petControlPanel')) {
        return;
      }

      isDragging = true;
      startX = e.clientX;
      startY = e.clientY;
      startLeft = parseInt(petElement.style.left) || position.x;
      startTop = parseInt(petElement.style.top) || position.y;

      petElement.style.transition = 'none';
      petState = 'dragging';

      e.preventDefault();
    });

    // 鼠标移动 - 拖动中
    document.addEventListener('mousemove', function(e) {
      if (!isDragging) return;

      const dx = e.clientX - startX;
      const dy = e.clientY - startY;

      position.x = Math.max(0, Math.min(window.innerWidth - 60, startLeft + dx));
      position.y = Math.max(0, Math.min(window.innerHeight - 60, startTop + dy));

      petElement.style.left = position.x + 'px';
      petElement.style.top = position.y + 'px';

      // 保存到 localStorage
      localStorage.setItem('cbdl_pet_position', JSON.stringify(position));
    });

    // 鼠标松开 - 结束拖动
    document.addEventListener('mouseup', function(e) {
      if (!isDragging) return;

      isDragging = false;
      petElement.style.transition = 'transform 0.3s ease';
      petState = 'idle';

      // 如果移动距离很小，认为是点击
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (Math.abs(dx) < 5 && Math.abs(dy) < 5) {
        onPetClick();
      }

      startIdleTimer();
    });

    // 鼠标进入 - 显示控制面板
    petElement.addEventListener('mouseenter', function() {
      const controlPanel = document.getElementById('petControlPanel');
      if (controlPanel) {
        controlPanel.style.opacity = '1';
        controlPanel.style.pointerEvents = 'auto';
      }
    });

    // 鼠标离开 - 隐藏控制面板
    petElement.addEventListener('mouseleave', function() {
      const controlPanel = document.getElementById('petControlPanel');
      if (controlPanel) {
        controlPanel.style.opacity = '0';
        controlPanel.style.pointerEvents = 'none';
      }
    });

    // 双击 - 互动
    petElement.addEventListener('dblclick', function(e) {
      e.preventDefault();
      onPetDoubleClick();
    });

    // 右键 - 显示菜单
    petElement.addEventListener('contextmenu', function(e) {
      e.preventDefault();
      showPetMenu(e.clientX, e.clientY);
    });
  }

  // ============================
  // 宠物点击事件
  // ============================
  function onPetClick() {
    // 30% 概率显示消息
    if (Math.random() < 0.3) {
      showRandomMessage();
    }

    // 宠物开心动画
    petState = 'happy';
    const petIcon = document.getElementById('petIcon');
    if (petIcon) {
      petIcon.style.transform = 'scale(1.2) rotate(10deg)';
      setTimeout(() => {
        petIcon.style.transform = 'scale(1) rotate(0deg)';
        petState = 'idle';
      }, 500);
    }
  }

  // ============================
  // 宠物双击事件
  // ============================
  function onPetDoubleClick() {
    petState = 'happy';

    // 显示特殊消息
    showMessage('爱你哟~ ❤️');

    // 爱心动画
    const petIcon = document.getElementById('petIcon');
    if (petIcon) {
      petIcon.style.transform = 'scale(1.5)';
      setTimeout(() => {
        petIcon.style.transform = 'scale(1)';
        petState = 'idle';
      }, 800);
    }

    // 创建爱心特效
    createHeartEffect();
  }

  // ============================
  // 显示随机消息
  // ============================
  function showRandomMessage() {
    const pet = PET_CONFIG.animals[currentPetIndex];
    const message = pet.messages[Math.floor(Math.random() * pet.messages.length)];
    showMessage(message);
  }

  // ============================
  // 显示消息
  // ============================
  function showMessage(text) {
    if (!messageElement) return;

    messageElement.innerHTML = text + '<div style="position:absolute;bottom:-8px;left:50%;transform:translateX(-50%);width:0;height:0;border-left:8px solid transparent;border-right:8px solid transparent;border-top:8px solid white;"></div>';
    messageElement.style.opacity = '1';

    setTimeout(() => {
      messageElement.style.opacity = '0';
    }, PET_CONFIG.messageDuration);
  }

  // ============================
  // 创建爱心特效
  // ============================
  function createHeartEffect() {
    for (let i = 0; i < 6; i++) {
      const heart = document.createElement('div');
      heart.textContent = '❤️';
      heart.style.cssText = `
        position: fixed;
        left: ${position.x + 20}px;
        top: ${position.y + 20}px;
        font-size: 20px;
        pointer-events: none;
        z-index: 99999;
        animation: heartFloat 1s ease-out forwards;
      `;
      document.body.appendChild(heart);

      setTimeout(() => {
        heart.remove();
      }, 1000);
    }
  }

  // ============================
  // 开始闲逛计时器
  // ============================
  function startIdleTimer() {
    clearTimeout(idleTimer);
    clearInterval(animationFrame);

    idleTimer = setTimeout(() => {
      if (petState === 'idle') {
        startWalking();
      }
    }, PET_CONFIG.idleTimeout);
  }

  // ============================
  // 开始闲逛
  // ============================
  function startWalking() {
    if (petState === 'dragging' || petState === 'happy' || petState === 'sleeping') return;

    petState = 'walking';
    const petIcon = document.getElementById('petIcon');
    if (petIcon) {
      petIcon.style.animation = 'petWalk 0.5s ease-in-out infinite alternate';
    }

    // 随机移动
    animationFrame = setInterval(() => {
      if (petState !== 'walking') {
        clearInterval(animationFrame);
        return;
      }

      // 10% 概率停止
      if (Math.random() < 0.1) {
        stopWalking();
        return;
      }

      // 随机方向
      const angle = Math.random() * Math.PI * 2;
      const dx = Math.cos(angle) * PET_CONFIG.speed;
      const dy = Math.sin(angle) * PET_CONFIG.speed;

      position.x = Math.max(0, Math.min(window.innerWidth - 60, position.x + dx));
      position.y = Math.max(0, Math.min(window.innerHeight - 60, position.y + dy));

      petElement.style.left = position.x + 'px';
      petElement.style.top = position.y + 'px';

      // 保存到 localStorage
      localStorage.setItem('cbdl_pet_position', JSON.stringify(position));
    }, 50);
  }

  // ============================
  // 停止闲逛
  // ============================
  function stopWalking() {
    petState = 'idle';
    clearInterval(animationFrame);

    const petIcon = document.getElementById('petIcon');
    if (petIcon) {
      petIcon.style.animation = 'petIdle 2s ease-in-out infinite';
    }

    // 重新开始计时
    startIdleTimer();
  }

  // ============================
  // 切换宠物
  // ============================
  function nextPet() {
    currentPetIndex = (currentPetIndex + 1) % PET_CONFIG.animals.length;
    updatePetDisplay();
    localStorage.setItem('cbdl_pet_index', currentPetIndex);
    showRandomMessage();
  }

  function prevPet() {
    currentPetIndex = (currentPetIndex - 1 + PET_CONFIG.animals.length) % PET_CONFIG.animals.length;
    updatePetDisplay();
    localStorage.setItem('cbdl_pet_index', currentPetIndex);
    showRandomMessage();
  }

  // ============================
  // 显示/隐藏宠物
  // ============================
  function showPet() {
    if (petElement) {
      petElement.style.display = 'block';
      localStorage.setItem('cbdl_pet_visible', 'true');
    }
  }

  function hidePet() {
    if (petElement) {
      petElement.style.display = 'none';
      localStorage.setItem('cbdl_pet_visible', 'false');
    }
  }

  // ============================
  // 显示宠物菜单
  // ============================
  function showPetMenu(x, y) {
    // 移除已存在的菜单
    const existingMenu = document.getElementById('petMenu');
    if (existingMenu) {
      existingMenu.remove();
    }

    // 创建菜单
    const menu = document.createElement('div');
    menu.id = 'petMenu';
    menu.style.cssText = `
      position: fixed;
      left: ${x}px;
      top: ${y}px;
      background: white;
      border: 1px solid #ddd;
      border-radius: 8px;
      padding: 8px 0;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      z-index: 100000;
      min-width: 150px;
    `;

    const menuItems = [
      { text: '🐶 切换小狗', action: prevPet },
      { text: '🐱 切换小猫', action: nextPet },
      { text: '💤 让ta睡觉', action: makePetSleep },
      { text: '🎾 一起玩', action: playWithPet },
      { text: '🗑️ 隐藏宠物', action: hidePet },
    ];

    menuItems.forEach(item => {
      const menuItem = document.createElement('div');
      menuItem.textContent = item.text;
      menuItem.style.cssText = `
        padding: 8px 16px;
        cursor: pointer;
        font-size: 13px;
        transition: background 0.2s;
      `;
      menuItem.onmouseenter = () => menuItem.style.background = '#f5f5f5';
      menuItem.onmouseleave = () => menuItem.style.background = 'transparent';
      menuItem.onclick = () => {
        item.action();
        menu.remove();
      };
      menu.appendChild(menuItem);
    });

    document.body.appendChild(menu);

    // 点击其他地方关闭菜单
    setTimeout(() => {
      document.addEventListener('click', function closeMenu() {
        menu.remove();
        document.removeEventListener('click', closeMenu);
      });
    }, 0);
  }

  // ============================
  // 让宠物睡觉
  // ============================
  function makePetSleep() {
    petState = 'sleeping';
    clearInterval(animationFrame);

    const petIcon = document.getElementById('petIcon');
    if (petIcon) {
      petIcon.style.animation = 'petSleep 1s ease-in-out infinite';
    }

    showMessage('zzz... 好困...');

    // 10秒后醒来
    setTimeout(() => {
      petState = 'idle';
      if (petIcon) {
        petIcon.style.animation = 'petIdle 2s ease-in-out infinite';
      }
      showMessage('醒啦！一起玩！');
      startIdleTimer();
    }, 10000);
  }

  // ============================
  // 和宠物玩
  // ============================
  function playWithPet() {
    petState = 'happy';
    showMessage('好开心！一起玩球！🎾');

    // 快速移动
    const petIcon = document.getElementById('petIcon');
    if (petIcon) {
      petIcon.style.animation = 'petHappy 0.3s ease-in-out infinite alternate';
    }

    setTimeout(() => {
      petState = 'idle';
      if (petIcon) {
        petIcon.style.animation = 'petIdle 2s ease-in-out infinite';
      }
      showMessage('玩累了...');
      startIdleTimer();
    }, 5000);
  }

  // ============================
  // 添加 CSS 动画
  // ============================
  function addPetStyles() {
    if (document.getElementById('petStyles')) return;

    const style = document.createElement('style');
    style.id = 'petStyles';
    style.textContent = `
      @keyframes petIdle {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-5px); }
      }

      @keyframes petWalk {
        0% { transform: translateX(-3px); }
        100% { transform: translateX(3px); }
      }

      @keyframes petSleep {
        0%, 100% { filter: brightness(1); }
        50% { filter: brightness(0.8); }
      }

      @keyframes petHappy {
        0% { transform: scale(1) rotate(-10deg); }
        100% { transform: scale(1.2) rotate(10deg); }
      }

      @keyframes heartFloat {
        0% {
          opacity: 1;
          transform: translateY(0) scale(1);
        }
        100% {
          opacity: 0;
          transform: translateY(-50px) scale(1.5);
        }
      }
    `;
    document.head.appendChild(style);
  }

  // ============================
  // 页面加载完成后初始化
  // ============================
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPet);
  } else {
    initPet();
  }

  // 窗口大小改变时，确保宠物在可视区域内
  window.addEventListener('resize', function() {
    if (!petElement) return;

    position.x = Math.min(position.x, window.innerWidth - 60);
    position.y = Math.min(position.y, window.innerHeight - 60);

    petElement.style.left = position.x + 'px';
    petElement.style.top = position.y + 'px';
  });
})();
