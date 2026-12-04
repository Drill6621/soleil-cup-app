// 出典: 利用者提供の12月1日確定ルール画像。assets/rules-dec01.jpgに原本保存。
// 人数で実現できる31組だけを記録し、表中の「—」にルールを推測しない。
const none = Object.freeze(['制限なし']);
const customBan = Object.freeze(['カスタム禁止']);
const customLimit = Object.freeze(['カスタムは1人1つまで']);
const vehicleBan = Object.freeze(['乗り物禁止']);
const vehicleLimit = Object.freeze(['乗り物禁止', 'カスタムは1人1つまで']);
const vehicleCustomBan = Object.freeze(['乗り物禁止', 'カスタム禁止']);
const entry = restrictions => Object.freeze({ restrictions });

export const ruleData = Object.freeze({
  confirmed: true,
  version: '12月1日確定ルール',
  source: './assets/rules-dec01.jpg',
  logoConfirmed: true,
  commonRules: Object.freeze([
    '制限はチームメンバー全員に適用されます。',
    '乗り物禁止は運転・同乗ともに不可です（スノーボードも含む）。',
    'サブ垢による制限回避は一発出禁です。',
  ]),
  cases: Object.freeze({
    '2:0:0': entry(none), '2:0:1': entry(none), '2:0:2': entry(none),
    '2:1:0': entry(none), '2:1:1': entry(customBan), '2:2:0': entry(customBan),
    '3:0:0': entry(none), '3:0:1': entry(none), '3:0:2': entry(none),
    '3:0:3': entry(customLimit), '3:1:0': entry(none), '3:1:1': entry(customLimit),
    '3:1:2': entry(customLimit), '3:2:0': entry(customLimit),
    '3:2:1': entry(customBan), '3:3:0': entry(customBan),
    '4:0:0': entry(none), '4:0:1': entry(none), '4:0:2': entry(none),
    '4:0:3': entry(vehicleBan), '4:0:4': entry(vehicleBan),
    '4:1:0': entry(none), '4:1:1': entry(vehicleBan), '4:1:2': entry(vehicleBan),
    '4:1:3': entry(vehicleLimit), '4:2:0': entry(vehicleBan),
    '4:2:1': entry(vehicleLimit), '4:2:2': entry(vehicleLimit),
    '4:3:0': entry(vehicleLimit), '4:3:1': entry(vehicleCustomBan),
    '4:4:0': entry(vehicleCustomBan),
  }),
});
