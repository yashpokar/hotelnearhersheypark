# Comfort Inn & Suites Hershey-Harrisburg

Marketing landing page for the Comfort Inn & Suites Hershey-Harrisburg, built with
[Create React App](https://create-react-app.dev/) + TypeScript.

This is a faithful rebuild of `hotelnearhersheypark.com` as a component-based React app.
Unlike the original (a single ~1.2 MB HTML file with every image base64-inlined), here the
images live as real cacheable files under `public/images/` and the markup is split into
section components.

## Project structure

```
public/
  index.html        # SEO meta, Google Fonts, JSON-LD (Hotel + FAQ schema)
  images/           # extracted photos (logo, gallery, rooms, CTA background)
src/
  index.tsx         # CRA entry
  index.css         # full site stylesheet (design tokens + all sections)
  App.tsx           # composes the sections
  useSiteEffects.ts # custom cursor, nav-scroll toggle, reveal-on-scroll
  constants.ts      # booking URL, phone, shared image URL
  components/       # Nav, Hero, Marquee, About, Gallery, Amenities,
                    # Rooms, Location, SeoBlock, Faq, Cta, Footer
```

## Available scripts

- `npm start` — run the dev server at http://localhost:3000
- `npm run build` — production build into `build/`
- `npm test` — test runner

## Notes

- The hero background and lobby photo are served from the original Expedia/trvl-media CDN URL.
- The map is a lazy-loaded Google Maps embed.
