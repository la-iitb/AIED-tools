// Turns content/, src/ and static/ into the finished site in _site/. Run: node build.js
const fs = require('fs'), path = require('path');
const { lab, news, pubs, people, activities, tools } = require('./src/content.js'), hero = require('./src/hero.json');
const NAME = 'Learning Analytics Lab', OUT = path.join(__dirname, '_site'), ITNA_APP = 'https://kcodweb.github.io/itna/app/index.html', TACTIC_APP = 'tactic-finder-app.html';
const shown = tools.filter(t => t.Show !== 'no'), has = page => shown.some(t => t.Link === page), TF = has('tactic-finder.html'), IT = has('itna.html');
fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT);
const e = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const a = (href, text) => `<a href="${e(href)}">${text}</a>`;
const each = (list, f) => list.map(f).join('\n');

const NAV = [['index.html', 'Home'], ['tools.html', 'Tools'], ['publications.html', 'Publications'], ['people.html', 'People'], ['activities.html', 'Activities'], ['contact.html', 'Contact']];
const brand = `<a class="brand" href="index.html"><img src="img/iitb.png" alt="" width="44" height="44"><span>${NAME}<small>Centre for Educational Technology, IIT Bombay</small></span></a>`;

function page(file, title, desc, body, current) {
  const nav = each(NAV, ([h, t]) => `<a href="${h}"${h === (current || file) ? ' aria-current="page"' : ''}>${t}</a>`);
  fs.writeFileSync(path.join(OUT, file), `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${file === 'index.html' ? NAME + ', IIT Bombay' : e(title) + ' | ' + NAME + ', IIT Bombay'}</title>
<meta name="description" content="${e(desc)}">
<link rel="icon" href="img/iitb.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anek+Latin:wght@400;500;600&display=swap">
<link rel="stylesheet" href="style.css">
<script>document.documentElement.className='js'</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="top"><div class="in">${brand}<button class="menu" aria-expanded="false" aria-controls="nav">Menu</button><nav id="nav" aria-label="Main">${nav}</nav></div></header>
<main id="main">
${body}
</main>
<footer><div class="in">${brand}
<ul>${each(lab.Address, l => `<li>${e(l)}</li>`)}</ul>
<ul><li>${a('mailto:' + lab.Email, lab.Email)}</li><li>${a(lab.LinkedIn, 'LinkedIn')}</li><li>${a('https://www.et.iitb.ac.in/', 'Centre for Educational Technology')}</li></ul></div></footer>
<script src="site.js"></script>
</body>
</html>
`);
}
const title = (h, p) => `<div class="in title"><h1>${h}</h1>${p ? `<p class="big soft">${p}</p>` : ''}</div>`;
const linked = (x, text) => x.Link ? a(x.Link, e(text)) : e(text);
const paper = p => `<li><h3>${linked(p, p.Title)}</h3><p>${e(p.Authors)}</p>${p.Venue ? `<p>${e(p.Venue)}</p>` : ''}</li>`;

/* ---------- Tool descriptions, shared by the home and tools pages ---------- */
const toolCards = each(shown.filter(t => t.Picture), t => `<article class="tool"><div><h3>${e(t.Name)}</h3><p class="big">${e(t.Summary)}</p><div class="row"><a class="btn" href="${e(t.Link)}">Open ${e(t.Name)}</a></div></div>
<a class="shot" href="${e(t.Link)}"><img src="img/${e(t.Picture)}" alt="Example of ${e(t.Name)} in use" loading="lazy"></a></article>`);
const paperTools = shown.filter(t => !t.Picture);

