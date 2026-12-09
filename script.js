1'use strict';
(() => {
  const DURATION = 15000;
  const $ = id => document.getElementById(id);
  const questionView = $('question-view');
  const answerView = $('answer-view');
  const choices = $('choices');
  let index = 0;
  let phase = 'question';
  let phaseStart = performance.now();
  let timer;

  function render() {
    const item = QUESTIONS[index];
    $('category').textContent = item.category;
    $('counter').textContent = `${String(index + 1).padStart(2, '0')} / ${String(QUESTIONS.length).padStart(2, '0')}`;
    questionView.hidden = phase !== 'question';
    answerView.hidden = phase !== 'answer';
    if (phase === 'question') {
      $('question').textContent = item.question;
      choices.replaceChildren(...item.choices.map((choice, i) => {
        const row = document.createElement('div');
        row.className = 'choice';
        const letter = document.createElement('span');
        letter.className = 'choice-letter';
        letter.textContent = 'ABC'[i];
        const text = document.createElement('span');
        text.className = 'choice-text';
        text.textContent = choice;
        row.append(letter, text);
        return row;
      }));
    } else {
      $('answer-letter').textContent = 'ABC'[item.answer];
      $('answer-text').textContent = item.choices[item.answer];
      $('explanation').textContent = item.explanation;
    }
    phaseStart = performance.now();
    updateClock(phaseStart);
  }
  function updateClock(now) {
    const elapsed = Math.min(DURATION, Math.max(0, now - phaseStart));
    $('progress').style.width = `${elapsed / DURATION * 100}%`;
    $('remaining').textContent = `${phase === 'question' ? '正解発表まで' : '次の問題まで'} ${String(Math.ceil((DURATION - elapsed) / 1000)).padStart(2, '0')}秒`;
    if (elapsed >= DURATION) {
      if (phase === 'question') phase = 'answer';
      else { phase = 'question'; index = (index + 1) % QUESTIONS.length; }
      render();
    }
  }
  if (!Array.isArray(QUESTIONS) || QUESTIONS.length === 0) {
    document.body.textContent = '問題データを読み込めませんでした。';
    return;
  }
  render();
  timer = window.setInterval(() => updateClock(performance.now()), 100);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) { phaseStart = performance.now(); updateClock(phaseStart); }
  });
})();
