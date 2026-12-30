# Will you be my valentine? A free yes or no website you can fork

A card that opens on their phone, asks one question, and has a Yes and a No button. Change five lines, turn on GitHub Pages, text the link.

**[Open a sample card](https://chriswu132.github.io/will-you-be-my-valentine-yes-no/)**, as they would see it.

- **What it is:** a static page in plain HTML, CSS and JavaScript. No server, no account for the person who opens it, no tracking.
- **Free here:** the whole card: your names, your question, what they read after a yes or a no, flowers, and a piano piece.
- **Install:** fork it, edit `words.js` in the browser, turn on Pages. No code to write.
- **Paid:** nothing in this repository. On our site the same card needs no GitHub, shows you the answer, and is free too; $6.99 once adds photos, an opening day and an address you choose, with no end date.
- **Where:** https://anvolworks.com/love-page/will-you-be-my-valentine?ref=github-will-you-be-my-valentine-yes-no

![The card closed, the question with a Yes and a No, the page after a no, and the flowers after a yes](docs/card.png)

## Make it yours

1. Press **Fork** at the top of this page. You need a free GitHub account.
2. In your fork, open `words.js`, press the pencil, and change the words:

```js
const WORDS = {
  to: "Nora",
  from: "Sam",
  question: "Will you be my valentine?",
  afterYes: "I have been trying to ask you for two weeks.\n\nSaturday at seven. ...",
  signoff: "Yours,",
  afterNo: "Thank you for telling me. You do not have to explain.",
  music: true,
};
```

3. Press **Commit changes**.
4. Go to **Settings**, then **Pages**. Under **Branch**, pick `main` and `/ (root)`, and press **Save**.
5. Wait about two minutes. Your card is at `https://YOUR-NAME.github.io/will-you-be-my-valentine-yes-no/`. Open it once yourself, then text it.

The question can be anything that yes or no can answer: "Dinner on Friday?", "Will you go to prom with me?", "Will you be my girlfriend?"

**Before you send it:** your fork and the page are public. Use first names, and leave out phone numbers and addresses.

**To look first,** [open the sample card](https://chriswu132.github.io/will-you-be-my-valentine-yes-no/).

## The No button works

On many of these pages the No button runs away, or the Yes button grows until it is the only one left. That is a good joke between two people who are already together. If you do not know the answer yet, a yes that could not have been a no tells you nothing.

- Yes and No are the same size and stay where they are.
- After a no, the card thanks them and does not press them.
- They can change the answer.

## How do I see the answer?

This page has no server, so it cannot tell you. After they pick, one button opens their phone's share menu with the answer already written, and they send it to you. The page says so, so nobody thinks you already know.

If you want to see the answer yourself, use [the version on our site](https://anvolworks.com/love-page/will-you-be-my-valentine?ref=github-will-you-be-my-valentine-yes-no). It keeps the answer on a private page for you. A free card there works until February 28, 2027, or for 30 days if that is later. A fork stays up as long as you keep it.

## Change the look

The colors are at the top of `card.css`. To use other music, put an MP3 in `music/` and change the name in `card.js`. Only use a recording you are allowed to publish.

**With Claude Code, Codex or Cursor**, say:

> Change words.js to ask Maya to the winter dance, from Leo, and make the card dark green.

## When something else is better

- **You are already together and want the joke:** [v-day](https://github.com/SahilGogna/v-day) grows the Yes button each time they press No.
- **You do not want to touch GitHub:** use a maker, ours above or [Be Mine Valentine](https://beminevalentine.com/), which is also free and also takes a no.

## License

You may copy, fork, change and publish this card, for yourself or for someone else, paid or not. You may not sell or give it away as a template or a card maker of your own. This is not an open source license: see [LICENSE.txt](LICENSE.txt). The fonts are under the SIL Open Font License, and the recording, Chopin's Nocturne Op. 9 No. 2 from Musopen, is in the public domain.

Made by Anvol, Inc., who also make Love Page. Questions: open an issue, or chris@anvol.dev.
