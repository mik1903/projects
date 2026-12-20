(() => {
  const dialog = document.querySelector('.folio-welcome');
  const replay = document.querySelector('[data-welcome-replay]');
  if (!dialog || !dialog.showModal) return;

  const title = dialog.querySelector('#welcome-title');
  const copy = dialog.querySelector('#welcome-copy');
  const step = dialog.querySelector('[data-welcome-step]');
  const choices = dialog.querySelector('[data-welcome-choices]');
  const finish = dialog.querySelector('[data-welcome-finish]');
  const link = dialog.querySelector('[data-welcome-link]');
  const key = 'mihir-folio-welcome-v1';
  const opening = {
    title: 'Hi, I’m <em>Mihir.</em>',
    copy: 'I build mobile apps and web tools. What would you like to see first?'
  };
  const paths = {
    work: {
      title: 'From trips to <em>shop counters.</em>',
      copy: 'SplitYourTrip helps groups share expenses. UDAN brings stock, billing and invoices together for small stores.',
      url: '/work/', label: 'See projects'
    },
    experience: {
      title: 'From web to <em>mobile.</em>',
      copy: 'I worked on web development at Zerodha, then built React Native features at TopShott. I also publish Unity projects independently.',
      url: '/#experience', label: 'See experience'
    }
  };

  let opener;
  const showStep = (path) => {
    const details = paths[path];
    title.innerHTML = (details || opening).title;
    copy.textContent = (details || opening).copy;
    step.textContent = details ? 'INTRO · 2 OF 2' : 'INTRO · 1 OF 2';
    choices.hidden = !!details;
    finish.hidden = !details;
    if (details) {
      link.href = details.url;
      link.textContent = details.label;
      title.focus({ preventScroll: true });
    }
  };
  const open = (from) => {
    if (dialog.open) return;
    opener = from;
    showStep();
    dialog.showModal();
    document.documentElement.classList.add('welcome-active');
    try { sessionStorage.setItem(key, 'seen'); } catch {}
    title.focus({ preventScroll: true });
  };

  dialog.querySelectorAll('[data-welcome-path]').forEach((btn) => {
    btn.addEventListener('click', () => showStep(btn.dataset.welcomePath));
  });
  dialog.querySelectorAll('[data-welcome-close]').forEach((btn) => {
    btn.addEventListener('click', () => dialog.close());
  });
  link.addEventListener('click', (event) => {
    if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) dialog.close();
  });
  dialog.addEventListener('close', () => {
    document.documentElement.classList.remove('welcome-active');
    if (opener) opener.focus({ preventScroll: true });
    else if (!location.hash) document.querySelector('.skip-link')?.focus({ preventScroll: true });
  });
  replay.hidden = false;
  replay.addEventListener('click', () => open(replay));
  let seen = false;
  try { seen = sessionStorage.getItem(key) === 'seen'; } catch {}
  if (!seen && !location.hash) open();
})();
