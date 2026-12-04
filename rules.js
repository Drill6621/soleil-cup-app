import { ruleData } from './rule-data.js';

export const RULE_STATUS = ruleData.confirmed ? 'confirmed' : 'pending';

export function evaluateTeam(size, b, c) {
  if (![2, 3, 4].includes(size)) throw new RangeError('定員は2・3・4人から選択してください。');
  if (![b, c].every(Number.isInteger) || b < 0 || c < 0 || b + c > size) {
    throw new RangeError('人数の合計は定員以内の整数にしてください。');
  }
  const entry = ruleData.cases[`${size}:${b}:${c}`];
  const confirmed = ruleData.confirmed === true &&
    typeof ruleData.source === 'string' && ruleData.source.trim().length > 0 &&
    Array.isArray(entry?.restrictions) && entry.restrictions.length > 0 &&
    entry.restrictions.every(text => typeof text === 'string' && text.trim());
  return {
    size, b, c, zero: size - b - c, points: 2 * b + c,
    confirmed,
    restrictions: confirmed ? [...entry.restrictions] : [],
  };
}

export function allTeams() {
  const teams = [];
  for (const size of [2, 3, 4]) {
    for (let b = 0; b <= size; b++) {
      for (let c = 0; c <= size - b; c++) teams.push(evaluateTeam(size, b, c));
    }
  }
  return teams;
}
