// GitHub Pages не умеет отдавать index.html для вложенных маршрутов SPA.
// Копируем собранный index.html в 404.html: GitHub Pages отдаст его,
// приложение стартует с сохранённым путём и роутер отрисует нужную страницу.
import { copyFile, access } from 'node:fs/promises'
import { join } from 'node:path'

const distDir = join(process.cwd(), 'dist')
const indexFile = join(distDir, 'index.html')
const notFoundFile = join(distDir, '404.html')

try {
  await access(indexFile)
} catch {
  console.error('Файл dist/index.html не найден. Сначала выполните сборку.')
  process.exit(1)
}

await copyFile(indexFile, notFoundFile)
console.log('SPA fallback создан: dist/404.html')
