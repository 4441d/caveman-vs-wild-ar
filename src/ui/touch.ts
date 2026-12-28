import type { Input, Action } from '../engine/input'

/**
 * Mobile controls: floating left stick, right-half drag look,
 * and thumb buttons feeding the same unified Input actions as keyboard/gamepad.
 * Only visible/active when the device is touch-capable (body.has-touch).
 */
export class TouchControls {
  private layer: HTMLElement
  private stick: HTMLElement
  private knob: HTMLElement
  private stickId: number | null = null
  private lookId: number | null = null
  private lastLook = { x: 0, y: 0 }
  private stickOrigin = { x: 0, y: 0 }
  private disposers: Array<() => void> = []

  constructor(
    root: HTMLElement,
    private readonly input: Input,
    private readonly active: () => boolean,
  ) {
    this.layer = document.createElement('div')
    this.layer.className = 'touch'
    this.layer.setAttribute('aria-hidden', 'true')
    this.layer.innerHTML = `
      <div class="rotate-hint" aria-hidden="true"><span class="phone">📱</span><span>دوّر موبايلك بالعرض</span><small>«رجل الكهف ضد البرية» بتتلعب أحسن في الوضع الأفقي — لفّ التليفون وهي تكمل على طول</small></div>
      <div class="t-top">
        <button type="button" class="tbtn small" data-touch="satchel">🎒 حقيبة</button>
        <button type="button" class="tbtn small" data-touch="map">🗺️ خريطة</button>
        <button type="button" class="tbtn small" data-touch="journal">📖 سجل</button>
        <button type="button" class="tbtn small" data-touch="help">❓ مساعدة</button>
        <button type="button" class="tbtn small" data-touch="pause">⏸️ إيقاف</button>
      </div>
      <div class="t-stick" data-el="stick"><div class="t-knob" data-el="knob"></div></div>
      <div class="t-actions">
        <button type="button" class="tbtn big attack" data-touch="light">⚔️<span>هجوم</span></button>
        <button type="button" class="tbtn big heavy" data-touch="heavy">💥<span>ثقيل</span></button>
        <button type="button" class="tbtn dodge" data-touch="dodge">🌀<span>تفادي</span></button>
        <button type="button" class="tbtn" data-touch="sprint">🏃<span>جري</span></button>
        <button type="button" class="tbtn" data-touch="lock">🎯<span>قفل</span></button>
        <button type="button" class="tbtn" data-touch="heal">❤️<span>علاج</span></button>
        <button type="button" class="tbtn" data-touch="gadget">💣<span>أداة</span></button>
        <button type="button" class="tbtn" data-touch="gadgetCycle">🔄<span>تبديل</span></button>
        <button type="button" class="tbtn interact" data-touch="interact">✋<span>تفاعل</span></button>
      </div>`
    root.appendChild(this.layer)
    this.stick = this.layer.querySelector('[data-el="stick"]')!
    this.knob = this.layer.querySelector('[data-el="knob"]')!

    const coarse = matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window
    if (coarse) document.body.classList.add('has-touch')
    const markTouch = () => {
      document.body.classList.add('has-touch')
      this.input.setTouchMove(0, 0)
    }
    let landscapeTried = false
    const goLandscape = () => {
      if (landscapeTried) return
      landscapeTried = true
      try {
        const el = document.documentElement as HTMLElement & { requestFullscreen?: () => Promise<void> }
        void el.requestFullscreen?.()?.then(async () => {
          const so = screen.orientation as ScreenOrientation & { lock?: (o: string) => Promise<void> }
          await so.lock?.('landscape').catch(() => {})
        }).catch(() => {})
      } catch { /* orientation lock needs fullscreen + gesture; CSS hint covers the rest */ }
    }
    const on = (t: Window | HTMLElement, ty: string, fn: EventListener, o?: AddEventListenerOptions) => {
      t.addEventListener(ty, fn, o)
      this.disposers.push(() => t.removeEventListener(ty, fn, o))
    }
    on(window, 'touchstart', markTouch, { passive: true })

    // Buttons: press/hold via pointer events (works for mouse too, but CSS hides on non-touch)
    for (const btn of this.layer.querySelectorAll<HTMLElement>('[data-touch]')) {
      const action = btn.dataset.touch as Action
      const down = (e: PointerEvent) => {
        if (!this.active()) return
        goLandscape()
        e.preventDefault()
        btn.classList.add('on')
        this.input.setTouchButton(action, true)
      }
      const up = (e: PointerEvent) => {
        e.preventDefault()
        btn.classList.remove('on')
        this.input.setTouchButton(action, false)
      }
      on(btn, 'pointerdown', down as EventListener)
      on(btn, 'pointerup', up as EventListener)
      on(btn, 'pointercancel', up as EventListener)
      on(btn, 'pointerleave', up as EventListener)
      on(btn, 'contextmenu', (e: Event) => e.preventDefault())
    }

    // Hotbar slots + prompt are tappable
    on(root, 'pointerdown', (e: Event) => {
      const t = e.target as HTMLElement
      const slot = t.closest<HTMLElement>('[data-slot]')
      if (slot && this.active()) {
        const map: Record<string, Action> = { weapon: 'slot1', flintHatchet: 'slot2', flintPick: 'slot3', hands: 'slot4' }
        const a = map[slot.dataset.slot ?? '']
        if (a) { this.input.press(a); return }
      }
      if (t.closest('.prompt') && this.active()) this.input.press('interact')
      if (t.closest('.gadget') && this.active()) this.input.press('gadget')
      if (t.closest('.chip.slot') && this.active()) this.input.press('heal')
    })

    // Floating stick + look drag on the layer (not on buttons)
    const R = 52
    const sync = () => this.layer.classList.toggle('on', this.active())
    sync()
    const syncTimer = window.setInterval(sync, 200)
    this.disposers.push(() => window.clearInterval(syncTimer))
    on(this.layer, 'pointerdown', (e: Event) => {
      const pe = e as PointerEvent
      if (!this.active()) return
      if ((e.target as HTMLElement).closest('.tbtn')) return
      const slot = (e.target as HTMLElement).closest<HTMLElement>('[data-slot]')
      if (slot) {
        const map: Record<string, Action> = { weapon: 'slot1', flintHatchet: 'slot2', flintPick: 'slot3', hands: 'slot4' }
        const a = map[slot.dataset.slot ?? '']
        if (a) { this.input.press(a); return }
      }
      if ((e.target as HTMLElement).closest('.prompt')) { this.input.press('interact'); return }
      if ((e.target as HTMLElement).closest('.gadget')) { this.input.press('gadget'); return }
      if ((e.target as HTMLElement).closest('.chip.slot')) { this.input.press('heal'); return }
      const x = pe.clientX, y = pe.clientY
      if (x < innerWidth * 0.45 && this.stickId === null) {
        this.stickId = pe.pointerId
        this.stickOrigin = { x, y }
        this.stick.style.left = `${x}px`
        this.stick.style.top = `${y}px`
        this.stick.classList.add('on')
        this.knob.style.transform = 'translate(-50%,-50%)'
        try { this.layer.setPointerCapture(pe.pointerId) } catch { /* noop */ }
      } else if (this.lookId === null) {
        this.lookId = pe.pointerId
        this.lastLook = { x, y }
        try { this.layer.setPointerCapture(pe.pointerId) } catch { /* noop */ }
      }
    })
    on(this.layer, 'pointermove', (e: Event) => {
      const pe = e as PointerEvent
      if (pe.pointerId === this.stickId) {
        let dx = pe.clientX - this.stickOrigin.x
        let dy = pe.clientY - this.stickOrigin.y
        const len = Math.hypot(dx, dy)
        if (len > R) { dx = (dx / len) * R; dy = (dy / len) * R }
        this.knob.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`
        // screen: right = strafe+, up = forward+ ; input move.y forward+
        this.input.setTouchMove(dx / R, -dy / R)
        // push stick past deadzone = sprint toggle feel via held sprint when magnitude high
        this.input.setTouchButton('sprint', len > R * 0.92)
      } else if (pe.pointerId === this.lookId) {
        this.input.addTouchLook(pe.clientX - this.lastLook.x, pe.clientY - this.lastLook.y)
        this.lastLook = { x: pe.clientX, y: pe.clientY }
      }
    })
    const release = (e: Event) => {
      const pe = e as PointerEvent
      if (pe.pointerId === this.stickId) {
        this.stickId = null
        this.stick.classList.remove('on')
        this.knob.style.transform = 'translate(-50%,-50%)'
        this.input.setTouchMove(0, 0)
        this.input.setTouchButton('sprint', false)
      }
      if (pe.pointerId === this.lookId) this.lookId = null
    }
    on(this.layer, 'pointerup', release)
    on(this.layer, 'pointercancel', release)
    on(window, 'blur', () => { this.input.clearTouch(); this.stickId = null; this.lookId = null; this.stick.classList.remove('on') })
  }

  dispose(): void {
    for (const d of this.disposers) d()
    this.layer.remove()
  }
}
