// Reads the content/*.txt files and reports mistakes in plain words, with the file and line.
const fs = require('fs'), path = require('path'), ROOT = path.join(__dirname, '..');
const problems = [];
const problem = (file, line, text) => problems.push({ file: 'content/' + file, line, text });

// spec: { fields: [allowed], need: [required], many: [may repeat], one: { Field: [allowed values] } }
function read(file, spec) {
  const entries = []; let cur = null;
  fs.readFileSync(path.join(ROOT, 'content', file), 'utf8').replace(/^\uFEFF/, '').split(/\r?\n/).forEach((raw, i) => {
    const line = raw.trim(), n = i + 1;
    if (!line) { cur = null; return; }
    if (line[0] === '#') return;
    const at = line.indexOf(':'), typed = at < 0 ? '' : line.slice(0, at).trim(), name = spec.fields.find(f => f.toLowerCase() === typed.toLowerCase()), value = line.slice(at + 1).trim();
    if (!name) return problem(file, n, `"${line.slice(0, 50)}" does not start with a known field. Use one of: ${spec.fields.join(', ')}. Keep long text on one line.`);
    if (!cur) entries.push(cur = { line: n, at: {} });
    if (!value) return;
    if ((spec.many || []).includes(name)) (cur[name] = cur[name] || []).push(value);
    else if (cur[name] !== undefined) problem(file, n, `This entry has two "${name}" lines. Is a blank line missing between two entries?`);
    else cur[name] = value;
    cur.at[name] = n;
  });
  for (const x of entries) {
    for (const f of spec.need || []) if (!x[f]) problem(file, x.line, `The entry starting here needs a "${f}" line.`);
    for (const [f, ok] of Object.entries(spec.one || {})) if (x[f]) { const v = ok.find(o => o.toLowerCase() === x[f].toLowerCase()); if (v) x[f] = v; else problem(file, x.at[f], `"${x[f]}" is not a valid ${f}. Use one of: ${ok.join(', ')}.`); }
    for (const f of ['Link', 'Homepage', 'Scholar', 'LinkedIn', 'Internship information', 'Internship guidelines']) if (x[f] && !/^https?:\/\/\S+$/.test(x[f]) && !(f === 'Link' && /^[\w-]+\.html(\?\S*)?$/.test(x[f]))) problem(file, x.at[f], `${f} should be a full web address starting with https://`);
    if (x.Year && !/^\d{4}$/.test(x.Year)) problem(file, x.at.Year, 'Year should be four digits, such as 2027.');
    for (const [f, dir] of [['Photo', 'static/img/people'], ['Picture', 'static/img']]) if (x[f] && !fs.readdirSync(path.join(ROOT, dir)).includes(x[f])) problem(file, x.at[f], `There is no file called "${x[f]}" in ${dir}/. Check the spelling, including capital letters and .jpg or .png.`);
  }
  return entries;
}

const GROUPS = ['Lead', 'PhD scholar', 'M.Tech student', 'Staff', 'Alumni', 'M.Tech alumni', 'Past associate', 'Past intern'];
const data = {
  lab: read('lab.txt', { fields: ['Headline', 'Introduction', 'Research', 'Topics', 'Contact', 'Email', 'LinkedIn', 'Address', 'Map position', 'Internship information', 'Internship guidelines', 'Internship email'], need: ['Headline', 'Introduction', 'Research', 'Topics', 'Contact', 'Email', 'LinkedIn', 'Address', 'Map position', 'Internship information', 'Internship guidelines', 'Internship email'], many: ['Research', 'Address', 'Internship email'] })[0],
  news: read('news.txt', { fields: ['When', 'Text', 'Link'], need: ['When', 'Text'] }),
  pubs: read('publications.txt', { fields: ['Title', 'Authors', 'Year', 'Venue', 'Link'], need: ['Title', 'Authors', 'Year'] }),
  people: read('people.txt', { fields: ['Name', 'Group', 'Note', 'Photo', 'Homepage', 'Scholar', 'LinkedIn', 'Email', 'Year', 'Topic'], need: ['Name', 'Group'], one: { Group: GROUPS } }),
  activities: read('activities.txt', { fields: ['Type', 'Title', 'Detail', 'When', 'Link'], need: ['Type', 'Title'], one: { Type: ['Course', 'Workshop', 'Project', 'Talk'] } }),
  tools: read('tools.txt', { fields: ['Name', 'Summary', 'Link', 'Picture', 'Year', 'Show'], need: ['Name', 'Summary', 'Link'], one: { Show: ['yes', 'no'] } }),
};
for (const p of data.people) if (p.Group === 'M.Tech alumni' && !p.Year) problem('people.txt', p.line, 'M.Tech alumni need a "Year" line.');
if (data.people.filter(p => p.Group === 'Lead').length !== 1) problem('people.txt', 1, 'Exactly one person should have "Group: Lead".');

if (problems.length) {
  console.error(`\nThe site was not built. Please fix ${problems.length === 1 ? 'this' : 'these ' + problems.length}:\n`);
  for (const p of problems) console.error(process.env.GITHUB_ACTIONS ? `::error file=${p.file},line=${p.line}::${p.text}` : `  ${p.file}, line ${p.line}: ${p.text}`);
  process.exit(1);
}
module.exports = data;
