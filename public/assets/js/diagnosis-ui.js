import { session, diagnose } from './troubleshooter.js?v=2';

const panel = document.getElementById('diagnosis');
const path = [];
const list = items => items.map(item => `<li>${item}</li>`).join('');

// All copy and links come from the local rule set. No free text or URL inputs.
function result(r) {
  return `
    <p class="wm-eyebrow">${r.label}</p>
    <h2 class="wm-h2" tabindex="-1">${r.protectedFirst ? 'Protect your destination chats first' : r.route}</h2>
    <p class="wm-small">${r.status}</p>
    <aside class="wm-note">${r.protect}</aside>
    <div class="wm-prose">
      <h3>What may be happening</h3><p>${r.cause} ${r.check}</p>
      <h3>What you’ll need</h3><p>${r.needs}</p>
      <h3>${r.protectedFirst ? 'Only after you’ve protected your chats and media' : 'What to do next'}</h3><ol>${list(r.steps)}</ol>
      <h3>Limits to keep in mind</h3><ul>${list(r.limits)}</ul>
      <h3>Official help and related guides</h3>
      <ul>${list(r.links.map(([href, label]) => `<a href="${href}">${label}</a>`))}</ul>
    </div>
    ${r.download ? '<p>Considering a local USB transfer with both phones? Check compatibility and back up the destination first.</p><a class="wm-btn" href="/download">Review the Windows download</a>' : ''}`;
}

function render(focus = true) {
  const { step, answers, total } = session(path);
  panel.innerHTML = `<div class="wm-stack">
    ${step ? `
      <div class="wm-step-meter"><span class="wm-eyebrow">Step ${path.length + 1} of ${total}</span>
        <progress aria-label="Questions answered" value="${path.length}" max="${total}"></progress></div>
      <h2 class="wm-h2" tabindex="-1" id="question">${step[1]}</h2>
      <div class="wm-choices" role="group" aria-labelledby="question">
        ${Object.entries(step[2]).map(([value, label]) => `<button class="wm-btn secondary" data-choice="${value}">${label}</button>`).join('')}
      </div>` : result(diagnose(answers))}
    ${path.length ? `<div class="wm-actions">
      <button class="wm-btn ghost" data-back>Back</button>
      <button class="wm-btn secondary" data-reset>Start over</button>
    </div>` : ''}
  </div>`;
  panel.hidden = false;
  if (focus) {
    const heading = panel.querySelector('h2');
    heading.focus({ preventScroll: true });
    panel.scrollIntoView({ block: 'start' });
  }
}

panel.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  if (button.hasAttribute('data-reset')) path.length = 0;
  else if (button.hasAttribute('data-back')) path.pop();
  else path.push([session(path).step[0], button.dataset.choice]);
  render();
});
render(false);
