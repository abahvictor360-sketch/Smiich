# SMIICH Consults Website

Static website for SMIICH Consults (Abuja, Nigeria), built from the SMIICH consulting profile.
Pure HTML, CSS and JavaScript, no build step. Open `index.html` or deploy the folder as-is (e.g. Vercel, Netlify).

## Structure
```
index.html            Home (hero, highlights, links to every page)
about.html            About: who we are, stats, mission/vision/values, why SMIICH
services.html         Services overview + how we work + FAQs
services/*.html       One page per service (overview, what's included, specialists, FAQs)
team.html             Team profiles (click for full bio) + team profile table
clients.html          Client testimonial + client list
contact.html          Contact details, form and map
404.html              Page-not-found page
robots.txt            Search engine and AI crawler rules
sitemap.xml           List of pages for Google/Bing
llms.txt              Plain-text company summary for AI answer engines
site.webmanifest      App icon details
vercel.json           Clean URLs on Vercel (/about instead of /about.html)
assets/css/style.css  Black / red / white theme
assets/js/main.js     Team profiles, menu, animations, contact form
assets/images/        Photos and logo
```

## Adding your own photos
Drop files with these exact names into `assets/images/` and the site picks them up automatically
(replace the existing file with the same name; the current ones are photos taken from the profile deck).

| File | Where it shows | Suggested size |
|------|----------------|----------------|
| `hero.jpg` | Home page banner (right) | 1200×1200, square |
| `service-audit.jpg` | "Audit & Assurance" card | 800×500 |
| `service-tax.jpg` | "Taxation & Compliance" card | 800×500 |
| `about.jpg` | "Who We Are" cross-shaped image | 1000×1000, square |
| `why.jpg` | "Why Choose SMIICH" section | 900×1000, portrait |
| `services/audit-and-assurance.jpg` (and the other 5 in `services/`) | Top image on each service page | 1000×625 |
| `team/akogwu-chris.jpg` | Team: Akogwu Chris Akogwu | 800×840, portrait |
| `team/ameh-michael.jpg` | Team: Ameh Michael Apeh | 〃 |
| `team/ajiga-isaac.jpg` | Team: Ajiga Isaac Adah | 〃 |
| `team/okoroafor-ikechukwu.jpg` | Team: Okoroafor Ikechukwu Patrick | 〃 |
| `team/injo-rita.jpg` | Team: Injo Ngunan Rita | 〃 |
| `team/abdulmalik-mikdad.jpg` | Team: Abdulmalik Mikdad | 〃 |
| `team/aliyu-aminu.jpg` | Team: Aliyu Aminu Ibrahim | 〃 |
| `team/richard-fashipe.jpg` | Team: Richard O. Fashipe | 〃 |

## Contact form
The form opens the visitor's email app addressed to info@smiich.com.
To receive submissions directly instead, connect a form service (e.g. Formspree) in `assets/js/main.js`.

## SEO / AEO notes
- Site address used in canonical links, sitemap, robots.txt, llms.txt and structured data: `https://smiich.vercel.app`.
  If you connect a custom domain (e.g. smiich.com), replace that address in every file:
  `grep -rl "smiich.vercel.app" . | xargs sed -i 's#https://smiich.vercel.app#https://www.smiich.com#g'`
- Each page has its own title, description, canonical URL, Open Graph/Twitter tags and schema.org JSON-LD
  (ProfessionalService, WebSite, WebPage, BreadcrumbList, FAQPage, Service, Person).
- After launch: add the site to Google Search Console and Bing Webmaster Tools, submit `sitemap.xml`,
  and create a Google Business Profile with exactly the same name, address and phone number.
