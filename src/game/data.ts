/**
 * All authored game content as plain data: materials, gear, recipes, camp stages, creature
 * species (stats, telegraphed attacks, drops) and where things live on the island.
 * Gameplay code, the UI and the /enemies lab all read these same tables.
 */
import type { RegionId } from './terrain'

export type IconId =
  | 'log' | 'rock' | 'reed' | 'flint' | 'bone' | 'herb' | 'crystal' | 'shard' | 'sulfur'
  | 'tusk' | 'hide' | 'scale' | 'claw' | 'shell' | 'pelt' | 'plate' | 'horn' | 'crest' | 'heart' | 'potion'
  | 'meat' | 'mushroom' | 'snare' | 'pit' | 'pod'

export type ItemId =
  | 'wood' | 'stone' | 'fiber' | 'flint' | 'bone' | 'herb' | 'amber' | 'obsidian' | 'sulfur'
  | 'hogTusk' | 'roughHide' | 'snapperScale' | 'stalkerClaw' | 'stalkerHide' | 'emberCarapace' | 'ashfangPelt'
  | 'ruinPlate' | 'hornShard' | 'ruinCrest' | 'scorchScale' | 'magmaHeart' | 'poultice'
  | 'meat' | 'glowcap' | 'snare' | 'pitfall' | 'flashPod'

export type ItemKind = 'material' | 'part' | 'key' | 'consumable' | 'gadget'
export type ItemDef = { id: ItemId; name: string; desc: string; kind: ItemKind; icon: IconId; color: string }

const item = (id: ItemId, name: string, kind: ItemKind, icon: IconId, color: string, desc: string): ItemDef => ({ id, name, kind, icon, color, desc })

export const ITEMS: Record<ItemId, ItemDef> = {
  wood: item('wood', 'خشب', 'material', 'log', '#b07a47', 'أغصان قوية وأخشاب جرفها البحر.'),
  stone: item('stone', 'حجر', 'material', 'rock', '#a8a29a', 'حجر بحجم القبضة للبناء.'),
  fiber: item('fiber', 'ألياف قصب', 'material', 'reed', '#b9d36a', 'عشب قصب قوي للربط والضمادات.'),
  flint: item('flint', 'صوان', 'material', 'flint', '#6d7f96', 'حجر حاد الحافة يوجد داخل الصخور.'),
  bone: item('bone', 'عظم', 'material', 'bone', '#f1e6cc', 'عظام وحوش قديمة متعرضة للعوامل.'),
  herb: item('herb', 'ورقة شفاء', 'material', 'herb', '#e0607a', 'ورقة وردية تغلق الجروح.'),
  amber: item('amber', 'كهرمان متوهج', 'material', 'crystal', '#ffb23e', 'بلورة راتنج متوهجة من المرتفعات. تحتاج فأس تعدين.'),
  obsidian: item('obsidian', 'سبج', 'material', 'shard', '#5b4b8a', 'زجاج بركاني حاد كالنصل. يحتاج فأس تعدين.'),
  sulfur: item('sulfur', 'قشرة كبريت', 'material', 'sulfur', '#f2e04a', 'بلورات كبريت تشتعل بسطوع.'),
  hogTusk: item('hogTusk', 'ناب خنزير بري', 'part', 'tusk', '#f4ead2', 'ناب مقوس من خنزير الأنياب.'),
  roughHide: item('roughHide', 'جلد خشن', 'part', 'hide', '#9a6440', 'جلد خنزير الأنياب المشعر.'),
  snapperScale: item('snapperScale', 'حراشف خطاف الطين', 'part', 'scale', '#5fae8d', 'حراشف زلقة من خطاف الطين.'),
  stalkerClaw: item('stalkerClaw', 'مخلب مطارد', 'part', 'claw', '#e8d7b0', 'مخلب معقوف من مطارد الكثبان.'),
  stalkerHide: item('stalkerHide', 'جلد مخطط', 'part', 'hide', '#d99a4a', 'جلد قوي مخطط من مطارد الكثبان.'),
  emberCarapace: item('emberCarapace', 'صدفة جمرية', 'part', 'shell', '#c2461f', 'صدفة خنفساء الجمر المشكلة بالحرارة.'),
  ashfangPelt: item('ashfangPelt', 'فراء ناب الرماد', 'part', 'pelt', '#6b5a58', 'فراء رمادي مقاوم للنار.'),
  ruinPlate: item('ruinPlate', 'درع قرن الدمار', 'part', 'plate', '#8f8a7a', 'قطعة من جلد قرن الدمار الحجري.'),
  hornShard: item('hornShard', 'شظية قرن', 'part', 'horn', '#d7c9a0', 'شظية من القرن العظيم.'),
  ruinCrest: item('ruinCrest', 'عرف قرن الدمار', 'key', 'crest', '#e9c46a', 'عرف الطاغية. لازم لبناء برج الإشارة.'),
  scorchScale: item('scorchScale', 'حراشف محروقة', 'part', 'scale', '#ff6a2a', 'حراشف فولكار ما زالت دافئة.'),
  magmaHeart: item('magmaHeart', 'قلب الصهارة', 'key', 'heart', '#ff4b12', 'قلب فولكار المشتعل. سيضيء المنارة.'),
  poultice: item('poultice', 'ضمادة ورقة الشفاء', 'consumable', 'potion', '#ff7d95', 'تستعيد الصحة. اضغط زر العلاج لاستخدامها.'),
  meat: item('meat', 'لحم نيئ', 'material', 'meat', '#d0645a', 'لحم طازج من وحش. اطبخه عند الموقد.'),
  glowcap: item('glowcap', 'فطر متوهج', 'material', 'mushroom', '#62d6ff', 'فطر مضيء. أبواغه تنفجر بضوء عميان.'),
  snare: item('snare', 'فخ كرمة', 'gadget', 'snare', '#8fbf4a', 'انصبه بزر الأداة. يمسك وحشًا ٤ ثوانٍ؛ ويعثر المنطلق.'),
  pitfall: item('pitfall', 'حفرة فخ', 'gadget', 'pit', '#9a7a4e', 'احفرها بزر الأداة. الوحش العالق فيها يبقى ٥ ثوانٍ.'),
  flashPod: item('flashPod', 'قنبلة وميض', 'gadget', 'pod', '#fff3a0', 'ارمها بزر الأداة. تعمي الوحوش المواجهة وتقاطع هجماتهم.'),
}

