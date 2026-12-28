# معمارية «رجل الكهف ضد البرية»

- المحرك: Three.js + TypeScript + Vite، الحزم عبر pnpm.
- نقطة الدخول: `src/main.ts` ينشئ `Input` و`Ui` و`TouchControls` ثم `Game`؛ حلقة اللعبة بخطوات ثابتة مع حاكم جودة تكيفي.
- الإدخال موحّد (`src/engine/input.ts`): لوحة مفاتيح/فأرة/لمس عبر نفس أسماء الأفعال (`light`, `heavy`, `dodge`, `sprint`, `interact`, `lock`, `heal`, `satchel`, `map`, `journal`, `gadget`, `gadgetCycle`).
- اللمس (`src/ui/touch.ts`): عصا عائمة يسارًا، سحب كاميرا يمينًا، أزرار عربية؛ تُفعَّل فقط أثناء اللعب على الأجهزة اللمسية (`body.has-touch`).
- البيانات والقواعد: `src/game/data.ts` (أسماء عربية للموارد والوحوش والهجمات) و`src/game/rules.ts` (صناعة/معسكر/برج) و`src/game/game.ts` (العالم والقتال والتفاعل) و`src/game/player.ts`.
- الواجهة: `src/ui/ui.ts` قوالب عربية RTL، و`src/styles/main.css` + `skin.css` (خط Cairo، safe-area، تخطيط هاتف طولي/عرضي).
- الأصول: نماذج وصوت في `public/`، تُحمّل على مراحل عبر `src/engine/manifest.json` (`boot`/`coast`/`highlands`/`caldera`) وفحص الحجم في `scripts/check-size.mjs`.
- الاختبارات: `pnpm typecheck` و`pnpm test` و`pnpm build` و`pnpm smoke` (اختبار دخان سطح مكتب + هاتف لمسي).
