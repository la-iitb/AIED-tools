# Learning Analytics Lab website

The website of the Learning Analytics Lab, Centre for Educational Technology, IIT Bombay, with the lab's tools.

**Live site:** https://la-iitb.github.io/AIED-tools/

## Update the site

You only need a browser and write access to this repository.

1. Click what you want to change:

   | To change | Edit |
   |---|---|
   | News on the home page | [news.txt](https://github.com/la-iitb/AIED-tools/edit/main/content/news.txt) |
   | Papers | [publications.txt](https://github.com/la-iitb/AIED-tools/edit/main/content/publications.txt) |
   | Members and alumni | [people.txt](https://github.com/la-iitb/AIED-tools/edit/main/content/people.txt) |
   | Courses, projects, talks and workshops | [activities.txt](https://github.com/la-iitb/AIED-tools/edit/main/content/activities.txt) |
   | Tools: add one, or hide one | [tools.txt](https://github.com/la-iitb/AIED-tools/edit/main/content/tools.txt) |
   | Headline, research text, contact details, internships | [lab.txt](https://github.com/la-iitb/AIED-tools/edit/main/content/lab.txt) |

2. Change the text. Each file starts with instructions and an example to copy.
3. Click **Commit changes**. The site updates itself in a minute or two.

An entry looks like this. Leave a blank line between entries.

```
When: January 2027
Text: One or two sentences about what happened.
Link: https://...
```

### Photos

Upload the photo to [static/img/people](https://github.com/la-iitb/AIED-tools/upload/main/static/img/people) first. Then write its exact file name in the person's `Photo:` line. Square photos under 300 KB work best.

### If the site does not update

Open the [Actions tab](https://github.com/la-iitb/AIED-tools/actions). A red cross means there is a mistake in a file. Click it to see the file, the line and how to fix it. The live site keeps working as it was until the mistake is fixed.

## The tools

- **ITNA** is shown live from https://kcodweb.github.io/itna, so it is always the latest version.
- **Tactic Finder** is a copy in `static/tactic-finder-app.html`. To update it, replace that file with the tool's new `index.html`. It is an early version, and the licences of the code it builds on are listed in its About box.

## For developers

The site needs Node.js and no packages.

```
node build.js    # makes the site in _site/
node check.js    # checks the links inside the site
```

| Folder | What it holds |
|---|---|
| `content/` | The text of the site |
| `static/` | Images, styles, scripts and Tactic Finder, copied as they are |
| `src/` | The reader for `content/`, and the sample data drawn on the home page |
| `build.js` | The page layouts, and the text of the ITNA and Tactic Finder pages |
| `.github/workflows/` | Builds and publishes the site after every change |

GitHub Pages must be set to **GitHub Actions** under [Settings > Pages > Source](https://github.com/la-iitb/AIED-tools/settings/pages). Only the `la-iitb` account can change that. After turning it on, open [Publish site](https://github.com/la-iitb/AIED-tools/actions/workflows/publish.yml) and click **Run workflow** once.