export const STACK_MAX = 99
export const POULTICE_MAX = 5

// ─── Gadgets (traps and throwables) ────────────────────────────────────────

export type GadgetId = 'snare' | 'pitfall' | 'flashPod'
export const GADGET_ORDER: GadgetId[] = ['snare', 'pitfall', 'flashPod']
/** Carry limit per gadget. */
export const GADGET_MAX: Record<GadgetId, number> = { snare: 3, pitfall: 2, flashPod: 5 }
export const GADGET_TUNING = {
  snareArm: 0.6, snareHold: 4, snareHoldBoss: 2.5, tripTime: 3.5, tripBonus: 1.3, snareRadius: 1.5,
  pitDig: 1.2, pitHold: 5, pitHoldBoss: 3.5, pitRadius: 1.9,
  flashRange: 14, flashRadius: 7, blindTime: 3.5, flashFuse: 0.7,
  bossResist: 30, campNoTrap: 26, trapLife: 120,
}
/** Stack cap for any item. */
export function itemCap(id: ItemId): number {
  if (id === 'poultice') return POULTICE_MAX
  if (id in GADGET_MAX) return GADGET_MAX[id as GadgetId]
  return 99
}

// ─── Hearth meals ─────────────────────────────────────────────────────────

export type MealId = 'heartyHaunch' | 'trailStew' | 'snapperBroth' | 'brimstoneSkewer'
export type MealBuff = { hp?: number; stamina?: number; staRegen?: number; dodgeCost?: number; defense?: number; attack?: number; heatSlow?: number }
export type MealDef = { id: MealId; name: string; stage: 1 | 2; cost: Partial<Record<ItemId, number>>; buff: MealBuff; desc: string }
export const MEALS: Record<MealId, MealDef> = {
  heartyHaunch: { id: 'heartyHaunch', name: 'فخذ مشبع', stage: 1, cost: { meat: 2 }, buff: { hp: 25 }, desc: '+٢٥ أقصى صحة' },
  trailStew: { id: 'trailStew', name: 'يخنة الطريق', stage: 1, cost: { meat: 1, herb: 2 }, buff: { stamina: 30, staRegen: 0.2 }, desc: '+٣٠ أقصى طاقة، +٢٠٪ تجدد الطاقة' },
  snapperBroth: { id: 'snapperBroth', name: 'مرق خطاف الطين', stage: 1, cost: { meat: 1, snapperScale: 1, herb: 1 }, buff: { dodgeCost: 0.25, defense: 0.08 }, desc: 'التفادي يكلف طاقة أقل بـ٢٥٪، +٨٪ دفاع' },
  brimstoneSkewer: { id: 'brimstoneSkewer', name: 'سيخ الكبريت', stage: 2, cost: { meat: 1, sulfur: 1 }, buff: { attack: 0.12, heatSlow: 0.6 }, desc: '+١٢٪ هجوم، حرارة الفوهة تستنزف أبطأ بـ٦٠٪' },
}
export const MEAL_ORDER: MealId[] = ['heartyHaunch', 'trailStew', 'snapperBroth', 'brimstoneSkewer']
export type SearQuality = 'perfect' | 'good' | 'charred'
export const MEAL_DURATION = 300
export const SEAR_MULT: Record<SearQuality, number> = { perfect: 1.5, good: 1, charred: 0.6 }
/** Sear gauge zones as fractions of the sweep (gold inside green). */
export const SEAR_ZONES = { good: [0.52, 0.8] as [number, number], perfect: [0.62, 0.7] as [number, number] }

// ─── Gear ──────────────────────────────────────────────────────────────────

export type GearId =
  | 'club' | 'flintMaul' | 'amberHammer' | 'obsidianClub'
  | 'leafWraps' | 'hideGarb' | 'stalkerPlate' | 'ashguardMantle'
  | 'boneKnife' | 'flintPick' | 'flintHatchet'
  | 'boneSpear' | 'stalkerLance' | 'reedSling' | 'sinewSling'
export type GearSlot = 'weapon' | 'armor' | 'tool'
export type WeaponClass = 'club' | 'maul' | 'spear' | 'sling'
export type GearDef = {
  id: GearId; name: string; slot: GearSlot; tier: number; desc: string
  attack?: number; defense?: number; hp?: number; heatProof?: boolean
  cls?: WeaponClass
}
/** Moveset tuning per weapon class. */
export type ClassDef = { name: string; speed: number; motion: number; reach: number; arc: number; desc: string }
export const WEAPON_CLASSES: Record<WeaponClass, ClassDef> = {
  club: { name: 'هراوة', speed: 1.15, motion: 1, reach: 0, arc: 1, desc: 'سريعة ومتوازنة: كومبو ٣ ضربات سريع وضربة ثقيلة مشحونة.' },
  maul: { name: 'مطرقة ثقيلة', speed: 0.85, motion: 1.3, reach: 0.2, arc: 1.1, desc: 'بطيئة ووحشية. الشحن الكامل يكسر التوازن دائمًا.' },
  spear: { name: 'رمح', speed: 1, motion: 0.95, reach: 1.6, arc: 0.45, desc: 'طعنات طويلة ضيقة واندفاع. اهجم بعد تفادٍ مثالي لطعنة مضادة.' },
  sling: { name: 'مقلاع', speed: 1, motion: 0.8, reach: 0, arc: 1, desc: 'طلقات حجرية من بعيد (حجر لكل طلقة). امسك الثقيل لطلقة مشحونة دوارة.' },
}
export const SPEAR_LUNGE = 3
export const COUNTER_WINDOW = 0.5
export const COUNTER_MULT = 2.2
export const SLING_RANGE = 18

