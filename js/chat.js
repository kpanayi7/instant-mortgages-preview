// IM Assistant — scripted demo chat. Guidance only, never advice.
document.addEventListener('DOMContentLoaded', function () {
  var fab = document.querySelector('.chat-fab');
  var box = document.querySelector('.chat-box');
  if (!fab || !box) return;
  var log = box.querySelector('.chat-log');
  var opts = box.querySelector('.chat-opts');

  var FLOWS = {
    start: {
      msg: "Hello! I'm the IM Assistant. I can point you in the right direction — though for advice you'd always speak to one of our qualified advisers. What brings you here today?",
      options: [
        ['first', "I'm buying my first home"],
        ['remo', 'My fixed rate is ending'],
        ['btl', "I'm a landlord / investing"],
        ['prot', 'Protecting my family / income']
      ]
    },
    first: {
      msg: "Exciting! First-time buyers are a big part of what we do — schemes, smaller deposits, the lot. A good place to start is our instant calculator on the homepage, or our first-time buyer guide. When you're ready, an adviser will search the whole market for you.",
      options: [
        ['call', 'Book a free callback'],
        ['ftb-page', 'Read the first-time buyer guide'],
        ['start', 'Something else']
      ]
    },
    remo: {
      msg: "Good timing — we'd usually start looking around 6 months before your current deal ends, so you can lock in a rate early and still switch if things improve. An adviser can compare your lender's offer against the whole market.",
      options: [
        ['call', 'Book a free callback'],
        ['remo-page', 'How remortgaging works'],
        ['start', 'Something else']
      ]
    },
    btl: {
      msg: "We arrange buy-to-let mortgages for first-time and portfolio landlords, and can look at landlords insurance too. Lending is usually based on the rent the property can achieve as well as your circumstances.",
      options: [
        ['call', 'Book a free callback'],
        ['btl-page', 'Buy-to-let details'],
        ['start', 'Something else']
      ]
    },
    prot: {
      msg: "Sensible thinking. We advise on life insurance, critical illness cover and income protection — and we'll only recommend what actually fits your situation and budget.",
      options: [
        ['call', 'Book a free callback'],
        ['prot-page', 'Protection options'],
        ['start', 'Something else']
      ]
    },
    call: {
      msg: "Lovely — call us on 0208 498 9222 (Mon–Fri, 9am–5:30pm), or leave your details on the contact page and we'll ring you back. There's no charge and no obligation for an initial chat.",
      options: [
        ['contact-page', 'Go to contact page'],
        ['start', 'Ask something else']
      ]
    }
  };
  var LINKS = {
    'ftb-page': 'first-time-buyer-mortgages.html',
    'remo-page': 'remortgage-mortgages.html',
    'btl-page': 'buy-let-mortgages.html',
    'prot-page': 'protection.html',
    'contact-page': 'contact.html'
  };

  function add(cls, text) {
    var d = document.createElement('div');
    d.className = 'msg ' + cls;
    d.textContent = text;
    log.appendChild(d);
    log.scrollTop = log.scrollHeight;
  }
  function show(key) {
    var flow = FLOWS[key];
    if (!flow) return;
    add('bot', flow.msg);
    opts.replaceChildren();
    flow.options.forEach(function (o) {
      var b = document.createElement('button');
      b.textContent = o[1];
      b.addEventListener('click', function () {
        if (LINKS[o[0]]) { window.location.href = LINKS[o[0]]; return; }
        add('me', o[1]);
        setTimeout(function () { show(o[0]); }, 350);
      });
      opts.appendChild(b);
    });
  }
  var started = false;
  fab.addEventListener('click', function () {
    box.classList.toggle('open');
    if (!started) { started = true; show('start'); }
  });
});
