import { resolve } from 'path'
import { defineConfig } from 'vite'

export default defineConfig({
  root: '.',
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        'white-paper': resolve(__dirname, 'white-paper.html'),
        'pages/defense/index': resolve(__dirname, 'src/pages/defense/index.html'),
        'pages/defense/fake-work': resolve(__dirname, 'src/pages/defense/fake-work.html'),
        'pages/defense/salary-timer': resolve(__dirname, 'src/pages/defense/salary-timer.html'),
        'pages/defense/merit-box': resolve(__dirname, 'src/pages/defense/merit-box.html'),
        'pages/defense/browser-spy': resolve(__dirname, 'src/pages/defense/browser-spy.html'),
        'pages/defense/delay-reply': resolve(__dirname, 'src/pages/defense/delay-reply.html'),
        'pages/defense/system-crash': resolve(__dirname, 'src/pages/defense/system-crash.html'),
        'pages/defense/shortcuts-config': resolve(__dirname, 'src/pages/defense/shortcuts-config.html'),
        'pages/tools/keyboard-mouse-test': resolve(__dirname, 'src/pages/tools/keyboard-mouse-test.html'),
        'pages/tools/text-polish': resolve(__dirname, 'src/pages/tools/text-polish.html'),
        'pages/tools/task-breakdown': resolve(__dirname, 'src/pages/tools/task-breakdown.html'),
        'pages/tools/meeting-filter': resolve(__dirname, 'src/pages/tools/meeting-filter.html'),
        'pages/tools/salary-countdown': resolve(__dirname, 'src/pages/tools/salary-countdown.html'),
        'pages/templates/index': resolve(__dirname, 'src/pages/templates/index.html'),
        'pages/golden-balance/index': resolve(__dirname, 'src/pages/golden-balance/index.html'),
        'pages/extensions/index': resolve(__dirname, 'src/pages/extensions/index.html'),
        'pages/navigation/index': resolve(__dirname, 'src/pages/navigation/index.html'),
        'pages/games/workplace-battle': resolve(__dirname, 'src/pages/games/workplace-battle.html'),
        // 'skins/vscode': resolve(__dirname, 'src/skins/vscode.html'),
        'skins/dingtalk': resolve(__dirname, 'src/skins/dingtalk.html'),
        'skins/excel': resolve(__dirname, 'src/skins/excel.html'),
        'skins/youdao': resolve(__dirname, 'src/skins/youdao.html'),
        'skins/shuying': resolve(__dirname, 'src/skins/shuying.html')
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
