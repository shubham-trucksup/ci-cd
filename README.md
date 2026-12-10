# CI-CD

IronPeak Fitness — a Frontend-only gym website built with Next.Js and Tailwind CSS, using dummy data and Unsplash images.

## Pages

- `/` — landing page (hero, stats, features, classes, trainers, pricing, testimonials, gallery, CTA)
- `/classes` — class list with category filter
- `/schedule` — weekly timetable
- `/trainers` — coach profiles
- `/pricing` — membership plans with monthly/yearly toggle and FAQ
- `/contact` — contact info and trial booking form

All data lives in `src/lib/data.ts`.

## Development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## CI/CD

- `Jenkinsfile` — install, lint, test, build, SonarQube scan and quality gate
- `sonar-project.properties` — SonarQube project configuration