export const GEAR: Record<GearId, GearDef> = {
  club: { id: 'club', name: 'هراوة معقودة', slot: 'weapon', tier: 0, attack: 12, cls: 'club', desc: 'عقدة خشب صلب موثوقة.' },
  flintMaul: { id: 'flintMaul', name: 'مطرقة صوان', slot: 'weapon', tier: 1, attack: 19, cls: 'maul', desc: 'رأس صوان مربوط بمقبض ثقيل.' },
  amberHammer: { id: 'amberHammer', name: 'مطرقة الناب الكهرماني', slot: 'weapon', tier: 2, attack: 29, cls: 'maul', desc: 'كهرمان متوهج محصور بين أنياب.' },
  obsidianClub: { id: 'obsidianClub', name: 'هراوة السبج العظمى', slot: 'weapon', tier: 3, attack: 44, cls: 'club', desc: 'أشواك زجاج بركاني على نواة قرن.' },
  boneSpear: { id: 'boneSpear', name: 'رمح عظمي', slot: 'weapon', tier: 1, attack: 17, cls: 'spear', desc: 'عمود عظمي برأس صوان. مدى طويل وطعنات مضادة.' },
  stalkerLance: { id: 'stalkerLance', name: 'رمح المطارد', slot: 'weapon', tier: 2, attack: 27, cls: 'spear', desc: 'مخلب مطارد الكثبان على عمود مربوط.' },
  reedSling: { id: 'reedSling', name: 'مقلاع قصب', slot: 'weapon', tier: 1, attack: 12, cls: 'sling', desc: 'قصب مضفور وجلد. يرمي الحجارة من ١٨ مترًا.' },
  sinewSling: { id: 'sinewSling', name: 'مقلاع أوتار المطارد', slot: 'weapon', tier: 2, attack: 19, cls: 'sling', desc: 'حبال أوتار على مقبض عظمي. طلقات قوية.' },
  leafWraps: { id: 'leafWraps', name: 'لفائف أوراق', slot: 'armor', tier: 0, defense: 0, hp: 0, desc: 'أوراق في الغالب.' },
  hideGarb: { id: 'hideGarb', name: 'درع الجلد الخشن', slot: 'armor', tier: 1, defense: 0.15, hp: 15, desc: 'سترة من الجلد والحراشف.' },
  stalkerPlate: { id: 'stalkerPlate', name: 'درع عظم المطارد', slot: 'armor', tier: 2, defense: 0.27, hp: 30, desc: 'صفائح عظمية فوق جلد مخطط.' },
  ashguardMantle: { id: 'ashguardMantle', name: 'عباءة حارس الرماد', slot: 'armor', tier: 3, defense: 0.38, hp: 45, heatProof: true, desc: 'صفائح قرن الدمار تحت فراء رمادي. يقاوم حرارة الفوهة.' },
  boneKnife: { id: 'boneKnife', name: 'سكين تقطيع عظمي', slot: 'tool', tier: 1, desc: 'تقطيع إضافي من كل صيد.' },
  flintHatchet: { id: 'flintHatchet', name: 'فأس صوان', slot: 'tool', tier: 1, attack: 9, desc: 'يقطع الأشجار في ضربات قليلة. امسكه من خانة ٢.' },
  flintPick: { id: 'flintPick', name: 'فأس تعدين صوان', slot: 'tool', tier: 1, attack: 10, desc: 'يكسر الصخور بسرعة ويفتح عروق الكهرمان والسبج. امسكه من خانة ٣.' },
}

// ─── Held item & harvesting (Minecraft-style chopping and mining) ──────────

/** What the hunter has in hand: the equipped weapon, a tool, or bare fists. */
export type HeldId = 'weapon' | 'flintHatchet' | 'flintPick' | 'hands'
export const HELD_ORDER: HeldId[] = ['weapon', 'flintHatchet', 'flintPick', 'hands']
export const HELD_NAMES: Record<Exclude<HeldId, 'weapon'>, string> = { flintHatchet: 'فأس صوان', flintPick: 'فأس تعدين صوان', hands: 'قبضتان عاريتان' }
/** Bare fists still hurt a little. */
export const FIST_ATTACK = 5

export type ResourceKind = 'tree' | 'rock'
export type ResourceDef = { kind: ResourceKind; name: string; hp: number; yields: [ItemId, number, number]; bonus?: [ItemId, number] }
/** Base "hit points" scale with each instance's size; big trees take longer and give more. */
export const RESOURCES: Record<ResourceKind, ResourceDef> = {
  tree: { kind: 'tree', name: 'شجرة', hp: 6, yields: ['wood', 3, 5] },
  rock: { kind: 'rock', name: 'صخرة', hp: 7, yields: ['stone', 2, 4], bonus: ['flint', 0.6] },
}
/** Harvest power per swing (light). Heavy swings multiply by HEAVY_HARVEST[chargeLevel]. */
export const HARVEST_POWER: Record<HeldId, Record<ResourceKind, number>> = {
  flintHatchet: { tree: 3, rock: 0.7 },
  flintPick: { tree: 0.9, rock: 3 },
  weapon: { tree: 1.1, rock: 1.3 },
  hands: { tree: 0.55, rock: 0.4 },
}
export const HEAVY_HARVEST = [1.6, 2, 2.6]
/** Seconds before a felled tree / broken boulder regrows (only while the hunter is away). */
export const RESOURCE_RESPAWN = 150

