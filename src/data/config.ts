import type { Config } from './types'

// Canonical app configuration: which nutrients and meal types exist and how
// they are labelled. Bundled with the app and returned by both data sources,
// so mock and real modes stay perfectly in sync.
export const config: Config = {
  // `target` is a daily reference amount. The trend chart plots each nutrient as
  // a percentage of its target so different units share one axis.
  //
  // `goal` marks whether the target is an upper limit to stay under ('limit',
  // the default) or a minimum to reach ('reach'). Only たんぱく質・食物繊維 are
  // 目標型; everything else is 上限型. Drives the good/bad colouring everywhere.
  //
  // 2026-12-09更新: トレーナーの目標設定シート「お客様プラン」が基準。
  // 男性30歳・170cm・78kg・運動週2〜3回、基礎代謝1,784kcal、消費2,453kcal/日。
  // 目標76kg(-2kg)を60日、摂取2,165kcal/日、たんぱく質162g/脂質48g/炭水化物271g。
  // 直近1か月の目標体重は77.2kg。
  // 提案に値が無い成分(飽和脂肪酸・糖質・食物繊維・食塩・アルコール)は従来値を維持する。
  // 糖質250gは炭水化物271−食物繊維21の導出。
  nutrients: [
    { key: 'energy_kcal', label: 'エネルギー', unit: 'kcal', required: true, target: 2165 },
    { key: 'protein_g', label: 'たんぱく質', unit: 'g', required: true, target: 162, goal: 'reach' },
    { key: 'fat_g', label: '脂質', unit: 'g', required: true, target: 48 },
    { key: 'saturated_fat_g', label: '飽和脂肪酸', unit: 'g', required: true, target: 14 },
    { key: 'carbohydrate_g', label: '炭水化物', unit: 'g', required: true, target: 271 },
    { key: 'sugar_g', label: '糖質', unit: 'g', required: true, target: 250 },
    { key: 'fiber_g', label: '食物繊維', unit: 'g', required: true, target: 21, goal: 'reach' },
    { key: 'salt_g', label: '食塩相当量', unit: 'g', required: true, target: 7 },
    // Only present when the meal contained alcohol; not required.
    // 飲む日の上限目安は節度ある適度な飲酒の純アルコール20g(無理のない実現可能な範囲)。
    { key: 'alcohol_g', label: 'アルコール', unit: 'g', target: 20 },
  ],
  mealTypes: [
    { key: 'breakfast', label: '朝食' },
    { key: 'lunch', label: '昼食' },
    { key: 'dinner', label: '夕食' },
    { key: 'snack', label: '間食' },
  ],
}
