/* HulmeHeights buy option for mockup pages (/m/<slug>/) and AI plan pages (/p/<slug>/, the 30-day pilot).
   Shows nothing on the first screen. Once the visitor scrolls past it, a small bar offers "Message Haydon" and "See options".
   Prices come from the buy function (settings.pricing). Choosing a package creates their agreement and sends them to their
   client portal to sign and pay by card or bank transfer. Pages that aren't a lead's mockup show nothing. */
(function () {
  var m = location.pathname.match(/^\/(m|p)\/([a-z0-9-]+)\/?/); if (!m || /^_/.test(m[2])) return;
  var isPlan = m[1] === 'p', slug = m[2], API = 'https://idytdivcsiezvigaihyo.supabase.co/functions/v1/buy', t0 = Date.now(), D = null, pick = isPlan ? 'pilot' : 'complete';
  fetch(API + (isPlan ? '?plan=' : '?slug=') + encodeURIComponent(slug)).then(function (r) { return r.json(); }).then(function (d) { if (d && d.show) { D = d; build(); } }).catch(function () {});
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var gbp = function (n) { n = Number(n); return '£' + (n % 1 ? n.toFixed(2) : n.toLocaleString('en-GB')); };
  function build() {
    if (!document.querySelector('link[href="/m/_fonts/fonts.css"]')) { var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = '/m/_fonts/fonts.css'; document.head.appendChild(l); }
    var host = document.createElement('div'); host.id = 'hh-buy'; document.body.appendChild(host);
    var R = host.attachShadow({ mode: 'open' }), $ = function (id) { return R.getElementById(id); };
    var ready = D.ready && D.packages && D.packages.length;
    var mail = D.contact ? 'mailto:' + D.contact + '?subject=' + encodeURIComponent('Website for ' + D.business) : null;
    R.innerHTML = '<style>' +
      ':host{all:initial}*{box-sizing:border-box}p,h3,ul{margin:0}' +
      '.w{--o:#e8600a;--fg:#f0efe9;--dim:#a3a39b;font-family:Inter,system-ui,-apple-system,sans-serif;-webkit-font-smoothing:antialiased;color:var(--fg)}' +
      '.bar{position:fixed;left:50%;bottom:14px;transform:translate(-50%,0);z-index:2147483000;display:flex;align-items:center;gap:6px;padding:6px 6px 6px 16px;background:rgba(17,17,17,.92);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);border-radius:99px;box-shadow:0 10px 30px rgba(0,0,0,.3);font-size:14px;white-space:nowrap;transition:transform .5s cubic-bezier(.2,.7,.2,1),opacity .5s}' +
      '.bar.off{transform:translate(-50%,160%);opacity:0;pointer-events:none}.bar span{color:var(--dim);margin-right:6px}.bar span b{color:var(--fg);font-weight:600}' +
      '.bar a,.bar button{display:inline-flex;align-items:center;border:0;border-radius:99px;min-height:40px;padding:0 15px;font:600 13.5px Inter,system-ui,sans-serif;cursor:pointer;background:#262626;color:var(--fg);text-decoration:none}' +
      '.bar .m{background:var(--o);color:#fff}@media (max-width:420px){.bar span{display:none}.bar{padding:6px}}' +
      '.ov{position:fixed;inset:0;z-index:2147483001;background:rgba(0,0,0,.55);display:flex;align-items:flex-end;justify-content:center}.ov[hidden]{display:none}' +
      '.sh{width:min(720px,100%);max-height:94vh;overflow:auto;background:#111;border-radius:22px 22px 0 0;padding:24px}@media (min-width:760px){.ov{align-items:center}.sh{border-radius:22px;padding:30px}}' +
      '.top{display:flex;justify-content:space-between;align-items:center;margin-bottom:18px}.lg{font:400 22px "Bebas Neue",Impact,sans-serif;letter-spacing:.04em}.lg i{color:var(--o);font-style:normal}' +
      '.x{width:40px;height:40px;border-radius:50%;border:1px solid #2a2a2a;background:none;color:var(--fg);font-size:17px;cursor:pointer}' +
      'h3{font-size:24px;line-height:1.2;font-weight:600;margin-bottom:6px}.sub{color:var(--dim);font-size:15px;margin-bottom:20px;line-height:1.5}' +
      '.pk{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:12px;margin-bottom:16px}' +
      '.c{text-align:left;border:1px solid #2a2a2a;border-radius:16px;padding:18px;background:#0c0c0c;cursor:pointer;color:var(--fg);font:inherit}.c.on{border-color:var(--o);background:rgba(232,96,10,.07)}' +
      '.c .n{font-size:12px;font-weight:500;letter-spacing:.12em;text-transform:uppercase;color:var(--o);margin-bottom:6px}.c .pr{font:400 44px/1 "Bebas Neue",Impact,sans-serif}.c .th{color:var(--dim);font-size:13.5px;margin:4px 0 12px;line-height:1.45}' +
      '.c ul{list-style:none;padding:0;display:grid;gap:7px;font-size:14px;color:#d8d8d0}.c li{display:flex;gap:9px}.c li:before{content:"";flex:none;width:6px;height:6px;margin-top:7px;border-radius:50%;background:var(--o)}' +
      '.go{width:100%;min-height:54px;border:0;border-radius:99px;background:var(--o);color:#fff;font:600 16px Inter,system-ui,sans-serif;cursor:pointer}.go:disabled{opacity:.6;cursor:wait}' +
      '.alt{display:block;text-align:center;margin-top:12px;font-size:14px;color:var(--fg)}.fine{font-size:12.5px;color:#8a8a82;text-align:center;margin-top:12px;line-height:1.5}' +
      'label{display:grid;gap:6px;font-size:13.5px;font-weight:600;margin-bottom:12px}input{width:100%;background:#0b0b0b;border:1px solid #2a2a2a;border-radius:10px;padding:13px;font:16px Inter,system-ui,sans-serif;color:var(--fg)}input:focus{outline:none;border-color:var(--o)}' +
      '.two{display:grid;grid-template-columns:1fr 1fr;gap:0 12px}@media (max-width:520px){.two{grid-template-columns:1fr}}' +
      '.sum{display:flex;justify-content:space-between;gap:12px;font-size:14.5px;padding:10px 0;border-top:1px solid #222}.sum span{color:var(--dim)}.sum.l{border-bottom:1px solid #222;margin-bottom:16px}' +
      '.err{color:#ff8a7a;font-size:14px;min-height:20px;margin-bottom:8px}.hp{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}' +
      ':focus-visible{outline:2px solid var(--o);outline-offset:2px}' +
      '</style><div class="w"><div class="bar off" id="bar"><span><b>Like it?</b> It can be yours</span>' +
      (mail ? '<a href="' + esc(mail) + '" id="msg">Message Haydon</a>' : '') +
      (ready ? '<button class="m" id="opt" type="button">See options</button>' : '') +
      '</div><div class="ov" id="ov" hidden role="dialog" aria-modal="true" aria-label="Make this website yours"><div class="sh" id="sh"></div></div></div>';
    if (isPlan) {
      // AI plan pages: no floating bar; the page's own buttons open the pilot checkout or email Haydon
      document.querySelectorAll('[data-hh-call]').forEach(function (a) { if (mail) a.setAttribute('href', mail); });
      document.querySelectorAll('[data-hh-pilot]').forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); if (ready) open(2); else if (mail) location.href = mail; }); });
      $('bar').remove();
    }
    if (!mail && !ready) return;
    var top = '<div class="top"><span class="lg">HULME<i>HEIGHTS</i></span><button class="x" type="button" data-x aria-label="Close">✕</button></div>';
    var P = function () { return D.packages.filter(function (p) { return p.id === pick; })[0] || D.packages[0]; };
    function step1() {
      var h = top + '<h3>Make this website yours</h3><p class="sub">The design made for ' + esc(D.business) + ', finished with your own logo, photos and wording, and live within 7 days. Pick what you need.</p><div class="pk">';
      D.packages.forEach(function (p) {
        h += '<button type="button" class="c' + (p.id === pick ? ' on' : '') + '" data-p="' + p.id + '"><p class="n">' + esc(p.name) + (p.best ? ' · best value' : '') + '</p><p class="pr">' + gbp(p.build) + '</p><p class="th">then ' + gbp(p.monthly) + ' a month, and everything is looked after</p><ul>' +
          p.lines.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></button>';
      });
      var p = P();
      h += '</div><button class="go" type="button" data-go="2">Continue with ' + esc(p.name) + '</button>' + (mail ? '<a class="alt" href="' + esc(mail) + '">Rather talk first? Message Haydon</a>' : '') +
        '<p class="fine">Fixed price, paid once, no VAT. The monthly plan starts when your site goes live and can be cancelled with 30 days\' notice.</p>';
      return h;
    }
    function step2() {
      var p = P();
      var sums = p.id === 'pilot'
        ? '<div class="sum"><span>30-day pilot, today</span><b>' + gbp(p.pilot) + '</b></div><div class="sum l"><span>If you go ahead with the full build</span><b>credited in full</b></div>'
        : '<div class="sum"><span>Website build, today</span><b>' + gbp(p.build) + '</b></div><div class="sum l"><span>Monthly plan, from when it goes live</span><b>' + gbp(p.monthly) + '</b></div>';
      return top + '<h3>' + esc(p.name) + ': your details</h3><p class="sub">These go on your agreement and invoices. Next you\'ll read and sign a short agreement, then pay by card or bank transfer.</p>' +
        '<form id="f" novalidate><div class="two"><label>Your name<input name="name" autocomplete="name" placeholder="First and last name"></label><label>Mobile<input name="phone" type="tel" autocomplete="tel" inputmode="tel"></label></div>' +
        '<label>Email<input name="email" type="email" autocomplete="email"></label>' +
        '<label>Business name, as it should appear on invoices<input name="legal" autocomplete="organization" value="' + esc(D.business) + '"></label>' +
        '<label>Business address<input name="address" autocomplete="street-address" placeholder="Street, town, postcode"></label>' +
        '<div class="hp" aria-hidden="true"><input name="website_url" tabindex="-1" autocomplete="off"></div>' +
        sums +
        '<p class="err" id="er" role="alert"></p><button class="go" id="sb" type="submit">Continue to agreement and payment</button></form><p class="fine">Payments are taken securely through Square, or by bank transfer.</p>';
    }
    function open(n) { $('sh').innerHTML = n === 2 ? step2() : step1(); $('ov').hidden = false; var x = R.querySelector('[data-x]'); if (x) x.focus(); if (n === 2) $('f').onsubmit = submit; }
    function submit(e) {
      e.preventDefault(); var f = $('f'), v = function (k) { return (f.elements[k].value || '').trim(); }, b = $('sb');
      if (!/\s/.test(v('name'))) { $('er').textContent = 'Please add your first and last name.'; return; }
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v('email'))) { $('er').textContent = 'Please check your email address.'; return; }
      if (v('address').length < 8) { $('er').textContent = 'Please add your business address.'; return; }
      $('er').textContent = ''; b.disabled = true; b.textContent = 'Setting up your agreement…';
      fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ slug: isPlan ? undefined : slug, plan: isPlan ? slug : undefined, package: pick, name: v('name'), phone: v('phone'), email: v('email'), legal: v('legal'), address: v('address'), website_url: v('website_url'), elapsed: Date.now() - t0 }) })
        .then(function (r) { return r.json().then(function (d) { if (!r.ok) throw d; return d; }); })
        .then(function (d) { try { window.va && window.va('event', { name: 'mockup_buy', data: { package: pick } }); } catch (x) {} if (d.portal) location.href = d.portal; else { $('ov').hidden = true; } })
        .catch(function (x) { $('er').textContent = (x && x.error) || 'Something went wrong. Please try again.'; b.disabled = false; b.textContent = 'Continue to agreement and payment'; });
    }
    R.addEventListener('click', function (e) {
      var t = e.target.closest('[data-x],[data-p],[data-go],#opt'); if (!t) { if (e.target === $('ov')) $('ov').hidden = true; return; }
      if (t.id === 'opt') { open(1); try { window.va && window.va('event', { name: 'mockup_options' }); } catch (x) {} }
      else if (t.hasAttribute('data-x')) $('ov').hidden = true;
      else if (t.dataset.p) { pick = t.dataset.p; open(1); }
      else open(+t.dataset.go);
    });
    R.addEventListener('keydown', function (e) { if (e.key === 'Escape') $('ov').hidden = true; });
    if (isPlan) return;
    var shown = false; function chk() { if (!shown && (D.ad || scrollY > innerHeight * 0.9)) { shown = true; $('bar').classList.remove('off'); } }
    addEventListener('scroll', chk, { passive: true }); chk();
  }
})();
