(function () {
  var menu = document.querySelector('.menu'), nav = document.getElementById('nav');
  menu.addEventListener('click', function () { menu.setAttribute('aria-expanded', nav.classList.toggle('open')); });

  // Home: name the tactic under the pointer
  var rows = document.querySelector('.weave .rows');
  if (rows) {
    var tip = document.createElement('div'); tip.id = 'tip'; tip.hidden = true; document.body.appendChild(tip);
    rows.addEventListener('pointermove', function (ev) {
      var t = ev.target.dataset.t; tip.hidden = !t; if (!t) return;
      tip.textContent = t;
      tip.style.left = Math.min(ev.clientX + 14, innerWidth - tip.offsetWidth - 10) + 'px'; tip.style.top = ev.clientY + 18 + 'px';
    });
    rows.addEventListener('pointerleave', function () { tip.hidden = true; });
  }

  // Publications: search
  var q = document.getElementById('q');
  if (q) {
    var years = [].slice.call(document.querySelectorAll('.year')), count = document.getElementById('count');
    var find = function () {
      var words = q.value.toLowerCase().split(/\s+/).filter(Boolean), n = 0;
      years.forEach(function (y) {
        var seen = 0;
        [].forEach.call(y.querySelectorAll('li'), function (li) {
          var text = (y.id.slice(1) + ' ' + li.textContent).toLowerCase(), ok = words.every(function (w) { return text.indexOf(w) >= 0; });
          li.hidden = !ok; if (ok) seen++;
        });
        y.hidden = !seen; n += seen;
      });
      count.textContent = !words.length ? '' : n ? n + (n === 1 ? ' paper' : ' papers') + ' found' : 'No papers match. Try a surname or a single word.';
    };
    q.value = new URLSearchParams(location.search).get('q') || ''; q.addEventListener('input', find); find();
  }
})();
