(() => {
  const form = document.querySelector('form[name="business-inquiry"]');
  if (!form) return;
  const status = document.getElementById('form-status');

  // Preserve existing Netlify Forms field names for Sheets and email workflows.
  const query = new URLSearchParams(location.search);
  ['utm_source', 'utm_medium', 'utm_campaign'].forEach(key => {
    const input = form.elements.namedItem(key);
    if (input) input.value = (query.get(key) || '').slice(0, 120);
  });

  form.addEventListener('input', () => { status.textContent = ''; });
  form.addEventListener('change', () => { status.textContent = ''; });
  form.addEventListener('submit', event => {
    const required = [...form.querySelectorAll('[required]')];
    const invalid = required.find(el => !el.checkValidity());
    if (invalid) {
      event.preventDefault();
      status.textContent = '기업명, 담당자명, 연락처 및 개인정보 동의를 확인해 주세요.';
      invalid.reportValidity();
      invalid.focus();
      return;
    }
    const host = location.hostname;
    if (!['http:', 'https:'].includes(location.protocol) ||
        ['localhost', '127.0.0.1', '0.0.0.0'].includes(host) ||
        host.endsWith('github.io')) {
      event.preventDefault();
      status.textContent = '미리보기에서는 상담 정보가 전송되지 않습니다. 실제 Netlify 배포 사이트에서 이용해 주세요.';
    }
  });

  const cta = document.querySelector('.mobile-cta');
  const contact = document.getElementById('contact');
  if (cta && contact && 'IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => cta.classList.toggle('hide', entry.isIntersecting), {threshold: .05}).observe(contact);
  }
})();
