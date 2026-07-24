const fs = require('fs');
const path = require('path');

function fixFile(filepath) {
  let content = fs.readFileSync(filepath, 'utf8');
  const original = content;

  // Remove ALL ? after Chinese characters
  // This handles most corruption cases
  content = content.replace(/([\u4e00-\u9fff])\?/g, '$1');

  // Fix specific broken tags
  content = content.replace(/>?<\/div>/g, '></div>');
  content = content.replace(/>?<\/span>/g, '></span>');
  content = content.replace(/>?<\/a>/g, '></a>');
  content = content.replace(/>?<\/h3>/g, '></h3>');
  content = content.replace(/>?<\/h4>/g, '></h4>');
  content = content.replace(/>?<\/p>/g, '></p>');
  content = content.replace(/>?<\/button>/g, '></button>');

  // Fix specific patterns
  content = content.replace(/检\?/g, '检查');
  content = content.replace(/解\?/g, '解锁');
  content = content.replace(/灯\?/g, '灯');
  content = content.replace(/英\?/g, '英雄');
  content = content.replace(/场\?/g, '场景');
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
