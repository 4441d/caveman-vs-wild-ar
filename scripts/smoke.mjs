// End-to-end smoke test (Arabic mobile build): requires dist/ (`pnpm build`).
import { spawn } from 'node:child_process'
import { mkdirSync } from 'node:fs'
import { chromium } from 'playwright'
const port = 4300 + Math.floor(Math.random() * 500)
const url = `http://127.0.0.1:${port}/`
const out = process.env.SHOTS_DIR ?? 'shots'
mkdirSync(out, { recursive: true })
const server = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--port', String(port), '--strictPort', '--host', '127.0.0.1'], { stdio: 'ignore', detached: false })
let browser
const guard = setTimeout(() => fail('timed out'), 300_000)
function cleanup() { clearTimeout(guard); try { server.kill('SIGTERM') } catch {} }
async function fail(msg) { console.error(`smoke: FAIL — ${msg}`); await browser?.close().catch(() => {}); cleanup(); process.exit(1) }
async function waitForServer() { for (let i = 0; i < 60; i += 1) { try { if ((await fetch(url)).ok) return } catch {} await new Promise(r => setTimeout(r, 250)) } throw new Error('preview server did not start') }
async function openGame(context, errors) {
  const page = await context.newPage()
  page.on('console', m => m.type() === 'error' && errors.push(m.text()))
  page.on('pageerror', e => errors.push(String(e)))
  page.on('response', r => r.status() >= 400 && errors.push(`HTTP ${r.status()} ${r.url()}`))
  await page.goto(url)
  await page.waitForFunction(() => document.querySelector('[data-el="title"]')?.classList.contains('on'), null, { timeout: 30_000 })
  await page.waitForTimeout(900)
  return page
}
const state = page => page.evaluate(() => { const g = window.__game.game; const p = g.player.pos; return { mode: g.mode, x: p.x, z: p.z, lang: document.documentElement.lang, dir: document.documentElement.dir } })
try {
  await waitForServer()
  const args = ['--ignore-gpu-blocklist']
  browser = await chromium.launch({ args }).catch(() => chromium.launch({ args, channel: 'chrome' }))
  const errors = []
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 }, locale: 'ar-EG' })
  const page = await openGame(ctx, errors)
  const meta = await state(page)
  if (meta.lang !== 'ar' || meta.dir !== 'rtl') throw new Error(`expected ar/rtl, got ${meta.lang}/${meta.dir}`)
  await page.screenshot({ path: `${out}/01-title-ar.png` })
  const playSel = (await page.$('[data-act="continue"]:visible')) ? '[data-act="continue"]' : '[data-act="new"]'
  await page.click(playSel)
  await page.waitForFunction(() => document.querySelector('[data-el="hud"]')?.classList.contains('on'), null, { timeout: 15_000 })
  await page.waitForTimeout(600)
  const before = await state(page)
  await page.keyboard.down('KeyW')
  await page.waitForTimeout(3500)
  await page.keyboard.up('KeyW')
  await page.waitForTimeout(400)
  await page.screenshot({ path: `${out}/02-gameplay.png` })
  const after = await state(page)
  const moved = Math.hypot(after.x - before.x, after.z - before.z)
  if (after.mode !== 'playing') throw new Error(`expected playing, got ${after.mode}`)
  if (moved < 1.5) throw new Error(`player barely moved (${moved.toFixed(2)} m)`)
  console.log(`smoke: moved ${moved.toFixed(1)} m, mode=${after.mode}, lang=${after.lang}`)
  await page.keyboard.press('Escape')
  await page.waitForFunction(() => document.querySelector('[data-el="pause"]')?.classList.contains('on'), null, { timeout: 10_000 }).catch(() => {})
  await page.screenshot({ path: `${out}/03-pause.png` })
  await ctx.close()
  const phone = await browser.newContext({ viewport: { width: 844, height: 390 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: 'ar-EG' })
  const p2 = await openGame(phone, errors)
  await p2.screenshot({ path: `${out}/04-phone-title.png` })
  const play2 = (await p2.$('[data-act="continue"]:visible')) ? '[data-act="continue"]' : '[data-act="new"]'
  await p2.tap(play2)
  await p2.waitForFunction(() => document.querySelector('[data-el="hud"]')?.classList.contains('on'), null, { timeout: 15_000 })
  await p2.waitForTimeout(800)
  const touchVisible = await p2.evaluate(() => document.body.classList.contains('has-touch') && !!document.querySelector('.touch .tbtn'))
  if (!touchVisible) throw new Error('touch controls not active on phone')
  await p2.screenshot({ path: `${out}/05-phone-gameplay.png` })
  const pm = await state(p2)
  if (pm.mode !== 'playing') throw new Error(`phone: expected playing, got ${pm.mode}`)
  console.log(`smoke: phone playing, touch controls visible`)
  await phone.close()
  if (errors.length) throw new Error(`console/page errors:\n${errors.slice(0, 8).join('\n')}`)
  console.log('smoke: PASS')
  await browser.close()
  cleanup()
} catch (e) { await fail(e?.message ?? String(e)) }