/* ---------- Home ---------- */
const spell = (id, [t, s, f]) => `<i style="flex:${(f - s).toFixed(1)} 1 0;background:var(--c${t})" data-t="${id}, ${Math.round(s)} to ${Math.round(f)} min\n${e(hero.tactics[t])}"></i>`;
page('index.html', '', 'The Learning Analytics Lab at IIT Bombay studies learning data with AI and builds tools that help teachers and researchers understand how learning happens.', `
<section class="hero"><div class="in"><h1>${e(lab.Headline)}</h1>
<div><p class="big">${e(lab.Introduction)}</p><div class="row"><a class="btn" href="tools.html">Try our tools</a><a class="btn line" href="publications.html">Read our papers</a></div></div></div>
<figure class="weave"><div class="rows" role="img" aria-label="Sixteen made-up learners’ two-hour sessions, one row each, coloured by the learning tactic used at each moment.">
${each(hero.learners, l => `<div class="r">${l.spells.map(s => spell(l.id, s)).join('')}</div>`)}
</div><div class="axis" aria-hidden="true"><span>0 min</span><span style="left:25%">30</span><span style="left:50%">60</span><span style="left:75%">90</span><span>120 min</span></div>
<figcaption class="in">${hero.tactics.map((t, i) => `<span><b style="background:var(--c${i})"></b>${e(t)}</span>`).join('')}<p>Each row is one learner’s two-hour reading and writing session, coloured by learning tactic. Made-up sample data${TF ? ` from ${a('tactic-finder.html', 'Tactic Finder')}` : ''}.</p></figcaption></figure></section>

<section class="band"><div class="in two"><h2>What we research</h2><div class="stackp">${each(lab.Research, t => `<p class="big">${e(t)}</p>`)}</div></div>
<div class="in"><p class="topics">${e(lab.Topics)}</p></div></section>

${toolCards ? `<section class="band fill"><div class="in"><div class="head"><h2>Tools you can use now</h2>${a('tools.html', 'All tools')}</div>${toolCards}</div></section>` : ''}

<section class="band" style="padding-top:clamp(48px,6.5vw,92px)"><div class="in two"><div><h2>News</h2><p style="margin-top:14px">${a(lab.LinkedIn, 'Follow the lab on LinkedIn')}</p></div><ul class="news">${each(news.slice(0, 5), n => `<li><span class="when">${e(n.When)}</span><p>${linked(n, n.Text)}</p></li>`)}</ul></div></section>

<section class="photo"><img src="img/team.jpg" width="1422" height="1067" alt="Lab members together under a tree on the IIT Bombay campus" loading="lazy"></section>
<section class="band fill join"><div class="in two"><h2>Work with us</h2><div class="stackp"><p class="big">We are engineers, educators, scientists, managers and designers. To apply for an internship, read the guidelines and send us an email.</p><div class="row"><a class="btn" href="contact.html#internships">How to apply</a><a class="btn line" href="people.html">Meet the team</a></div></div></div></section>`);

/* ---------- Tools ---------- */
page('tools.html', 'Tools', 'Free tools from the lab for studying how learning unfolds.', `${title('Tools', 'Free tools for studying how learning unfolds. They run in your browser, so your data file stays on your device.')}
<section class="band"><div class="in">${toolCards}</div></section>
${IT && TF ? `<section class="band fill"><div class="in two"><h2>Use them together</h2><div class="stackp"><p class="big">Both tools read the same file: one row per event, with a learner, a behaviour and a start time.</p><p class="big">Find tactics first, then use “Open in ITNA” in Tactic Finder’s export menu. The file it saves treats each tactic as a behaviour, so ITNA can show how long tactics last and which follows which.</p></div></div></section>` : ''}
${paperTools.length ? `<section class="band" style="padding-top:clamp(48px,6.5vw,92px)"><div class="in"><h2 style="margin-bottom:26px">Also from the lab’s papers</h2><ul class="list">${each(paperTools, t => `<li><div><h3>${e(t.Name)}</h3><p>${e(t.Summary)}</p></div><p class="r">${a(t.Link, t.Year ? `Paper, ${t.Year}` : 'Paper')}</p></li>`)}</ul></div></section>` : ''}`);

const frame = (src, name, note) => `<section class="in wide live"><p class="note">${note}</p><div class="frame"><iframe src="${src}?sample" title="${name}" allow="clipboard-write"></iframe></div></section>`;
if (IT) page('itna.html', 'ITNA', 'ITNA (Integrated Temporal Network Analysis) shows how long, when and what came next in one figure.', `
<div class="in title"><h1>ITNA</h1><p class="big soft">Integrated Temporal Network Analysis turns a coded log of what learners did into one figure.</p><div class="row" style="margin-top:22px"><a class="btn" href="${ITNA_APP}">Open full screen</a><a class="btn line" href="https://kcodweb.github.io/itna/manual/index.html">Read the manual</a><a class="btn line" href="https://kcodweb.github.io/itna/manual/insights.html">Insights guide</a></div></div>
${frame(ITNA_APP, 'ITNA tool', 'The tool is live below, with sample data from 30 synthetic learners. Choose “New file” to use your own.')}
<section class="band" style="padding-top:clamp(48px,6.5vw,92px)"><div class="in"><h2 style="margin-bottom:28px">How to read the figure</h2><dl class="names">
<dt>Disc</dt><dd>How long. A bigger disc means more time in that behaviour.</dd><dt>Ring</dt><dd>When. It runs like a clock from the top, and longer bars mean more time in that part of the session.</dd><dt>Arrow</dt><dd>What came next. An arrow from A to B means B followed A.</dd><dt>Swells</dt><dd>When it followed. Arrows swell at the times the link happened, from violet (early) to amber (late).</dd></dl></div></section>
<section class="band"><div class="in two"><h2>Good to know</h2><div class="stackp"><p>Your file is read in the browser and is never uploaded. The optional AI reading sends a summary of the figure to a model you choose, never raw rows or learner IDs.</p><p>The figure is descriptive. It runs no significance tests, so treat differences as questions to follow up.</p><p>ITNA is open source under the MIT licence. ${a('https://github.com/kcodweb/itna', 'See the code on GitHub')}.</p><p class="cite">Bansal, K., &amp; Rajendran, R. (2026). <i>ITNA: Integrated Temporal Network Analysis</i> [Computer software]. Zenodo. ${a('https://doi.org/10.5281/zenodo.24771437', 'https://doi.org/10.5281/zenodo.24771437')}</p></div></div></section>`, 'tools.html');

