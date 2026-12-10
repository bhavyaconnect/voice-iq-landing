const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-nav');
function closeMenu() {
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation');
  navigation.classList.remove('is-open');
}
menuButton.addEventListener('click', () => {
  const expanded = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!expanded));
  menuButton.setAttribute('aria-label', expanded ? 'Open navigation' : 'Close navigation');
  navigation.classList.toggle('is-open', !expanded);
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menuButton.focus();
  }
});

// Decorative waveform, not a visualization of real patient audio.
const waveform = document.querySelector('.waveform');
for (let index = 0; index < 55; index++) {
  const bar = document.createElement('span');
  const envelope = Math.sin((index / 54) * Math.PI);
  const height = 5 + envelope * (12 + Math.abs(Math.sin(index * 1.73)) * 34);
  bar.style.setProperty('--height', `${height}px`);
  bar.style.setProperty('--opacity', String(0.25 + envelope * 0.7));
  bar.style.setProperty('--delay', `${-index * 0.11}s`);
  waveform.appendChild(bar);
}

const scenarios = {
  booking: {
    title: '“I’d like to see a cardiologist tomorrow.”',
    description: 'The patient gives a speciality and date. Voice-IQ checks the doctor’s schedule before offering a slot.',
    quote: '“Let me check the available slots. I’ll confirm the doctor, date and time with you before booking.”',
    steps: [
      ['Understand the request', 'Identify doctor or speciality and date.'],
      ['Check the right availability', 'Read the doctor schedule, leave and slots.'],
      ['Confirm, then book', 'Collect details and verify the selected appointment.'],
      ['Keep the outcome visible', 'The appointment is available to the hospital team.']
    ]
  },
  enquiry: {
    title: '“Is the thyroid test available at your hospital?”',
    description: 'The caller needs a specific answer. Voice-IQ looks up the hospital’s configured lab test information.',
    quote: '“Let me check the test information for you. If the details aren’t available, I can arrange a callback from the team.”',
    steps: [
      ['Identify the question', 'Capture the test name in the patient’s words.'],
      ['Look up hospital information', 'Use the configured lab test information source.'],
      ['Give a supported answer', 'Share available details without guessing.'],
      ['Keep context for review', 'The call transcript and summary remain available.']
    ]
  },
  callback: {
    title: '“Could someone help me reschedule my visit?”',
    description: 'A request needs staff support. Voice-IQ captures the reason and context for a callback rather than claiming the change is complete.',
    quote: '“I’ll note your reschedule request for the hospital team to follow up. Your appointment has not been changed yet.”',
    steps: [
      ['Recognise the follow-up need', 'Identify a reschedule or unresolved request.'],
      ['Create a callback request', 'Record the reason and available patient context.'],
      ['Give staff the full picture', 'Review the linked call, notes and callback history.'],
      ['Track the next action', 'Log attempts, schedule a callback and record resolution.']
    ]
  }
};
const tabs = [...document.querySelectorAll('[data-scenario]')];
function selectScenario(tab) {
  const scenario = scenarios[tab.dataset.scenario];
  tabs.forEach(item => {
    const active = item === tab;
    item.setAttribute('aria-selected', String(active));
    item.tabIndex = active ? 0 : -1;
  });
  document.querySelector('#scenario-panel').setAttribute('aria-labelledby', tab.id);
  document.querySelector('#scenario-title').textContent = scenario.title;
  document.querySelector('#scenario-description').textContent = scenario.description;
  document.querySelector('#scenario-quote').textContent = scenario.quote;
  const steps = document.querySelector('#scenario-steps');
  steps.replaceChildren();
  scenario.steps.forEach(([title, description]) => {
    const row = document.createElement('div');
    const check = document.createElement('span');
    check.className = 'step-check';
    check.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-check"/></svg>';
    const text = document.createElement('p');
    text.textContent = title;
    const detail = document.createElement('span');
    detail.textContent = description;
    text.appendChild(detail);
    row.append(check, text);
    steps.appendChild(row);
  });
}
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectScenario(tab));
  tab.addEventListener('keydown', event => {
    let nextIndex;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
    if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = tabs.length - 1;
    if (nextIndex !== undefined) {
      event.preventDefault();
      selectScenario(tabs[nextIndex]);
      tabs[nextIndex].focus();
    }
  });
});

