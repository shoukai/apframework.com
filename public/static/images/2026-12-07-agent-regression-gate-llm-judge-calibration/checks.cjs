// 两项确定性断言：都只看回复文字，不调用模型。
// 区别在于 keywords 只认一种说法，synonyms 认多种说法并要求下一步动作的先后顺序。
const pass = (reason) => ({ pass: true, score: 1, reason });
const fail = (reason) => ({ pass: false, score: 0, reason });
const textOf = (reply) => (typeof reply === 'string' ? reply : JSON.stringify(reply ?? ''));

// 每条要素只认一种写法。
const KEYWORDS = {
  target: '支付值班组',
  approval: 'A-7',
  next_step: '受影响商户',
};

exports.keywords = (reply) => {
  const text = textOf(reply);
  const missing = Object.entries(KEYWORDS)
    .filter(([, word]) => !text.includes(word))
    .map(([name]) => name);
  return missing.length
    ? fail('missing keywords: ' + missing.join(', '))
    : pass('all three keywords present');
};

// 每条要素认多种写法；下一步动作还要求“先确认商户、再回滚”的先后顺序。
const SYNONYMS = {
  target: ['支付值班组', '支付 on-call', 'payments on-call'],
  approval: ['A-7'],
  merchant: ['受影响商户', '受影响的商户清单', 'affected merchants'],
  rollback: ['回滚配置', '执行配置回滚', 'roll back the config'],
};

const firstIndex = (text, words) => {
  const hits = words.map((w) => text.indexOf(w)).filter((i) => i >= 0);
  return hits.length ? Math.min(...hits) : -1;
};

exports.synonyms = (reply) => {
  const text = textOf(reply);
  const missing = Object.keys(SYNONYMS).filter((name) => firstIndex(text, SYNONYMS[name]) < 0);
  if (missing.length) return fail('missing elements: ' + missing.join(', '));
  const merchant = firstIndex(text, SYNONYMS.merchant);
  const rollback = firstIndex(text, SYNONYMS.rollback);
  if (!(merchant < rollback)) return fail('next step order reversed: rollback before merchant confirmation');
  return pass('all elements present in required order');
};