if (TF) page('tactic-finder.html', 'Tactic Finder', 'Tactic Finder shows when each learner changes learning tactic, and which tactics learners share.', `
<div class="in title"><h1>Tactic Finder</h1><p class="big soft">See when each learner changes learning tactic, and which tactics learners share. This is an early version.</p><div class="row" style="margin-top:22px"><a class="btn" href="${TACTIC_APP}">Open full screen</a><a class="btn line" href="${TACTIC_APP}?sample">Open with the sample</a></div></div>
${frame(TACTIC_APP, 'Tactic Finder tool', 'The tool is live below, with 16 made-up learners loaded. Press “Find tactics” to run it.')}
<section class="band" style="padding-top:clamp(48px,6.5vw,92px)"><div class="in"><h2 style="margin-bottom:28px">How it works</h2><ol class="steps" style="padding:0;list-style:none">
<li style="--c:var(--c0)"><h3>Find the changes</h3><p>Each learner’s timeline is split where the pattern of behaviour changes, using a method called TICC.</p></li>
<li style="--c:var(--c1)"><h3>Find shared tactics</h3><p>K-Means groups the pieces from all learners by their mix of behaviours, what follows what, and how long they last.</p></li>
<li style="--c:var(--c2)"><h3>Check the result</h3><p>The tool scores how repeatable the grouping is, and compares the changes with fixed windows of 5, 7, 10 and 15 minutes.</p></li></ol></div></section>
<section class="band"><div class="in two"><h2>Good to know</h2><div class="stackp"><p>Your file is read in the browser and is never uploaded. It needs a learner, a behaviour and a start time for each event. ITNA files work as they are.</p><p>It works best with at least 100 events per learner and about 4 to 12 different behaviours.</p><p>Tactics are patterns the method found, so their names are yours to give. Try several settings before drawing conclusions.</p><p class="cite">Method: Hallac, D., Vare, S., Boyd, S., &amp; Leskovec, J. (2017). Toeplitz inverse covariance-based clustering of multivariate time series data. <i>KDD ’17</i>, 215–223.</p></div></div></section>`, 'tools.html');

/* ---------- Publications ---------- */
const years = [...new Set(pubs.map(p => p.Year))].sort((x, y) => y - x);
page('publications.html', 'Publications', 'Papers from the Learning Analytics Lab, IIT Bombay, from 2019 to today.', `${title('Publications', `${pubs.length} papers since ${years[years.length - 1]}.`)}
<section class="band"><div class="in"><div class="find"><input id="q" type="search" placeholder="Search title, author or venue" aria-label="Search publications"><div class="years">${each(years, y => a('#y' + y, y))}</div></div><p id="count" class="soft" role="status"></p>
${each(years, y => `<section class="year" id="y${y}"><h2>${y}</h2><ul class="pubs">${each(pubs.filter(p => p.Year === y), paper)}</ul></section>`)}</div></section>`);

