'use strict';
(() => {
  const DURATION = 15000;
  const DAILY_COUNT = 10;
  // JST calendar day, anchored to 2026-12-09; 30-day cycle.
  function japanDayNumber() {
    const parts = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Tokyo', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date());
    const v = Object.fromEntries(parts.map(p => [p.type, p.value]));
    return Math.floor(Date.UTC(Number(v.year), Number(v.month)-1, Number(v.day)) / 86400000);
  }
  const anchor = Math.floor(Date.UTC(2026, 11, 9) / 86400000);
  let dayNumber = japanDayNumber();
  function todayQuestions() {
    const dayIndex = ((dayNumber - anchor) % 30 + 30) % 30;
    return QUESTIONS.slice(dayIndex * DAILY_COUNT, (dayIndex + 1) * DAILY_COUNT);
  }
  let dailyQuestions = todayQuestions();
  const $ = id => document.getElementById(id);
  const questionView = $('question-view');
  const answerView = $('answer-view');
  const choices = $('choices');
  let index = 0;
  let phase = 'question';
  let phaseStart = performance.now();
  let timer;

  function render() {
    const item = dailyQuestions[index];
    $('category').textContent = item.category;
    $('counter').textContent = `${String(index + 1).padStart(2, '0')} / ${String(dailyQuestions.length).padStart(2, '0')}`;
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
    const newDay = japanDayNumber();
    if (newDay !== dayNumber) {
      dayNumber = newDay;
      dailyQuestions = todayQuestions();
      index = 0;
      phase = 'question';
      render();
      return;
    }
    const elapsed = Math.min(DURATION, Math.max(0, now - phaseStart));
    $('progress').style.width = `${elapsed / DURATION * 100}%`;
    $('remaining').textContent = `${phase === 'question' ? '正解発表まで' : '次の問題まで'} ${String(Math.ceil((DURATION - elapsed) / 1000)).padStart(2, '0')}秒`;
    if (elapsed >= DURATION) {
      if (phase === 'question') phase = 'answer';
      else { phase = 'question'; index = (index + 1) % dailyQuestions.length; }
      render();
    }
  }
  if (!Array.isArray(QUESTIONS) || QUESTIONS.length < 300) {
    document.body.textContent = '問題データを読み込めませんでした。';
    return;
  }
  render();
  timer = window.setInterval(() => updateClock(performance.now()), 100);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) { phaseStart = performance.now(); updateClock(phaseStart); }
  });
})();
