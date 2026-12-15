const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

const distance = $('#distance');
const openShare = $('#openShare');

function formatDuration(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = Math.round(seconds % 60);
  return `${mins}分${String(secs).padStart(2, '0')}秒`;
}

function updateCalculator() {
  const km = Number(distance.value);
  const share = Number(openShare.value) / 100;
  const theoretical = km * 48;
  const estimate = theoretical * share;
  const mins = Math.floor(estimate / 60);
  const secs = Math.round(estimate % 60);
  $('#distanceOut').textContent = `${km} km`;
  $('#openShareOut').textContent = `${Math.round(share * 100)}%`;
  $('#lossMinutes').textContent = mins;
  $('#lossSeconds').textContent = String(secs).padStart(2, '0');
  $('#maxLoss').textContent = formatDuration(theoretical);
  $('#calcExplain').textContent = `${km}公里行程中，假設${(km * share).toFixed(1)}公里原本可穩定維持50 km/h。`;
  $('#comparisonFill').style.width = `${Math.max(2, share * 100)}%`;
}

distance.addEventListener('input', updateCalculator);
openShare.addEventListener('input', updateCalculator);
updateCalculator();

const dotGrid = $('#dotGrid');
const dotClasses = [
  ...Array(44).fill('under'),
  ...Array(13).fill('over'),
  ...Array(3).fill('flat')
];
dotClasses.forEach((type, index) => {
  const dot = document.createElement('span');
  dot.className = `journey-dot ${type}`;
  dot.style.transitionDelay = `${index * 12}ms`;
  dotGrid.appendChild(dot);
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('visible');
    if (entry.target.classList.contains('distribution')) {
      $$('.journey-dot', entry.target).forEach(dot => dot.classList.add('show'));
    }
    revealObserver.unobserve(entry.target);
  });
}, { threshold: 0.14 });

$$('.reveal').forEach(el => revealObserver.observe(el));

const stoppingRoad = $('#stoppingRoad');
const stopCar = $('#stopCar');
const brakeTrace = $('#brakeTrace');
const motionStatus = $('#motionStatus');
const motionStatusWrap = motionStatus.parentElement;
let carAnimation;
let traceAnimation;
let motionTimers = [];

function setMotionStatus(text, state = '') {
  motionStatus.textContent = text;
  motionStatusWrap.classList.toggle('is-braking', state === 'braking');
  motionStatusWrap.classList.toggle('is-stopped', state === 'stopped');
}

function clearMotion() {
  carAnimation?.cancel();
  traceAnimation?.cancel();
  motionTimers.forEach(clearTimeout);
  motionTimers = [];
}

function playStoppingAnimation() {
  clearMotion();
  const fast = stoppingRoad.dataset.speed === '50';
  const brakePoint = $('#brakePoint').offsetLeft;
  const stopPoint = $('#stopPoint').offsetLeft;
  const carHalf = stopCar.offsetWidth / 2;
  const approachEnd = Math.max(0, brakePoint - carHalf);
  const stopAt = Math.max(approachEnd, stopPoint - carHalf);
  const approachDuration = 1150;
  const brakingDuration = fast ? 2050 : 1450;

  stopCar.style.left = '-70px';
  brakeTrace.style.width = '0px';
  setMotionStatus(`${fast ? '50' : '30'} km/h：車輛穩定駛入`);

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    stopCar.style.left = `${stopAt}px`;
    brakeTrace.style.width = `${Math.max(0, stopPoint - brakePoint)}px`;
    setMotionStatus(`完全停止｜距離 ${fast ? '26' : '13'} 公尺`, 'stopped');
    return;
  }

  carAnimation = stopCar.animate([
    { left: '-70px', offset: 0, easing: 'linear' },
    { left: `${approachEnd}px`, offset: approachDuration / (approachDuration + brakingDuration), easing: 'cubic-bezier(.08,.72,.2,1)' },
    { left: `${stopAt}px`, offset: 1 }
  ], {
    duration: approachDuration + brakingDuration,
    fill: 'forwards'
  });

  traceAnimation = brakeTrace.animate([
    { width: '0px' },
    { width: `${Math.max(0, stopPoint - brakePoint)}px` }
  ], {
    delay: approachDuration,
    duration: brakingDuration,
    easing: 'cubic-bezier(.08,.72,.2,1)',
    fill: 'forwards'
  });

  motionTimers.push(setTimeout(() => setMotionStatus('通過煞車點，開始減速滑行', 'braking'), approachDuration));
  motionTimers.push(setTimeout(() => setMotionStatus(`完全停止｜距離 ${fast ? '26' : '13'} 公尺`, 'stopped'), approachDuration + brakingDuration));
}

function selectSpeed(speed) {
  const fast = speed === '50';
  $$('.speed-button').forEach(btn => {
    const selected = btn.dataset.speed === speed;
    btn.classList.toggle('active', selected);
    btn.setAttribute('aria-pressed', String(selected));
  });
  stoppingRoad.dataset.speed = speed;
  $('#stopDistance').textContent = fast ? '26' : '13';
  requestAnimationFrame(playStoppingAnimation);
}

$$('.speed-button').forEach(button => {
  button.addEventListener('click', () => selectSpeed(button.dataset.speed));
});

$('#replayBrake').addEventListener('click', playStoppingAnimation);

const stoppingObserver = new IntersectionObserver((entries, observer) => {
  if (!entries.some(entry => entry.isIntersecting)) return;
  playStoppingAnimation();
  observer.disconnect();
}, { threshold: .45 });
stoppingObserver.observe($('.stopping-stage'));

$$('.case-button').forEach(button => {
  button.addEventListener('click', () => {
    $$('.case-button').forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    const filter = button.dataset.filter;
    $$('.case-card').forEach(card => {
      const visible = filter === 'all' || card.dataset.tags.split(' ').includes(filter);
      card.classList.toggle('hide', !visible);
    });
  });
});

function updateProgress() {
  const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
  const scrollRange = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  $('#progressBar').style.width = `${scrollRange ? (scrollTop / scrollRange) * 100 : 0}%`;
}

const sections = $$('[data-nav]');
const navLinks = $$('.topbar nav a');
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const key = entry.target.dataset.nav;
    navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${key}`));
  });
}, { rootMargin: '-35% 0px -55% 0px' });
sections.forEach(section => sectionObserver.observe(section));

window.addEventListener('scroll', updateProgress, { passive: true });
updateProgress();