export type Cost = Partial<Record<ItemId, number>>
export type RecipeId = GearId | 'poultice' | GadgetId
export type RecipeDef = { id: RecipeId; stage: 1 | 2 | 3; cost: Cost; gear?: GearId; item?: ItemId; count?: number }

export const RECIPES: RecipeDef[] = [
  { id: 'poultice', stage: 1, item: 'poultice', count: 1, cost: { herb: 2, fiber: 1 } },
  { id: 'snare', stage: 1, item: 'snare', count: 1, cost: { fiber: 3, wood: 1 } },
  { id: 'flashPod', stage: 1, item: 'flashPod', count: 1, cost: { glowcap: 1, fiber: 1 } },
  { id: 'pitfall', stage: 2, item: 'pitfall', count: 1, cost: { wood: 3, fiber: 2, bone: 1 } },
  { id: 'flintHatchet', stage: 1, gear: 'flintHatchet', cost: { wood: 2, flint: 1, fiber: 2 } },
  { id: 'flintPick', stage: 1, gear: 'flintPick', cost: { wood: 3, flint: 2, fiber: 1 } },
  { id: 'flintMaul', stage: 1, gear: 'flintMaul', cost: { wood: 4, stone: 3, flint: 2, hogTusk: 2 } },
  { id: 'hideGarb', stage: 1, gear: 'hideGarb', cost: { roughHide: 3, snapperScale: 2, fiber: 4 } },
  { id: 'boneKnife', stage: 1, gear: 'boneKnife', cost: { bone: 3, flint: 2, fiber: 2 } },
  { id: 'boneSpear', stage: 1, gear: 'boneSpear', cost: { bone: 4, wood: 2, flint: 1, fiber: 2 } },
  { id: 'reedSling', stage: 1, gear: 'reedSling', cost: { fiber: 5, roughHide: 1, wood: 1 } },
  { id: 'stalkerLance', stage: 2, gear: 'stalkerLance', cost: { stalkerClaw: 2, bone: 4, wood: 2, amber: 1 } },
  { id: 'sinewSling', stage: 2, gear: 'sinewSling', cost: { stalkerHide: 2, fiber: 4, bone: 2 } },
  { id: 'amberHammer', stage: 2, gear: 'amberHammer', cost: { amber: 3, stalkerClaw: 2, bone: 3, hogTusk: 1 } },
  { id: 'stalkerPlate', stage: 2, gear: 'stalkerPlate', cost: { stalkerHide: 3, bone: 4, amber: 2 } },
  { id: 'ashguardMantle', stage: 3, gear: 'ashguardMantle', cost: { ruinPlate: 2, ashfangPelt: 2, fiber: 4 } },
  { id: 'obsidianClub', stage: 3, gear: 'obsidianClub', cost: { obsidian: 5, emberCarapace: 2, hornShard: 1 } },
]

export const CAMP_STAGES: { stage: 1 | 2 | 3; name: string; desc: string; cost: Cost }[] = [
  { stage: 1, name: 'معسكر الموقد', desc: 'أشعل الموقد وابنِ مأوى. يفتح الصناعة الأساسية والراحة.', cost: { wood: 6, stone: 5, fiber: 4 } },
  { stage: 2, name: 'معسكر السور', desc: 'ابنِ سورًا وخيامًا جلدية ومنضدة عمل. يفتح معدات المستوى الثاني.', cost: { wood: 12, stone: 8, bone: 6, roughHide: 3, snapperScale: 2 } },
  { stage: 3, name: 'معسكر الحصن الحجري', desc: 'ابنِ فرنًا حجريًا وأسوارًا حول قاعدة البرج. يفتح معدات المستوى الثالث والبرج.', cost: { stone: 12, amber: 6, stalkerClaw: 3, ruinPlate: 2 } },
]

export const TOWER_COST: Cost = { wood: 10, obsidian: 6, sulfur: 4, ruinCrest: 1, magmaHeart: 1 }

// ─── Creatures ─────────────────────────────────────────────────────────────

export type SpeciesId = 'tuskhog' | 'mudsnapper' | 'dunestalker' | 'emberbeetle' | 'ashfang' | 'ruinhorn' | 'vulkarr'

export type Shape =
  /** Disc centred `forward` metres ahead of the creature (0 = around itself). */
  | { kind: 'circle'; radius: number; forward: number }
  /** Sector in front (or behind) of the creature. `angle` is the full opening in degrees. */
  | { kind: 'cone'; radius: number; angle: number; back?: boolean }
  /** The creature charges down a lane; its body is the hitbox while active. */
  | { kind: 'lane'; length: number; width: number }
  /** Leaps onto the point locked at the end of tracking; hits a disc on landing. */
  | { kind: 'leap'; radius: number; range: number }
  /** Eruptions under and around the target, all marked during the windup. */
  | { kind: 'burst'; radius: number; count: number; scatter: number }
  /** Arcing projectiles that splash a disc where they land (landing spots are marked). */
  | { kind: 'spit'; radius: number; count: number; spread: number; speed: number }

export type AnimId = 'bite' | 'gore' | 'charge' | 'tail' | 'stomp' | 'kick' | 'pounce' | 'claw' | 'spit' | 'roll' | 'breath' | 'spin' | 'erupt' | 'slam' | 'toss'

