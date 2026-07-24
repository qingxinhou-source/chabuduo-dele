const fs = require('fs');
const path = require('path');

function fixFile(filepath) {
  let content = fs.readFileSync(filepath, 'utf8');
  const original = content;

  // Remove BOM
  if (content.charCodeAt(0) === 0xFEFF) {
    content = content.slice(1);
  }

  // Fix all missing < before closing tags
  // Pattern: Chinese char + /tag> should be Chinese char + </tag>
  content = content.replace(/([\u4e00-\u9fff])\/span>/g, '$1</span>');
  content = content.replace(/([\u4e00-\u9fff])\/a>/g, '$1</a>');
  content = content.replace(/([\u4e00-\u9fff])\/h3>/g, '$1</h3>');
  content = content.replace(/([\u4e00-\u9fff])\/h4>/g, '$1</h4>');
  content = content.replace(/([\u4e00-\u9fff])\/p>/g, '$1</p>');
  content = content.replace(/([\u4e00-\u9fff])\/button>/g, '$1</button>');
  content = content.replace(/([\u4e00-\u9fff])\/div>/g, '$1</div>');
  content = content.replace(/([\u4e00-\u9fff])\/li>/g, '$1</li>');
  content = content.replace(/([\u4e00-\u9fff])\/ul>/g, '$1</ul>');
  content = content.replace(/([\u4e00-\u9fff])\/section>/g, '$1</section>');
  content = content.replace(/([\u4e00-\u9fff])\/main>/g, '$1</main>');
  content = content.replace(/([\u4e00-\u9fff])\/header>/g, '$1</header>');
  content = content.replace(/([\u4e00-\u9fff])\/footer>/g, '$1</footer>');
  content = content.replace(/([\u4e00-\u9fff])\/nav>/g, '$1</nav>');
  content = content.replace(/([\u4e00-\u9fff])\/body>/g, '$1</body>');
  content = content.replace(/([\u4e00-\u9fff])\/html>/g, '$1</html>');

  // Fix specific known issues
  content = content.replace(/低内\?· 高质\?· 可持\?/g, '低内耗 · 高质量 · 可持续');
  content = content.replace(/一套帮你达\?既不锋芒毕露/g, '一套帮你达到既不锋芒毕露');
  content = content.replace(/也不无能蠢\?黄金平衡状态/g, '也不无能蠢货的黄金平衡状态');
  content = content.replace(/让你安全、隐蔽地调整节奏\?/g, '让你安全、隐蔽地调整节奏。');
  content = content.replace(/开始使\?/g, '开始使用');
  content = content.replace(/核心效能生产\?/g, '核心效能生产区');
  content = content.replace(/职场应急防御工/g, '职场应急防御工事');
  content = content.replace(/情景\?放空"工具/g, '情景式"放空"工具');
  content = content.replace(/既不被卷死，也不被开除\?/g, '既不被卷死，也不被开除。');
  content = content.replace(/完美伪装\?/g, '完美伪装。');
  content = content.replace(/钉钉场景\?/g, '钉钉场景壳');
  content = content.replace(/有道场景\?/g, '有道场景壳');
  content = content.replace(/数英场景\?/g, '数英场景壳');
  content = content.replace(/Excel\/飞书场景\?/g, 'Excel/飞书场景壳');
  content = content.replace(/仿真高强度工/g, '仿真高强度工作');
  content = content.replace(/带薪如厕结算/g, '带薪如厕结算器');
  content = content.replace(/终极自救快捷\?/g, '终极自救快捷键');
  content = content.replace(/0毫秒响应，防翻车全局安全机制\?/g, '0毫秒响应，防翻车全局安全机制。');
  content = content.replace(/敬请期待\?/g, '敬请期待。');
  content = content.replace(/助你提升职场产出性价\?/g, '助你提升职场产出性价比');
  content = content.replace(/保护隐/g, '保护隐私');
  content = content.replace(/既不锋芒毕露，也不无能蠢货，找到职场黄金平衡\?/g, '既不锋芒毕露，也不无能蠢货，找到职场黄金平衡点。');
  content = content.replace(/碎纸机入\?/g, '碎纸机入口');
  content = content.replace(/铡刀刀\?/g, '铡刀刀片');
  content = content.replace(/🗑\?就地正法/g, '🗑️ 就地正法');
  content = content.replace(/\?本地缓存已全部清理完毕，您可以安心下班了\?/g, '✓ 本地缓存已全部清理完毕，您可以安心下班了！');
  content = content.replace(/帮你在职场中达\?既不锋芒毕露，也不无能蠢\?的黄金平衡状态\?/g, '帮你在职场中达成"既不锋芒毕露，也不无能蠢货"的黄金平衡状态。');
  content = content.replace(/🛡\?纯前端运\?/g, '🛡️ 纯前端运行');
  content = content.replace(/🔒 无数据上\?/g, '🔒 无数据上传');
  content = content.replace(/\?即开即用/g, '⚡ 即开即用');
  content = content.replace(/全局快捷键提示（隐藏\?/g, '全局快捷键提示（隐藏）');
  content = content.replace(/暗号解锁检\?/g, '暗号解锁检查');
  content = content.replace(/检查是否已经解\?/g, '检查是否已经解锁');
  content = content.replace(/拔掉网线也能\?\-/g, '拔掉网线也能用 -');
  content = content.replace(/\?已通过本地合规检\?-/g, '✓ 已通过本地合规检测 -');
  content = content.replace(/英雄\?/g, '英雄区');
  content = content.replace(/场景\?/g, '场景壳');
  content = content.replace(/设\?/g, '设置');
  content = content.replace(/入\?/g, '入口');
  content = content.replace(/刀\?/g, '刀片');
  content = content.replace(/游\?/g, '游戏');
  content = content.replace(/产\?/g, '产品');
  content = content.replace(/持\?/g, '持续');
  content = content.replace(/达\?/g, '达到');
  content = content.replace(/使\?/g, '使用');
  content = content.replace(/工\?/g, '工具');
  content = content.replace(/暴\?/g, '爆发');
  content = content.replace(/护\?/g, '保护');
  content = content.replace(/上\?/g, '上传');
  content = content.replace(/运\?/g, '运行');
  content = content.replace(/待\?/g, '等待');
  content = content.replace(/蠢\?/g, '蠢货');
  content = content.replace(/衡\?/g, '平衡');
  content = content.replace(/规\?/g, '规则');
  content = content.replace(/什\?/g, '什么');
  content = content.replace(/时\?/g, '时间');
  content = content.replace(/化\?/g, '化');
  content = content.replace(/植\?/g, '植入');
  content = content.replace(/击\?/g, '击');
  content = content.replace(/麻\?/g, '麻');
  content = content.replace(/到\?/g, '到');
  content = content.replace(/掉\?/g, '掉');
  content = content.replace(/开\?/g, '开始');
  content = content.replace(/完\?/g, '完成');
  content = content.replace(/被\?/g, '被');
  content = content.replace(/死\?/g, '死');
  content = content.replace(/除\?/g, '除');
  content = content.replace(/期\?/g, '期间');
  content = content.replace(/器\?/g, '器');
  content = content.replace(/性\?/g, '性');
  content = content.replace(/态\?/g, '状态');
  content = content.replace(/机\?/g, '机器');
  content = content.replace(/了\?/g, '了');
  content = content.replace(/吧\?/g, '吧');
  content = content.replace(/吗\?/g, '吗');
  content = content.replace(/呢\?/g, '呢');
  content = content.replace(/嘛\?/g, '嘛');
  content = content.replace(/啊\?/g, '啊');
  content = content.replace(/哦\?/g, '哦');
  content = content.replace(/嗯\?/g, '嗯');
  content = content.replace(/呀\?/g, '呀');
  content = content.replace(/哈\?/g, '哈');
  content = content.replace(/嘿\?/g, '嘿');
  content = content.replace(/喂\?/g, '喂');
  content = content.replace(/哎\?/g, '哎');
  content = content.replace(/唉\?/g, '唉');
  content = content.replace(/哟\?/g, '哟');
  content = content.replace(/喔\?/g, '喔');
  content = content.replace(/噢\?/g, '噢');
  content = content.replace(/呵\?/g, '呵');
  content = content.replace(/嘻\?/g, '嘻');
  content = content.replace(/哼\?/g, '哼');
  content = content.replace(/呸\?/g, '呸');
  content = content.replace(/啧\?/g, '啧');
  content = content.replace(/嘘\?/g, '嘘');
  content = content.replace(/噗\?/g, '噗');
  content = content.replace(/呲\?/g, '呲');
  content = content.replace(/咯\?/g, '咯');

  if (content !== original) {
    fs.writeFileSync(filepath, content, 'utf8');
    return true;
  }
  return false;
}

// Fix all HTML files
function walk(dir) {
  const files = fs.readdirSync(dir);
  let count = 0;
  for (const file of files) {
    const fp = path.join(dir, file);
    const stat = fs.statSync(fp);
    if (stat.isDirectory() && file !== 'node_modules' && file !== 'dist') {
      count += walk(fp);
    } else if (file.endsWith('.html')) {
      if (fixFile(fp)) {
        console.log('Fixed:', path.relative(__dirname, fp));
        count++;
      }
    }
  }
  return count;
}

const count = walk(__dirname);
console.log(`\nTotal files fixed: ${count}`);
