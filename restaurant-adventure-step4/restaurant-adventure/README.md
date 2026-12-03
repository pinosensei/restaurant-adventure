# Restaurant Adventure – Pino Sensei

A digital café menu where students practise ordering food in English.

- Grade 5 – Unit 6: restaurant ordering
- Grade 7 – Unit 8: Real Life English, ordering at a restaurant

Plain HTML, CSS and JavaScript. It runs on GitHub Pages and also works when `index.html` is opened directly. It has no Firebase, no logins and no multiplayer.

## Folders

```
index.html
css/      base.css · layout.css · components.css
js/       app.js · menu-view.js · state.js · order-view.js · speech.js · practice.js · storage.js · icons.js
data/     categories.js · menu-items.js   ← the fixed menu (data only)
          restaurant-adventure-menu.csv    ← approved source list
          grammar.js                       ← how each item is said in a sentence
docs/     grammar-sentences.csv            ← all 110 practice sentences for review
images/   main/ fast-food/ sides/ soups/ drinks/ desserts/ sets/ brand/
```

## Images

- Format: WebP, 4:3 aspect ratio, 600 × 450 px (about 40–60 KB each).
- Name each file after its item ID, for example `images/main/main-01.webp`.
- Images load lazily. A missing photo shows the "Photo coming soon" placeholder.
- When a category's photos are uploaded, set `photosReady: true` for that category in `data/categories.js`.

## Saved data

Only three values are saved in localStorage. All keys start with `restaurantAdventure.`:

- `restaurantAdventure.restaurantName`
- `restaurantAdventure.showJapanese`
- `restaurantAdventure.englishPractice`

The current order resets when the page reloads. The site never clears or changes other localStorage keys.

## Progress

1. ✅ Layout shell
2. ✅ Menu database (the approved 110 items)
3. ✅ Ordering, total, confirmation and clear order
4. ✅ Pronunciation and English Practice (Full Order / One by One)
5. ⬜ Photos and testing on tablets

"Create My Menu" is planned as a separate feature with its own data. It will not change the fixed menu.