export type AttackDef = {
  id: string; name: string; desc: string; anim: AnimId
  /** Distance band to the player where the AI may pick this attack. */
  range: [number, number]
  windup: number; active: number; recovery: number
  damage: number; knock: 'flinch' | 'down'
  shape: Shape
  weight: number; cooldown: number
  /** Fraction of the windup during which the creature keeps turning toward the player. */
  tracking: number
  enragedOnly?: boolean
  /** Only picked when the player stands behind the creature. */
  behind?: boolean
}

export type Drop = { item: ItemId; weight: number }
export type SpeciesDef = {
  id: SpeciesId; name: string; title: string; region: RegionId; boss: boolean
  hp: number; poise: number; walk: number; run: number; turn: number
  radius: number; height: number; aggro: number; leash: number
  attacks: AttackDef[]
  drops: Drop[]
  /** Fixed carve rewards for bosses (one entry per carve). */
  bossCarves?: Partial<Record<ItemId, number>>[]
  carves: number
  palette: string[]
  lore: string
  /** Weak zone relative to facing: head = front 50°, rear = back 50°, flank = sides. */
  weak: { zone: HitZone; mult: number; label: string }
  /** Species this predator hunts when it is not fighting the hunter. */
  prey?: SpeciesId[]
  print: PrintKind
  habitat: string
}
export type HitZone = 'head' | 'flank' | 'rear'
export type PrintKind = 'hoof' | 'webbed' | 'talon' | 'insect' | 'paw' | 'giant' | 'wyrm'
/** Predator strike when hunting prey (not the hunter). */
export const PREY_STRIKE = { damage: 38, every: 1.2, detect: 30, cooldown: [45, 90] as [number, number], feed: 12, flee: 8, sneak: 1.5 }
/** Tracking: clues needed to mark a species Tracked; prints fade after this many seconds. */
export const TRACKING = { cluesNeeded: 3, printLife: 90, printSpacing: 2.2, studyRange: 2.6, sightRange: 30 }

const atk = (a: AttackDef): AttackDef => a

