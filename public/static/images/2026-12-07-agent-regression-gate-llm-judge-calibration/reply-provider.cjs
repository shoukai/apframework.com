// 固定回放：按用例取出预先写好的回复，不调用任何模型。
// 被测对象在真实项目里是候选 Agent；这里换成固定文本，是为了让评分器的行为可复现。
class ReplyFixture {
  id() {
    return 'reply-fixture';
  }

  async callApi(_prompt, context) {
    const reply = context?.vars?.reply;
    if (typeof reply !== 'string') throw new Error('missing vars.reply');
    return { output: reply };
  }
}

module.exports = ReplyFixture;
