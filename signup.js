(function () {
  var form = document.getElementById('guide-form');
  if (!form) return;
  var input = document.getElementById('gf-email');
  var msg = document.getElementById('guide-msg');
  var btn = form.querySelector('button');
  var q = new URLSearchParams(location.search);
  var src = q.get('utm_source') || form.getAttribute('data-source') || 'site';
  var medium = q.get('utm_medium') || '';
  var tagged = location.origin + location.pathname + '?utm_source=' + encodeURIComponent(src) +
    (medium ? '&utm_medium=' + encodeURIComponent(medium) : '') + '&utm_campaign=what-we-wont-build';
  function say(html, ok) { msg.innerHTML = html; msg.className = 'guide-msg ' + (ok ? 'ok' : 'err'); }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var email = (input.value || '').trim();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { say('Enter a valid email address.', false); return; }
    btn.disabled = true; btn.textContent = 'Sending...';
    fetch('https://bwow.substack.com/api/v1/free', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: email, first_url: tagged, first_referrer: document.referrer, current_url: tagged, current_referrer: document.referrer, referral_code: '', source: 'embed' })
    }).then(function (r) {
      if (!r.ok) throw new Error('bad status');
      form.reset();
      btn.textContent = 'Check your inbox';
      say('<strong>One more step.</strong> Substack just sent you a confirmation email. Click the link in it and the guide arrives in your welcome email.', true);
    }).catch(function () {
      btn.disabled = false; btn.textContent = 'Send me the guide';
      say('That did not go through. <a href="https://bwow.substack.com/subscribe?utm_source=' + encodeURIComponent(src) + '&utm_campaign=what-we-wont-build&email=' + encodeURIComponent(email) + '">Subscribe on Substack instead</a> and the guide arrives in your welcome email.', false);
    });
  });
})();
