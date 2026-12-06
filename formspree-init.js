// Queues the contact form setup, then loads vendor/formspree-ajax.min.js only when the form is about to be seen
// (it blocks the main thread for a few hundred ms, and nobody needs it at the top of the page).
// Without it the form still posts to Formspree normally (see form-action in _headers).
window.formspree = window.formspree || function () {
  (formspree.q = formspree.q || []).push(arguments);
};
formspree('initForm', { formElement: '#contact-form', formId: 'mrernorw' });
(() => {
  const form = document.getElementById('contact-form');
  let done = false;
  const load = () => {
    if (done) return;
    done = true;
    const s = document.createElement('script');
    s.src = 'vendor/formspree-ajax.min.js';
    document.head.appendChild(s);
  };
  if (!form || !('IntersectionObserver' in window)) return load();
  new IntersectionObserver((e, o) => { if (e.some((x) => x.isIntersecting)) { load(); o.disconnect(); } }, { rootMargin: '800px' }).observe(form);
  form.addEventListener('focusin', load, { once: true });
})();
