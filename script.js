document.querySelectorAll('[data-industry]').forEach(link=>link.addEventListener('click',()=>{document.getElementById('industry').value=link.dataset.industry;}));
const cta=document.querySelector('.mobile-cta');
const contact=document.getElementById('contact');
if('IntersectionObserver' in window && cta && contact){new IntersectionObserver(([entry])=>cta.classList.toggle('hide',entry.isIntersecting),{threshold:0.05}).observe(contact);}
const form=document.querySelector('form[name="business-inquiry"]');
if(form){form.addEventListener('submit',event=>{if(location.protocol==='file:'||['localhost','127.0.0.1','0.0.0.0'].includes(location.hostname)||location.hostname.endsWith('github.io')){event.preventDefault();document.getElementById('form-status').textContent='미리보기에서는 상담 정보가 전송되지 않습니다. 실제 배포 및 폼 활성화 후 이용해 주세요.';}});}
document.querySelectorAll('.work-image img').forEach(img=>img.addEventListener('error',()=>{img.style.display='none';img.parentElement.classList.add('image-unavailable');img.parentElement.setAttribute('aria-label',img.alt);}));
