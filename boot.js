// Runs first, before the page paints. Kept out of index.html so the Content-Security-Policy can forbid inline scripts.
// The old github.io address forwards to the Cloudflare site
if (location.hostname.endsWith('.github.io')) location.replace('https://sshafiuddin.pages.dev' + location.pathname + location.search + location.hash);
// Saved theme and motion choice, applied before first paint
try { var t = localStorage.getItem('theme'); if (t) document.documentElement.dataset.theme = t; if (localStorage.getItem('motion') === 'off') document.documentElement.dataset.motion = 'off'; } catch (e) {}
// Hides the entrance targets until motion.js takes over; the timer shows everything if it never does
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) { document.documentElement.classList.add('js-motion'); setTimeout(function () { document.documentElement.classList.remove('js-motion'); }, 4000); }
// Preloader: first page view of a session only, never for reduced motion or paused animations. The curtain itself is CSS and lifts on time;
// this class just switches it on, and the timer clears it if motion.js never does.
try { var d = document.documentElement; if (!matchMedia('(prefers-reduced-motion: reduce)').matches && d.dataset.motion !== 'off' && !sessionStorage.getItem('pre')) { sessionStorage.setItem('pre', '1'); d.classList.add('js-pre'); setTimeout(function () { d.classList.remove('js-pre'); }, 2500); } } catch (e) {}
