(() => {
  const form = document.querySelector('form[name="business-inquiry"]');
  if (!form) return;
  const steps = [...form.querySelectorAll('[data-step]')];
  const next = document.getElementById('next-step'), prev = document.getElementById('prev-step'), submit = document.getElementById('submit-step');
  const status = document.getElementById('form-status'), progress = document.querySelector('.progress');
  let current = 0;
  progress.setAttribute('aria-valuemax', String(steps.length));
  const show = (n, focus = true) => {
    current = n;
    steps.forEach((s,i) => { s.hidden = i !== n; });
    document.getElementById('step-count').textContent = (n+1) + ' / ' + steps.length;
    document.getElementById('progress-fill').style.width = ((n+1)*100/steps.length) + '%';
    progress.setAttribute('aria-valuenow',String(n+1));
    prev.hidden = n === 0;
    next.hidden = n === steps.length-1;
    submit.hidden = n !== steps.length-1;
    status.textContent = '';
    if (focus) steps[n].querySelector('legend').focus({preventScroll:true});
  };
  const validate = n => {
    const fields = [...steps[n].querySelectorAll('input,select,textarea')];
    const invalid = fields.find(el => !el.checkValidity());
    if (!invalid) return true;
    if (current !== n) show(n, false);
    status.textContent = n === 0 ? '기업명, 담당자명, 연락처를 확인해 주세요.' : '개인정보 수집 및 이용 동의를 확인해 주세요.';
    invalid.reportValidity();
    invalid.focus();
    return false;
  };
  form.noValidate = true;
  next.addEventListener('click', () => { if(validate(current)) show(current+1); });
  prev.addEventListener('click', () => show(current-1));
  form.addEventListener('input', () => { status.textContent = ''; });
  form.addEventListener('change', () => { status.textContent = ''; });
  form.addEventListener('submit', event => {
    if(current<steps.length-1) { event.preventDefault(); if(validate(current)) show(current+1); return; }
    for(let i=0;i<steps.length;i++) if(!validate(i)) { event.preventDefault(); return; }
    const host = location.hostname;
    if(!['http:','https:'].includes(location.protocol)||['localhost','127.0.0.1','0.0.0.0'].includes(host)||host.endsWith('github.io')){
      event.preventDefault(); status.textContent='미리보기에서는 상담 정보가 전송되지 않으며 실제 배포 및 폼 활성화 후 이용할 수 있습니다.';
    }
  });
  const query = new URLSearchParams(location.search);
  ['utm_source','utm_medium','utm_campaign'].forEach(key => { const input=form.elements.namedItem(key); if(input) input.value=(query.get(key)||'').slice(0,120); });
  const cta=document.querySelector('.mobile-cta'),contact=document.getElementById('contact');
  if(cta&&contact&&'IntersectionObserver' in window) new IntersectionObserver(([entry])=>cta.classList.toggle('hide',entry.isIntersecting),{threshold:.05}).observe(contact);
  show(0,false);
})();
