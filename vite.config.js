import { resolve } from 'path'
import { defineConfig } from 'vite'

export default defineConfig({
  root: '.',
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        'css-entry': resolve(__dirname, 'src/css-entry.js'),
        'white-paper': resolve(__dirname, 'white-paper.html'),
        'pages/defense/index': resolve(__dirname, 'pages/defense/index.html'),
        'pages/defense/fake-work': resolve(__dirname, 'pages/defense/fake-work.html'),
        'pages/defense/salary-timer': resolve(__dirname, 'pages/defense/salary-timer.html'),
        'pages/defense/merit-box': resolve(__dirname, 'pages/defense/merit-box.html'),
        'pages/defense/browser-spy': resolve(__dirname, 'pages/defense/browser-spy.html'),
        'pages/defense/delay-reply': resolve(__dirname, 'pages/defense/delay-reply.html'),
        'pages/defense/system-crash': resolve(__dirname, 'pages/defense/system-crash.html'),
        'pages/defense/shortcuts-config': resolve(__dirname, 'pages/defense/shortcuts-config.html'),
        'pages/tools/keyboard-mouse-test': resolve(__dirname, 'pages/tools/keyboard-mouse-test.html'),
        'pages/tools/text-polish': resolve(__dirname, 'pages/tools/text-polish.html'),
        'pages/tools/task-breakdown': resolve(__dirname, 'pages/tools/task-breakdown.html'),
        'pages/tools/meeting-filter': resolve(__dirname, 'pages/tools/meeting-filter.html'),
        'pages/tools/salary-countdown': resolve(__dirname, 'pages/tools/salary-countdown.html'),
        'pages/templates/index': resolve(__dirname, 'pages/templates/index.html'),
        'pages/golden-balance/index': resolve(__dirname, 'pages/golden-balance/index.html'),
        'pages/extensions/index': resolve(__dirname, 'pages/extensions/index.html'),
        'pages/navigation/index': resolve(__dirname, 'pages/navigation/index.html'),
        'pages/games/workplace-battle': resolve(__dirname, 'pages/games/workplace-battle.html'),
        // 'skins/vscode': resolve(__dirname, 'skins/vscode.html'),
        'skins/dingtalk': resolve(__dirname, 'skins/dingtalk.html'),
        'skins/excel': resolve(__dirname, 'skins/excel.html'),
        'skins/youdao': resolve(__dirname, 'skins/youdao.html'),
        'skins/shuying': resolve(__dirname, 'skins/shuying.html')
      }
    },
    outDir: 'dist',
    emptyOutDir: true
  },
  server: {
    port: 3000,
    open: true
  }
})
