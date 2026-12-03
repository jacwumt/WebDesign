(() => {
  const form = document.querySelector('#booking-form');
  if (!form) return;
  const goal = document.querySelector('#goal');
  const queryGoal = new URLSearchParams(window.location.search).get('goal');
  if ([...goal.options].some(option => option.value === queryGoal)) goal.value = queryGoal;
  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  document.querySelector('#timezone').textContent = timezone ? `Your device timezone: ${timezone.replaceAll('_', ' ')}. Confirm your appointment time in the scheduler.` : 'Confirm your local appointment time in the scheduler.';
  function updateSession() {
    const intro = form.elements.session.value === 'intro';
    document.querySelector('#session-label').textContent = `${intro ? 'First session' : 'Returning student'} · 60 minutes`;
    document.querySelector('#session-price').textContent = intro ? '$20' : '$30';
    const config = window.WIZARD_BOOKING || {};
    const url = intro ? config.introUrl : config.returningUrl;
    let valid = false;
    try { valid = new URL(url).protocol === 'https:'; } catch (_) {}
    const link = document.querySelector('#booking-link');
    link.hidden = !valid;
    document.querySelector('#booking-status').hidden = valid;
    if (valid) link.href = url; else link.removeAttribute('href');
  }
  form.addEventListener('change', updateSession);
  form.addEventListener('submit', event => event.preventDefault());
  updateSession();
})();
