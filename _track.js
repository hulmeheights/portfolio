/* HulmeHeights ad tracking + request form helper.
   1. Remembers where a visitor came from (utm_source, utm_campaign, gclid / click ids) for the session.
   2. hhSubmit(form, kind) sends the form to the ad-request function and fires conversion events.
   Ad platform IDs go in HH_ADS below once the ad accounts exist (Google Ads conversion ID/label, ChatGPT ads pixel). */
var HH_ADS = { google: null /* e.g. {id:'AW-123', label:'abc'} */, openai: null };
(function () {
  try {
    var q = new URLSearchParams(location.search), s = JSON.parse(sessionStorage.getItem('hh_src') || '{}');
    var click = q.get('gclid') || q.get('gbraid') || q.get('wbraid') || q.get('oai_click_id') || q.get('click_id');
    if (q.get('utm_source') || click) {
      s = { source: q.get('utm_source') || (q.get('gclid') ? 'google' : 'ad'), campaign: q.get('utm_campaign') || '', click_id: click || '', landing: location.pathname };
      sessionStorage.setItem('hh_src', JSON.stringify(s));
    }
    if (!s.landing) { s.landing = location.pathname; s.source = s.source || (document.referrer ? new URL(document.referrer).hostname : 'direct'); sessionStorage.setItem('hh_src', JSON.stringify(s)); }
  } catch (e) {}
  if (HH_ADS.google) { var g = document.createElement('script'); g.async = true; g.src = 'https://www.googletagmanager.com/gtag/js?id=' + HH_ADS.google.id; document.head.appendChild(g);
    window.dataLayer = window.dataLayer || []; window.gtag = function () { dataLayer.push(arguments); }; gtag('js', new Date()); gtag('config', HH_ADS.google.id); }
})();
var hhStart = Date.now();
async function hhSubmit(form, kind, collect) {
  var src = {}; try { src = JSON.parse(sessionStorage.getItem('hh_src') || '{}'); } catch (e) {}
  var body = Object.assign({ kind: kind, elapsed: Date.now() - hhStart }, src, collect(form));
  var r = await fetch('https://idytdivcsiezvigaihyo.supabase.co/functions/v1/ad-request', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  var d = await r.json().catch(function () { return { error: 'No connection. Please try again.' }; });
  if (!r.ok) throw d;
  try { window.va && window.va('event', { name: kind === 'ai' ? 'ai_enquiry' : kind === 'ai_plan' ? 'ai_plan_request' : 'mockup_request' }); } catch (e) {}
  try { if (HH_ADS.google && window.gtag) gtag('event', 'conversion', { send_to: HH_ADS.google.id + '/' + HH_ADS.google.label }); } catch (e) {}
  return d;
}