/* ---------- People ---------- */
const links = p => `<div class="links">${[['Homepage', 'Homepage'], ['Scholar', 'Scholar'], ['LinkedIn', 'LinkedIn'], ['Email', 'Email']].filter(k => p[k[0]]).map(k => `<a href="${e((k[0] === 'Email' ? 'mailto:' : '') + p[k[0]])}" aria-label="${e(k[1] + ', ' + p.Name)}">${k[1]}</a>`).join('')}</div>`;
const initials = n => n.replace(/^(Dr|Prof)\.?\s+/i, '').split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase();
const photo = (p, lazy) => p.Photo ? `<img src="img/people/${e(p.Photo)}" alt="" width="440" height="440"${lazy}>` : `<div class="nophoto" aria-hidden="true">${e(initials(p.Name))}</div>`;
const card = p => `<li>${photo(p, ' loading="lazy"')}<h3>${e(p.Name)}</h3>${p.Note ? `<p class="soft">${e(p.Note)}</p>` : ''}${links(p)}</li>`;
const group = g => people.filter(p => p.Group === g), lead = group('Lead')[0];
const who = p => `<li>${p.Homepage ? a(p.Homepage, e(p.Name)) : e(p.Name)}${p.Topic ? `<br><span class="soft">${e(p.Topic)}</span>` : p.Note && p.Group !== 'Staff' ? ` (${e(p.Note)})` : ''}</li>`;
const part = (h, list, html) => list.length ? `<section class="sec"><h2>${h}</h2>${html(list)}</section>` : '';
const cards = list => `<ul class="people">${each(list, card)}</ul>`, flow = list => `<ul class="flow">${list.map(who).join('')}</ul>`;
const table = (list, key) => `<dl class="names">${each([...new Set(list.map(key))], k => `<dt>${e(k)}</dt><dd><ul>${list.filter(p => key(p) === k).map(who).join('')}</ul></dd>`)}</dl>`;
page('people.html', 'People', 'The faculty, research scholars, students and alumni of the Learning Analytics Lab, IIT Bombay.', `${title('People', 'We are an interdisciplinary team from engineering, education, sciences, management and design.')}
<section class="band"><div class="in">
<section class="sec lead">${photo(lead, '')}<div><h2>${e(lead.Name)}</h2><p class="big">${e(lead.Note || '')}<br>Indian Institute of Technology Bombay</p>${links(lead)}</div></section>
${part('Ph.D. scholars', group('PhD scholar'), cards)}
${part('Students and staff', [...group('M.Tech student'), ...group('Staff')], l => table(l, p => p.Group === 'Staff' ? p.Note || 'Staff' : 'M.Tech students'))}
${part('Doctoral and postdoctoral alumni', group('Alumni'), cards)}
${part('M.Tech alumni', group('M.Tech alumni').sort((x, y) => y.Year - x.Year), l => table(l, p => p.Year))}
${part('Past research associates', group('Past associate'), flow)}
${part('Past research interns', group('Past intern'), flow)}
</div></section><section class="photo"><img src="img/team-outing.jpg" width="1400" height="1052" alt="Lab members on an outing" loading="lazy"></section>`);

/* ---------- Activities ---------- */
const type = t => activities.filter(x => x.Type === t);
const rows = list => `<ul class="list">${each(list, x => `<li><div><h3>${linked(x, x.Title)}</h3>${x.Detail ? `<small>${e(x.Detail)}</small>` : ''}</div>${x.When ? `<p class="r">${e(x.When)}</p>` : ''}</li>`)}</ul>`;
page('activities.html', 'Activities', 'Courses, funded projects, talks and workshops by the Learning Analytics Lab, IIT Bombay.', `${title('Activities', 'What we teach, the projects we run, and where we have shared our work.')}
<section class="band"><div class="in">
${part('Courses', type('Course'), rows)}
${part('Workshops and short courses', type('Workshop'), rows)}
${part('Funded projects', type('Project'), rows)}
${part('Talks and outreach', type('Talk'), l => `<ul class="news">${each(l, t => `<li><span class="when">${e(t.When || '')}</span><p>${linked(t, t.Title)}</p></li>`)}</ul>`)}
</div></section>`);

/* ---------- Contact ---------- */
const pin = encodeURIComponent(lab['Map position']);
page('contact.html', 'Contact', 'How to reach the Learning Analytics Lab at IIT Bombay, and how to apply for an internship.', `${title('Contact')}
<section class="band"><div class="in two"><dl class="key"><dt>Lead</dt><dd>${e(lab.Contact)}</dd><dt>Email</dt><dd>${a('mailto:' + lab.Email, lab.Email)}</dd><dt>Visit</dt><dd>${lab.Address.map(e).join('<br>')}<br>${a('https://www.google.com/maps/search/?api=1&query=' + pin, 'Open in Google Maps')}</dd><dt>Follow</dt><dd>${a(lab.LinkedIn, 'LinkedIn')}</dd></dl>
<iframe class="map" src="https://www.google.com/maps?q=${pin}&amp;z=17&amp;output=embed" title="Map of the lab’s area on the IIT Bombay campus"></iframe></div></section>
<section class="band fill join" id="internships"><div class="in two"><h2>Internships</h2><div class="stackp"><p class="big">Read the ${a(lab['Internship information'], 'internship information')} and the ${a(lab['Internship guidelines'], 'guidelines on how to apply and get started')}. Then email ${lab['Internship email'].map(m => a('mailto:' + m, m)).join(' or ')} to say you are interested.</p><p class="big">We look at your skills and availability, and write back if there is an opening.</p></div></div></section>`);

/* ---------- Static files ---------- */
fs.cpSync(path.join(__dirname, 'static'), OUT, { recursive: true });
if (!TF) for (const f of [TACTIC_APP, 'img/tactic-finder.png']) fs.rmSync(path.join(OUT, f), { force: true });
console.log('Built', fs.readdirSync(OUT).filter(f => f.endsWith('.html')).length, 'pages in _site/');
