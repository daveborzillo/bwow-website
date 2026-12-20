(function () {
  var form = document.getElementById('guide-form');
  if (!form) return;
  var input = document.getElementById('gf-email');
  var msg = document.getElementById('guide-msg');
  var btn = form.querySelector('button');
  var sink = document.getElementById('guide-sink');
  var q = new URLSearchParams(location.search);
  var src = q.get('utm_source') || form.getAttribute('data-source') || 'site';
  var medium = q.get('utm_medium') || '';
  var tagged = location.origin + location.pathname + '?utm_source=' + encodeURIComponent(src) +
    (medium ? '&utm_medium=' + encodeURIComponent(medium) : '') + '&utm_campaign=what-we-wont-build';
  input.name = 'email';
  var extra = { first_url: tagged, first_referrer: document.referrer, current_url: tagged, current_referrer: document.referrer, referral_code: '', source: 'embed' };
  Object.keys(extra).forEach(function (k) {
    var h = document.createElement('input');
    h.type = 'hidden'; h.name = k; h.value = extra[k];
    form.appendChild(h);
  });
  function say(html, ok) { msg.innerHTML = html; msg.className = 'guide-msg ' + (ok ? 'ok' : 'err'); }
  var sent = false;
  form.addEventListener('submit', function (e) {
    var email = (input.value || '').trim();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { e.preventDefault(); say('Enter a valid email address.', false); return; }
    sent = true;
    btn.disabled = true; btn.textContent = 'Sending...';
  });
  sink.addEventListener('load', function () {
    if (!sent) return;
    form.reset();
    btn.textContent = 'Check your inbox';
    say('<strong>One more step.</strong> Substack just sent you a confirmation email. Click the link in it and the guide arrives in your welcome email. Nothing yet? <a href="https://bwow.substack.com/subscribe?utm_source=' + encodeURIComponent(src) + '&utm_campaign=what-we-wont-build">Subscribe on Substack instead</a>.', true);
  });
})();