export const SPECIES: Record<SpeciesId, SpeciesDef> = {
  tuskhog: {
    id: 'tuskhog', name: 'خنزير الأنياب', title: 'خنزير غابة مشعر الظهر', region: 'coast', boss: false,
    weak: { zone: 'flank', mult: 1.35, label: 'الخاصرة' }, print: 'hoof',
    habitat: 'ينبش في بساتين النخيل وحافة غابة الساحل. يطارده مطاردو الكثبان ويتربص له خطاف الطين عند الشاطئ.',
    hp: 110, poise: 40, walk: 2.4, run: 7, turn: 5, radius: 1.1, height: 1.3, aggro: 16, leash: 42, carves: 2,
    palette: ['#8a5a3c', '#5a3826', '#f4ead2', '#2b1a12'],
    lore: 'إقليمي وقصير النظر. يحفر الأرض بقدمه قبل الانطلاق — تفادَ جانبًا ثم عاقبه وهو يتزحلق.',
    attacks: [
      atk({ id: 'gore', name: 'نطح بالأنياب', desc: 'ضربة سريعة صاعدة بالأنياب في الأمام.', anim: 'gore', range: [0, 3.2], windup: 0.55, active: 0.18, recovery: 0.75, damage: 14, knock: 'flinch', shape: { kind: 'cone', radius: 3.2, angle: 80 }, weight: 3, cooldown: 0.4, tracking: 0.6 }),
      atk({ id: 'charge', name: 'انطلاقة مشعرة', desc: 'يخفض رأسه ويندفع في خط مستقيم.', anim: 'charge', range: [5, 14], windup: 0.9, active: 0.9, recovery: 1.2, damage: 20, knock: 'down', shape: { kind: 'lane', length: 14, width: 2.6 }, weight: 2, cooldown: 3, tracking: 0.7 }),
    ],
    drops: [{ item: 'hogTusk', weight: 4 }, { item: 'roughHide', weight: 5 }, { item: 'meat', weight: 4 }, { item: 'bone', weight: 2 }],
  },
  mudsnapper: {
    id: 'mudsnapper', name: 'خطاف الطين', title: 'سحلية كمين الشاطئ', region: 'coast', boss: false,
    weak: { zone: 'head', mult: 1.3, label: 'الرأس' }, prey: ['tuskhog'], print: 'webbed',
    habitat: 'يستلقي نصف مدفون في رمل الشاطئ الرطب. يتربص بخنازير الأنياب التي تقترب من الماء.',
    hp: 80, poise: 30, walk: 2.0, run: 6.2, turn: 6, radius: 1.0, height: 0.9, aggro: 13, leash: 34, carves: 2,
    palette: ['#4f9a7a', '#2f6150', '#f2d27a', '#1a2a24'],
    lore: 'يتربص عند خط المد. اندفاعه سريع لكنه لا يستطيع الالتفاف أثناء العض؛ وذيله يعاقب من يلتف حوله.',
    attacks: [
      atk({ id: 'lunge', name: 'اندفاع خاطف', desc: 'يندفع للأمام بفكيه أولًا.', anim: 'bite', range: [2, 6.5], windup: 0.5, active: 0.28, recovery: 0.85, damage: 13, knock: 'flinch', shape: { kind: 'lane', length: 6.5, width: 1.9 }, weight: 3, cooldown: 0.8, tracking: 0.65 }),
      atk({ id: 'tail', name: 'جلدة ذيل', desc: 'يجلد بذيله خلفه.', anim: 'tail', range: [0, 3.6], windup: 0.45, active: 0.16, recovery: 0.6, damage: 10, knock: 'flinch', shape: { kind: 'cone', radius: 3.6, angle: 130, back: true }, weight: 4, cooldown: 1, tracking: 0, behind: true }),
    ],
    drops: [{ item: 'snapperScale', weight: 6 }, { item: 'meat', weight: 3 }, { item: 'roughHide', weight: 1 }, { item: 'bone', weight: 2 }],
  },
  dunestalker: {
    id: 'dunestalker', name: 'مطارد الكثبان', title: 'صقر رمل يصطاد في قطعان', region: 'highlands', boss: false,
    weak: { zone: 'rear', mult: 1.3, label: 'الذيل' }, prey: ['tuskhog'], print: 'talon',
    habitat: 'يجوب عشب المرتفعات الكهرماني في قطعان صغيرة. يفترس خنازير الأنياب ويهرب من ناب الرماد.',
    hp: 130, poise: 45, walk: 3, run: 8.4, turn: 7, radius: 0.9, height: 1.8, aggro: 22, leash: 50, carves: 2,
    palette: ['#d9a24e', '#8a4d2a', '#2d2018', '#f4e3b8'],
    lore: 'يصطاد في أزواج وثلاثات. ينحني قبل القفز — تدحرج خلال الهبوط لا بعيدًا عنه.',
    attacks: [
      atk({ id: 'pounce', name: 'قفزة انقضاض', desc: 'يقفز على موقعك بعد انحناء منخفض.', anim: 'pounce', range: [5, 12], windup: 0.75, active: 0.6, recovery: 0.95, damage: 18, knock: 'down', shape: { kind: 'leap', radius: 2.7, range: 12 }, weight: 3, cooldown: 2.5, tracking: 0.7 }),
      atk({ id: 'rake', name: 'تمزيق بالمخالب', desc: 'ضربة واسعة بمخالبه الأمامية.', anim: 'claw', range: [0, 3.2], windup: 0.4, active: 0.14, recovery: 0.55, damage: 12, knock: 'flinch', shape: { kind: 'cone', radius: 3.2, angle: 100 }, weight: 3, cooldown: 0.5, tracking: 0.6 }),
    ],
    drops: [{ item: 'stalkerClaw', weight: 4 }, { item: 'stalkerHide', weight: 5 }, { item: 'meat', weight: 3 }, { item: 'bone', weight: 2 }],
  },
  emberbeetle: {
    id: 'emberbeetle', name: 'خنفساء الجمر', title: 'خنفساء مدرعة تبصق الصهارة', region: 'caldera', boss: false,
    weak: { zone: 'rear', mult: 1.45, label: 'البطن الرخو' }, print: 'insect',
    habitat: 'يزحف فوق السبج الدافئ قرب فتحات الحمم في الفوهة، ويرعى قشور الكبريت.',
    hp: 210, poise: 90, walk: 1.6, run: 4, turn: 3, radius: 1.35, height: 1.3, aggro: 18, leash: 40, carves: 2,
    palette: ['#3a2622', '#c2461f', '#ffb347', '#1a1210'],
    lore: 'صدفته تتوهج قبل البصق. اقترب منه — يتدحرج عند الزاوية، والتدحرج يتركه على بطنه.',
    attacks: [
      atk({ id: 'spit', name: 'بصقة صهارة', desc: 'يرمي كتلة صهارة على موقعك.', anim: 'spit', range: [5, 18], windup: 0.8, active: 0.3, recovery: 0.9, damage: 16, knock: 'flinch', shape: { kind: 'spit', radius: 2.4, count: 1, spread: 0, speed: 15 }, weight: 3, cooldown: 1.6, tracking: 0.8 }),
      atk({ id: 'roll', name: 'تدحرج رمادي', desc: 'يتكور ويتدحرج في خط.', anim: 'roll', range: [2, 10], windup: 1.0, active: 1.0, recovery: 1.4, damage: 22, knock: 'down', shape: { kind: 'lane', length: 12, width: 2.9 }, weight: 2, cooldown: 3, tracking: 0.6 }),
    ],
    drops: [{ item: 'emberCarapace', weight: 5 }, { item: 'sulfur', weight: 3 }, { item: 'bone', weight: 1 }],
  },
  ashfang: {
    id: 'ashfang', name: 'ناب الرماد', title: 'كلب صيد بعرف رمادي', region: 'caldera', boss: false,
    weak: { zone: 'flank', mult: 1.3, label: 'الخاصرة' }, prey: ['dunestalker'], print: 'paw',
    habitat: 'يصطاد منحدرات الرماد حيث تلتقي المرتفعات بالفوهة. يطارد مطاردي الكثبان من الهضبة.',
    hp: 150, poise: 50, walk: 3, run: 9, turn: 7, radius: 1.0, height: 1.4, aggro: 20, leash: 46, carves: 2,
    palette: ['#5e5150', '#2b2423', '#ff7a2e', '#f2d6b0'],
    lore: 'عرفه يشتعل قبل الاندفاع الناري. تفادَ جانبًا واضرب خاصرته وهو يتزحلق.',
    attacks: [
      atk({ id: 'dash', name: 'اندفاع ناري', desc: 'يندفع عبرك مخلفًا نارًا.', anim: 'charge', range: [4, 12], windup: 0.7, active: 0.55, recovery: 1.05, damage: 18, knock: 'down', shape: { kind: 'lane', length: 13, width: 2.3 }, weight: 3, cooldown: 2.2, tracking: 0.7 }),
      atk({ id: 'bite', name: 'عضة حارقة', desc: 'عضة خاطفة في الأمام.', anim: 'bite', range: [0, 3], windup: 0.42, active: 0.15, recovery: 0.55, damage: 13, knock: 'flinch', shape: { kind: 'cone', radius: 3, angle: 70 }, weight: 3, cooldown: 0.4, tracking: 0.6 }),
    ],
    drops: [{ item: 'ashfangPelt', weight: 5 }, { item: 'meat', weight: 3 }, { item: 'bone', weight: 2 }, { item: 'sulfur', weight: 1 }],
  },
  ruinhorn: {
    id: 'ruinhorn', name: 'قرن الدمار', title: 'طاغية الأنقاض الغارقة', region: 'highlands', boss: true,
    weak: { zone: 'rear', mult: 1.25, label: 'الأرجل الخلفية' }, print: 'giant',
    habitat: 'يحرس الأنقاض الغارقة شرق منحدر المرتفعات. آثاره ثلاثية الأصابع تكسر البلاطات.',
    hp: 1150, poise: 190, walk: 2.4, run: 7.4, turn: 2.6, radius: 2.7, height: 5.2, aggro: 30, leash: 36, carves: 3,
    palette: ['#8f8a7a', '#5b5448', '#e9c46a', '#2a2622', '#7cc4b0'],
    lore: 'وحش بجلد حجري يحرس الأنقاض. كل انطلاقة تنتهي بتزحلق طويل؛ وزلزاله يعاقب الطمع.',
    attacks: [
      atk({ id: 'sweep', name: 'مسح بالقرن', desc: 'مسح واسع بقرنه العظيم.', anim: 'gore', range: [0, 7], windup: 0.8, active: 0.22, recovery: 0.95, damage: 24, knock: 'down', shape: { kind: 'cone', radius: 7.2, angle: 140 }, weight: 3, cooldown: 0.8, tracking: 0.55 }),
      atk({ id: 'rampage', name: 'انطلاقة مدمرة', desc: 'يندفع في خط طويل ثم يتزحلق ويقف.', anim: 'charge', range: [8, 30], windup: 1.1, active: 1.5, recovery: 1.9, damage: 32, knock: 'down', shape: { kind: 'lane', length: 30, width: 5.2 }, weight: 3, cooldown: 4, tracking: 0.75 }),
      atk({ id: 'quake', name: 'دوسة زلزال', desc: 'ينتصب ويهز الأرض حوله.', anim: 'stomp', range: [0, 7.5], windup: 1.25, active: 0.2, recovery: 1.15, damage: 26, knock: 'down', shape: { kind: 'circle', radius: 8.6, forward: 0 }, weight: 2, cooldown: 5, tracking: 0 }),
      atk({ id: 'kick', name: 'ركلة خلفية', desc: 'يرفس كل من يقف خلفه.', anim: 'kick', range: [0, 6], windup: 0.5, active: 0.15, recovery: 0.75, damage: 18, knock: 'flinch', shape: { kind: 'cone', radius: 5.8, angle: 110, back: true }, weight: 5, cooldown: 1.5, tracking: 0, behind: true }),
      atk({ id: 'boulders', name: 'رمي أنقاض', desc: 'يرمي أنقاضًا عليك (عند الغضب).', anim: 'toss', range: [9, 30], windup: 1.1, active: 0.3, recovery: 1.0, damage: 22, knock: 'down', shape: { kind: 'spit', radius: 3.4, count: 3, spread: 6, speed: 20 }, weight: 3, cooldown: 5, tracking: 0.8, enragedOnly: true }),
    ],
    drops: [],
    bossCarves: [{ ruinCrest: 1 }, { ruinPlate: 2 }, { ruinPlate: 2, hornShard: 1 }, { ruinPlate: 1, bone: 3 }],
  },
  vulkarr: {
    id: 'vulkarr', name: 'فولكار', title: 'تنين فوهة الرماد', region: 'caldera', boss: true,
    weak: { zone: 'head', mult: 1.25, label: 'الحلق المتوهج' }, print: 'wyrm',
    habitat: 'يعشش في قلب فوهة الرماد خلف وادي الصدع. الأرض محروقة حيث يمشي.',
    hp: 1750, poise: 250, walk: 2.2, run: 7, turn: 2.4, radius: 3.0, height: 5.6, aggro: 26, leash: 30, carves: 3,
    palette: ['#2a1c1a', '#4a2a22', '#ff6a2a', '#ffd24a', '#15100e'],
    lore: 'قلب الجبل. حلقه يتوهج قبل النفث؛ الانفجارات موسومة — لا تتوقف عن الحركة.',
    attacks: [
      atk({ id: 'breath', name: 'نفث نيران', desc: 'مخروط نار طويل في الأمام.', anim: 'breath', range: [4, 15], windup: 1.0, active: 1.1, recovery: 1.25, damage: 28, knock: 'down', shape: { kind: 'cone', radius: 15, angle: 48 }, weight: 3, cooldown: 3, tracking: 0.7 }),
      atk({ id: 'spin', name: 'إعصار الذيل', desc: 'يدور وذيله ممدود بالكامل.', anim: 'spin', range: [0, 7], windup: 0.75, active: 0.4, recovery: 1.05, damage: 24, knock: 'down', shape: { kind: 'circle', radius: 7.8, forward: 0 }, weight: 3, cooldown: 2, tracking: 0 }),
      atk({ id: 'erupt', name: 'انفجار صهارة', desc: 'يزأر ويشق الأرض تحتك.', anim: 'erupt', range: [0, 30], windup: 1.4, active: 0.3, recovery: 0.85, damage: 26, knock: 'down', shape: { kind: 'burst', radius: 3.4, count: 6, scatter: 9 }, weight: 2, cooldown: 6, tracking: 0.35 }),
      atk({ id: 'leap', name: 'ارتطام الفوهة', desc: 'يقفز ويهبط بقوة على موقعك.', anim: 'slam', range: [9, 22], windup: 0.9, active: 0.9, recovery: 1.6, damage: 34, knock: 'down', shape: { kind: 'leap', radius: 6.6, range: 22 }, weight: 2, cooldown: 5, tracking: 0.7 }),
      atk({ id: 'fireballs', name: 'وابل رمادي', desc: 'يبصق ثلاث كرات نار (عند الغضب).', anim: 'spit', range: [8, 26], windup: 0.9, active: 0.3, recovery: 0.75, damage: 20, knock: 'down', shape: { kind: 'spit', radius: 3, count: 3, spread: 5, speed: 22 }, weight: 3, cooldown: 4, tracking: 0.8, enragedOnly: true }),
    ],
    drops: [],
    bossCarves: [{ magmaHeart: 1 }, { scorchScale: 2 }, { scorchScale: 1, sulfur: 2 }, { scorchScale: 1 }],
  },
}

