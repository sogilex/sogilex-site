# Business cards

Print-ready, 3.5 x 2 in with 0.125 in bleed (PDF pages are 3.75 x 2.25 in). Page 1 = front (logo on night plum),
page 2 = back (name, title, contact). Fonts are embedded.

| File | Who |
|---|---|
| sogilex-card-keagan.pdf | Keagan, Founder & CEO |
| sogilex-card-blake.pdf | Blake, Co-founder & President |
| showcase.png | All cards on one image, trimmed, for showing people |
| preview-*.png | Previews with guides: dashed = trim line, dotted = safe zone (keep text inside) |

Real names, phones and emails go in `private/people.json` (gitignored, since this repo is public; output then lands in
`private/` too). Without that file the script builds first-name placeholder cards. Rebuild from the repo root:

```
node design/business-cards/make_cards.js
```

At the printer: choose "full bleed" / "PDF with bleed", double-sided, 14-16 pt matte or soft-touch stock.
