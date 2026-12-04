import { evaluateTeam } from './rules.js';

const modeNames = { 2: 'デュオ', 3: 'トリオ', 4: 'スクワッド' };
const state = { size: 4, b: 0, c: 0 };
const get = (id) => document.getElementById(id);
const restrictionDetails = {
  '乗り物禁止': '運転・同乗ともに不可。スノーボードも含みます。',
  'カスタム禁止': 'チーム全員、カスタムは使用できません。',
  'カスタムは1人1つまで': 'チーム全員、1人につき1つまでです。',
};

for (const category of ['b', 'c']) {
  const container = get(`${category}-options`);
  for (let count = 0; count <= 4; count += 1) {
    const option = document.createElement('div');
    option.className = 'count-option';
    option.dataset.count = count;
    const input = document.createElement('input');
    input.type = 'radio';
    input.name = category;
    input.id = `${category}-${count}`;
    input.value = count;
    input.checked = count === 0;
    input.addEventListener('change', () => {
      if (!input.checked) return;
      state[category] = count;
      get('change-note').textContent = '';
      render();
    });
    const label = document.createElement('label');
    label.htmlFor = input.id;
    label.append(document.createTextNode(String(count)));
    const unit = document.createElement('span');
    unit.textContent = '人';
    label.append(unit);
    option.append(input, label);
    container.append(option);
  }
}

function render() {
  const result = evaluateTeam(state.size, state.b, state.c);
  for (const category of ['b', 'c']) {
    const other = category === 'b' ? 'c' : 'b';
    for (const option of get(`${category}-options`).children) {
      const count = Number(option.dataset.count);
      const input = option.querySelector('input');
      option.hidden = count > state.size;
      input.disabled = count + state[other] > state.size;
      input.checked = count === state[category];
    }
  }
  get('zero-count').textContent = result.zero;
  get('total-points').textContent = result.points;
  get('mode-name').textContent = `${modeNames[state.size]} / ${state.size}人`;
  get('mode-name').dataset.mode = state.size;
  get('calculation').textContent = `Aグループ ${state.b}人 × 2pt ＋ Bグループ ${state.c}人 × 1pt`;
  get('composition-b').textContent = `Aグループ ${state.b}人`;
  get('composition-c').textContent = `Bグループ ${state.c}人`;
  get('composition-zero').textContent = `その他 ${result.zero}人`;
  get('b-selection').textContent = `Aグループ：${state.b}人を選択中`;
  get('c-selection').textContent = `Bグループ：${state.c}人を選択中`;
  // 利用者の追加指定：デュオはSR禁止。ハンディポイントとは別の大会ルール。
  const srIsBanned = state.size === 2;
  const srRuleText = srIsBanned ? 'デュオはSR禁止' : 'SRは各チーム1人まで';
  get('sr-mode-rule').dataset.state = srIsBanned ? 'ban' : 'limit';
  get('sr-rule-value').textContent = srRuleText;
  get('sr-rule-note').textContent = srIsBanned
    ? 'ポイントに関係なく、デュオではSRを使用できません。'
    : 'トリオ・スクワッドに適用されます。';
  const list = get('restrictions');
  list.replaceChildren();
  const noRestriction = result.confirmed && result.restrictions.length === 1 && result.restrictions[0] === '制限なし';
  get('restriction-card').dataset.state = !result.confirmed ? 'error' : noRestriction ? 'none' : 'restricted';
  get('restriction-scope').hidden = !result.confirmed || noRestriction;
  list.hidden = !result.confirmed || noRestriction;
  if (result.confirmed) {
    get('restriction-status').textContent = noRestriction ? '制限なし' : '以下の制限が適用されます';
    get('restriction-note').textContent = '大会ルール・共通ルールはすべてのチームに適用されます。';
    get('restriction-note').hidden = !noRestriction;
    if (!noRestriction) {
      for (const restriction of result.restrictions) {
        const item = document.createElement('li');
        item.className = `restriction-item restriction-item--${restriction.includes('禁止') ? 'ban' : 'limit'}`;
        const name = document.createElement('strong');
        name.className = 'restriction-name';
        name.textContent = restriction;
        item.append(name);
        if (restrictionDetails[restriction]) {
          const detail = document.createElement('span');
          detail.className = 'restriction-detail';
          detail.textContent = restrictionDetails[restriction];
          item.append(detail);
        }
        list.append(item);
      }
    }
  } else {
    get('restriction-status').textContent = 'ルールを読み込めませんでした';
    get('restriction-note').textContent = '原本をご確認ください。';
    get('restriction-note').hidden = false;
  }
  const restrictionAnnouncement = result.confirmed
    ? (result.restrictions.length ? result.restrictions.join('。') : '制限なし')
    : 'ルールを読み込めませんでした。原本をご確認ください';
  get('result-announcement').textContent = `${modeNames[state.size]}。Aグループ${state.b}人、Bグループ${state.c}人、その他${result.zero}人。合計ハンディポイントは${result.points}です。適用制限：${restrictionAnnouncement}。${srRuleText}。`;
}

document.querySelectorAll('input[name="mode"]').forEach((input) => {
  input.addEventListener('change', () => {
    if (!input.checked) return;
    state.size = Number(input.value);
    state.b = 0;
    state.c = 0;
    render();
    get('change-note').textContent = `${modeNames[state.size]}に変更しました。人数を0人にリセットしました。`;
  });
});

get('reset').addEventListener('click', () => {
  state.b = 0;
  state.c = 0;
  render();
  get('change-note').textContent = 'AグループとBグループの人数を0人にリセットしました。';
});

render();
