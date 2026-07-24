const fs = require('fs');
const path = require('path');

function fixFile(filepath) {
  // Read as bytes to preserve encoding
  const buf = fs.readFileSync(filepath);
  
  // Remove BOM if present
  let start = 0;
  if (buf.length >= 3 && buf[0] === 0xEF && buf[1] === 0xBB && buf[2] === 0xBF) {
    start = 3;
  }
  
  // Decode as UTF-8
  let content = buf.slice(start).toString('utf8');
  const original = content;

  // Fix missing < before closing tags
  content = content.replace(/得了\/span>/g, '得了</span>');
  content = content.replace(/工具\/span>/g, '工具</span>');
  content = content.replace(/工事\/span>/g, '工事</span>');
  content = content.replace(/模板\/span>/g, '模板</span>');
  content = content.replace(/中庸\/span>/g, '中庸秤</span>');
  content = content.replace(/插件\/span>/g, '插件</span>');
  content = content.replace(/导航\/span>/g, '导航</span>');
  content = content.replace(/游戏\/span>/g, '游戏</span>');
  content = content.replace(/运行\/span>/g, '运行</span>');
  content = content.replace(/上传\/span>/g, '上传</span>');
  content = content.replace(/即用\/span>/g, '即用</span>');
  
  // Fix missing < before other closing tags
  content = content.replace(/润色\/a>/g, '润色</a>');
  content = content.replace(/拆解器\/a>/g, '拆解器</a>');
  content = content.replace(/中庸秤\/a>/g, '中庸秤</a>');
  content = content.replace(/设置\/a>/g, '设置</a>');
  content = content.replace(/插件\/a>/g, '插件</a>');
  
  // Fix specific broken HTML
  content = content.replace(/知道\/button>/g, '知道</button>');
  content = content.replace(/使用\/a>/g, '使用</a>');
  content = content.replace(/实现。\/p>/g, '实现。</p>');
  
  // Remove BOM when writing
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