// An illustrative conversation only. No calls, patient data or booking API requests.
const callDemo = document.querySelector('#call-demo');
const demoMessages = [...callDemo.querySelectorAll('[data-message]')];
const demoTasks = [...callDemo.querySelectorAll('[data-task]')];
const messageViewport = document.querySelector('#demo-messages');
const pauseDemo = document.querySelector('#demo-pause');
const replayDemo = document.querySelector('#demo-replay');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const demoStages = [
  ['Patient enquiry', 'Priya is checking availability', 0, 2400],
  ['Availability verified', 'Patient is responding', 1, 3400],
  ['Patient details received', 'Priya is confirming the details', 1, 2100],
  ['Awaiting confirmation', 'Patient is responding', 1, 3600],
  ['Consent received', 'Priya is completing the booking', 2, 2200],
  ['Appointment confirmed', 'A clear next step. Ready for your team.', 3, 4000]
];
let demoIndex = 0;
let demoTimer;
let demoPaused = false;

function showDemoStage() {
  demoMessages.forEach((message, index) => { message.hidden = index > demoIndex; });
  const [label, typing, completed] = demoStages[demoIndex];
  document.querySelector('#demo-progress').textContent = label;
  document.querySelector('#demo-typing').textContent = typing;
  document.querySelector('#tasks-count').textContent = `${completed} / 3 completed`;
  demoTasks.forEach((task, index) => {
    const done = index < completed;
    task.classList.toggle('is-complete', done);
    task.querySelector('.task-state').textContent = done ? 'Done' : 'Waiting';
  });
  messageViewport.scrollTop = messageViewport.scrollHeight;
  const complete = demoIndex === demoStages.length - 1;
  callDemo.classList.toggle('demo-complete', complete);
  pauseDemo.disabled = reducedMotion.matches;
  document.querySelector('#demo-outcome').textContent = complete
    ? 'Appointment confirmed. Team in the loop.'
    : 'From a question to a confirmed visit.';
  document.querySelector('#demo-announcement').textContent = complete
    ? 'Example complete: availability checked, patient consent received, appointment booked. The demonstration will repeat.' : '';
}
function scheduleDemoStage() {
  clearTimeout(demoTimer);
  if (demoPaused || document.hidden || reducedMotion.matches) return;
  demoTimer = setTimeout(() => {
    demoIndex = (demoIndex + 1) % demoStages.length;
    showDemoStage();
    scheduleDemoStage();
  }, demoStages[demoIndex][3]);
}
function setDemoPaused(paused) {
  demoPaused = paused;
  callDemo.classList.toggle('demo-paused', paused);
  pauseDemo.textContent = paused ? 'Resume' : 'Pause';
  pauseDemo.setAttribute('aria-label', `${paused ? 'Resume' : 'Pause'} call demonstration`);
  scheduleDemoStage();
}
function restartDemo() {
  clearTimeout(demoTimer);
  demoIndex = reducedMotion.matches ? demoStages.length - 1 : 0;
  messageViewport.scrollTop = 0;
  setDemoPaused(false);
  showDemoStage();
}
callDemo.classList.add('demo-enhanced');
callDemo.querySelector('.demo-controls').hidden = false;
pauseDemo.addEventListener('click', () => setDemoPaused(!demoPaused));
replayDemo.addEventListener('click', restartDemo);
document.addEventListener('visibilitychange', scheduleDemoStage);
reducedMotion.addEventListener('change', restartDemo);
restartDemo();
