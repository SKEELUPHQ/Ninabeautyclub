# Nina Beautyclub

Website van Nina Beautyclub (Wijchen). Next.js, gehost op Vercel.

## Aanpassen

Alle inhoud staat in `src/data/`:

- `site.ts`: contactgegevens, openingstijden en de **Salonized-boeklink** (`BOOKING_URL`).
- `prices.ts`: alle behandelingen en prijzen. Tekst, dus de notatie blijft zoals Nina hem schrijft.

De boeklink kan ook via de omgevingsvariabele `NEXT_PUBLIC_BOOKING_URL` in Vercel worden gezet.

## Lokaal draaien

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # productiebuild
```

## Nog te doen voor livegang

- Echte Salonized-link invullen.
- Foto's en logo van Nina toevoegen.
- Volledige algemene voorwaarden overnemen (`src/app/algemene-voorwaarden/page.tsx`).
- Cookiebanner en Meta Pixel (alleen na toestemming).
- DNS bij Strato naar Vercel zetten.
