# SMIICH Consults — Website

Static website for SMIICH Consults (Abuja, Nigeria), built from the SMIICH consulting profile.
Pure HTML, CSS and JavaScript — no build step. Open `index.html` or deploy the folder as-is (e.g. Vercel, Netlify).

## Structure
```
index.html            Page content
assets/css/style.css  Black / red / white theme
assets/js/main.js     Team profiles, menu, animations, contact form
assets/images/        Photos and logo
```

## Adding your own photos
Drop files with these exact names into `assets/images/` — the site picks them up automatically
(until then it falls back to the photos taken from the profile deck).

| File | Where it shows | Suggested size |
|------|----------------|----------------|
| `hero.jpg` | Main banner (right) | 1200×1200, square |
| `service-audit.jpg` | "Audit & Assurance" card | 800×500 |
| `service-tax.jpg` | "Taxation & Compliance" card | 800×500 |
| `about.jpg` | "Who We Are" cross-shaped image | 1000×1000, square |
| `why.jpg` | "Why Choose SMIICH" section | 900×1000, portrait |
| `team/akogwu-chris.jpg` | Team: Akogwu Chris Akogwu | 800×840, portrait |
| `team/ameh-michael.jpg` | Team: Ameh Michael Apeh | 〃 |
| `team/ajiga-isaac.jpg` | Team: Ajiga Isaac Adah | 〃 |
| `team/okoroafor-ikechukwu.jpg` | Team: Okoroafor Ikechukwu Patrick | 〃 |
| `team/injo-rita.jpg` | Team: Injo Ngunan Rita | 〃 |
| `team/abdulmalik-mikdad.jpg` | Team: Abdulmalik Mikdad | 〃 |
| `team/aliyu-aminu.jpg` | Team: Aliyu Aminu Ibrahim | 〃 |
| `team/richard-fashipe.jpg` | Team: Richard O. Fashipe | 〃 |

## Contact form
The form opens the visitor's email app addressed to smiichconsult@gmail.com.
To receive submissions directly instead, connect a form service (e.g. Formspree) in `assets/js/main.js`.