export const SPECIES_ORDER: SpeciesId[] = ['tuskhog', 'mudsnapper', 'dunestalker', 'emberbeetle', 'ashfang', 'ruinhorn', 'vulkarr']

/** Spawn groups: centre, count and scatter. Placement snaps to valid footing at runtime. */
export type SpawnGroup = { species: SpeciesId; x: number; z: number; count: number; spread: number; shore?: boolean }
export const SPAWNS: SpawnGroup[] = [
  { species: 'tuskhog', x: 58, z: 96, count: 2, spread: 10 },
  { species: 'tuskhog', x: -48, z: 118, count: 2, spread: 10 },
  { species: 'tuskhog', x: 118, z: 150, count: 1, spread: 6 },
  { species: 'tuskhog', x: -120, z: 40, count: 1, spread: 8 },
  { species: 'mudsnapper', x: -40, z: 262, count: 2, spread: 12, shore: true },
  { species: 'mudsnapper', x: 70, z: 238, count: 2, spread: 12, shore: true },
  { species: 'mudsnapper', x: -88, z: 40, count: 1, spread: 8, shore: true },
  { species: 'dunestalker', x: 84, z: -80, count: 2, spread: 8 },
  { species: 'dunestalker', x: -60, z: -62, count: 3, spread: 9 },
  { species: 'dunestalker', x: 176, z: -70, count: 2, spread: 8 },
  { species: 'tuskhog', x: -150, z: -40, count: 2, spread: 8 },
  // Prey herds near predators so the ecology plays out where you can see it.
  { species: 'tuskhog', x: 108, z: -64, count: 2, spread: 8 },
  { species: 'tuskhog', x: 62, z: 222, count: 1, spread: 6 },
  { species: 'ashfang', x: 72, z: -104, count: 2, spread: 8 },
  { species: 'ashfang', x: -124, z: -118, count: 2, spread: 8 },
  { species: 'emberbeetle', x: 22, z: -124, count: 1, spread: 5 },
  { species: 'emberbeetle', x: -62, z: -122, count: 2, spread: 8 },
  { species: 'emberbeetle', x: -104, z: -186, count: 2, spread: 8 },
]

