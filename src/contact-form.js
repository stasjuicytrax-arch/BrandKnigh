(() => {
  'use strict';
  const dialog = document.getElementById('bk-inquiry-dialog');
  const opener = document.getElementById('bk-open-inquiry');
  if (!dialog || !opener) return;
  const form = dialog.querySelector('.bk-inquiry-form');
  const status = dialog.querySelector('.bk-inquiry-status');
  const success = dialog.querySelector('.bk-inquiry-success');
  const send = dialog.querySelector('.bk-inquiry-send');
  const sendText = send.querySelector('span');
  const verify = dialog.querySelector('.bk-inquiry-verification');
  const endpoint = form.dataset.endpoint || '';
  const sitekey = form.dataset.sitekey || '';
  let busy = false, token = '', widget = null, loading = null, openerFocus = null;
  let needsRefresh = false;

  function setStatus(message = '', state = '') {
    status.textContent = message;
    status.dataset.state = state;
    if (state === 'error' || state === 'verification') {
      const email = document.createElement('a');
      email.href = 'mailto:info@brandknight.ru';
      email.textContent = 'info@brandknight.ru';
      status.append(' Можно написать на ', email, '.');
      if (dialog.open) status.scrollIntoView({block:'nearest'});
    }
  }
  function verificationFailed() {
    token = '';
    needsRefresh = true;
    if (!busy && status.dataset.state !== 'error') {
      setStatus('Проверка от спама недоступна. Попробуйте ещё раз.', 'verification');
    }
  }
  function resetVerify() {
    token = '';
    needsRefresh = false;
    if (widget !== null && window.turnstile) {
      try { window.turnstile.reset(widget); } catch (_) { widget = null; }
    }
  }
  function loadTurnstile() {
    if (window.turnstile) return Promise.resolve();
    if (loading) return loading;
    loading = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      script.async = true;
      script.onload = () => window.turnstile ? resolve() : script.onerror();
      script.onerror = () => { loading = null; script.remove(); reject(new Error('Проверка недоступна')); };
      document.head.appendChild(script);
    });
    return loading;
  }
  async function prepareVerification() {
    if (!sitekey || widget !== null) return;
    try {
      await loadTurnstile();
      if (widget !== null || !dialog.open) return;
      widget = window.turnstile.render(verify, {
        sitekey, language: 'ru', theme: 'dark', size: form.clientWidth < 300 ? 'compact' : 'flexible', appearance: 'interaction-only', action: 'project_inquiry',
        callback(value) {
          token = value;
          needsRefresh = false;
          if (!busy && ['verification','waiting'].includes(status.dataset.state)) setStatus();
        },
        'expired-callback'() { token = ''; needsRefresh = true; },
        'timeout-callback': verificationFailed,
        'error-callback': verificationFailed
      });
    } catch (_) { verificationFailed(); }
  }
  function openInquiry() {
    if (dialog.open) return;
    openerFocus = document.activeElement;
    success.hidden = true;
    form.hidden = false;
    setStatus();
    dialog.showModal();
    dialog.scrollTop = 0;
    if (window.matchMedia('(min-width: 621px)').matches) form.elements.name.focus({preventScroll:true});
    if (needsRefresh) resetVerify();
    if (sitekey) prepareVerification();
  }
  function closeInquiry() { if (!busy && dialog.open) dialog.close(); }
  opener.addEventListener('click', openInquiry);
  dialog.querySelectorAll('[data-bk-close]').forEach(button => button.addEventListener('click', closeInquiry));
  dialog.addEventListener('cancel', event => { if (busy) event.preventDefault(); });
  dialog.addEventListener('close', () => { if (openerFocus && openerFocus.isConnected) openerFocus.focus({preventScroll:true}); });
  dialog.addEventListener('click', event => { if (event.target === dialog) closeInquiry(); });
  if (new URLSearchParams(location.search).get('inquiry') === '1') openInquiry();

  for (const field of [form.elements.name, form.elements.message]) {
    field.addEventListener('input', () => field.setCustomValidity(''));
  }
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (busy || !form.reportValidity()) return;
    for (const field of [form.elements.name, form.elements.message]) {
      if (field.value.trim().length < field.minLength) {
        field.setCustomValidity(field === form.elements.name ? 'Введите имя из двух или более символов.' : 'Опишите задачу хотя бы в 10 символах.');
        field.reportValidity();
        return;
      }
    }
    if (!endpoint || !sitekey) { setStatus('Форма временно недоступна.', 'error'); return; }
    if (!token) {
      setStatus('Дождитесь проверки от спама и отправьте заявку ещё раз.', 'waiting');
      status.scrollIntoView({block:'nearest'});
      if (needsRefresh) resetVerify();
      await prepareVerification();
      return;
    }
    const data = Object.fromEntries(new FormData(form));
    busy = true;
    send.disabled = true;
    sendText.textContent = 'Отправляем…';
    setStatus();
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch(endpoint, {method:'POST', headers:{'Content-Type':'application/json'},
        body: JSON.stringify({name:String(data.name||'').trim(),email:String(data.email||'').trim(),message:String(data.message||'').trim(),website:String(data.website||''),token}),
        signal:controller.signal, credentials:'omit', cache:'no-store'});
      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.ok) {
        const errors = {
          400: 'Проверьте имя, адрес почты и описание проекта.',
          403: 'Проверка от спама не пройдена. Попробуйте ещё раз.',
          413: 'Сократите сообщение и попробуйте ещё раз.',
          429: 'Слишком много попыток. Попробуйте чуть позже.'
        };
        setStatus(errors[response.status] || 'Не удалось отправить заявку. Попробуйте ещё раз.', 'error');
        return;
      }
      form.reset();
      setStatus();
      form.hidden = true;
      success.hidden = false;
      success.querySelector('h3').focus();
    } catch (error) {
      setStatus(error.name === 'AbortError' ? 'Сервер не ответил вовремя. Не удалось подтвердить отправку.' : 'Не удалось подтвердить отправку. Проверьте подключение к интернету.', 'error');
    } finally {
      clearTimeout(timer);
      busy = false;
      send.disabled = false;
      sendText.textContent = 'Отправить заявку';
      resetVerify();
    }
  });
})();