// ─── Gathering ─────────────────────────────────────────────────────────────

/** Pick-up gather nodes. Wood and stone are no longer nodes: chop trees and mine boulders. */
export type NodeKind = 'fiber' | 'bone' | 'herb' | 'amber' | 'obsidian' | 'sulfur' | 'glowcap'
export type NodeDef = { kind: NodeKind; name: string; verb: string; yields: [ItemId, number, number][]; bonus?: [ItemId, number]; needsPick?: boolean }
export const NODES: Record<NodeKind, NodeDef> = {
  fiber: { kind: 'fiber', name: 'عشب قصب', verb: 'اقطع', yields: [['fiber', 2, 3]] },
  bone: { kind: 'bone', name: 'كومة عظام', verb: 'اجمع', yields: [['bone', 2, 2]] },
  herb: { kind: 'herb', name: 'ورقة شفاء', verb: 'اقطف', yields: [['herb', 2, 2]] },
  amber: { kind: 'amber', name: 'عرق كهرمان', verb: 'عدّن', yields: [['amber', 1, 2]], needsPick: true },
  obsidian: { kind: 'obsidian', name: 'شظايا سبج', verb: 'عدّن', yields: [['obsidian', 1, 2]], needsPick: true },
  sulfur: { kind: 'sulfur', name: 'قشرة كبريت', verb: 'كسّر', yields: [['sulfur', 1, 2]] },
  glowcap: { kind: 'glowcap', name: 'عنقود فطر متوهج', verb: 'اقطف', yields: [['glowcap', 1, 2]] },
}

/** Which gather node or creature supplies each item (drives objective waypoints). */
export const ITEM_SOURCE: Partial<Record<ItemId, { node?: NodeKind; species?: SpeciesId; resource?: ResourceKind }>> = {
  wood: { resource: 'tree' }, stone: { resource: 'rock' }, flint: { resource: 'rock' }, fiber: { node: 'fiber' },
  bone: { node: 'bone' }, herb: { node: 'herb' }, glowcap: { node: 'glowcap' }, meat: { species: 'tuskhog' }, amber: { node: 'amber' }, obsidian: { node: 'obsidian' }, sulfur: { node: 'sulfur' },
  hogTusk: { species: 'tuskhog' }, roughHide: { species: 'tuskhog' }, snapperScale: { species: 'mudsnapper' },
  stalkerClaw: { species: 'dunestalker' }, stalkerHide: { species: 'dunestalker' }, emberCarapace: { species: 'emberbeetle' },
  ashfangPelt: { species: 'ashfang' }, ruinPlate: { species: 'ruinhorn' }, hornShard: { species: 'ruinhorn' },
  ruinCrest: { species: 'ruinhorn' }, magmaHeart: { species: 'vulkarr' }, scorchScale: { species: 'vulkarr' },
}
