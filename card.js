// The card. No libraries, and nothing is sent anywhere: the answer stays on this phone until the person taps the button that texts it.
(() => {
  const el = (tag, cls, ...kids) => { const e = document.createElement(tag); if (cls) e.className = cls; e.append(...kids); return e; };
  const button = (cls, text, onclick) => Object.assign(el("button", cls, text), { type: "button", onclick });
  const svg = (box, cls, inner) => { const t = document.createElement("template"); t.innerHTML = `<svg class="${cls}" viewBox="${box}" aria-hidden="true">${inner}</svg>`; return t.content.firstChild; }; // only the drawings below go through here, never your words
  const size = (s, mid, long) => (s.length > long ? " long" : s.length > mid ? " mid" : "");
  const HEART = "M0 11C-15 0-13-12-5-12-1-12 0-9 0-7 0-9 1-12 5-12 13-12 15 0 0 11z";
  const { to, from, question, afterYes, signoff, afterNo, music } = WORDS;
  const stage = document.getElementById("card");

  // A phone lets a page make sound only after a touch, so the music starts when the card is opened.
  const song = music && Object.assign(new Audio("music/nocturne.mp3"), { loop: true, preload: "auto" });
  const sound = song && button("music", "Opens with music", () => { song.muted = !song.muted; label(); });
  const label = () => { sound.textContent = song.muted ? "Music off" : song.paused ? "Opens with music" : "Music on"; };
  if (song) { song.onplaying = label; song.onerror = () => sound.remove(); }

  // The button that sends the answer: the phone's own share sheet, or the clipboard where there is none.
  function reply(text) {
    const said = el("p", "told", `${from} does not know yet. This page sends nothing by itself.`); said.role = "status";
    return [button("go send", `Tell ${from}`, async () => {
      try {
        if (navigator.share) await navigator.share({ text }); else { await navigator.clipboard.writeText(text); said.textContent = `Copied: “${text}” Paste it in a message to ${from}.`; }
      } catch (e) { if (e.name !== "AbortError") said.textContent = `That did not work here. Text ${from} yourself: “${text}”`; }
    }), said];
  }

  function flowers() {
    const at = [[160, 58, 0, 2.7], [104, 78, -16, 2.3], [217, 80, 15, 2.3], [62, 122, -30, 2], [258, 124, 29, 2], [134, 118, -8, 2], [189, 122, 9, 2.1]];
    return svg("0 0 320 290", "bunch", at.map(([x, y]) => `<path class="stem" pathLength="1" d="M160 284Q${160 + (x - 160) * .25} ${y + 110} ${x} ${y + 14}"/>`).join("")
      + '<path class="green" d="M150 236q-34-4-44-32 34 2 44 32zM170 226q34-6 42-34-34 4-42 34z"/>'
      + at.map(([x, y, r, s], i) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path class="bloom b${i % 4}" style="--i:${i}" d="${HEART}"/></g>`).join("")
      + '<path class="tie" d="M146 250q14 7 28 0l3 11q-17 8-34 0z"/>');
  }

  const leaf = el("div", "leaf"), cue = el("p", "cue", "Tap to open it"), name = el("span", "name" + size(to, 11, 22), to);
  const front = el("button", "front", svg("0 0 300 400", "", `<rect class="k1" width="300" height="400" rx="4"/><path class="k2" d="M14 14h272v372H14z"/><path class="k3" transform="translate(150 150) scale(5)" d="${HEART}"/>`), name);
  const card = el("div", "card", leaf, front);
  const change = () => button("flag", "Change my answer", () => { stage.replaceChildren(...(sound ? [sound] : []), card); ask().focus(); });

  // Yes and No are the same size, stay where they are, and both work.
  function ask() {
    const q = el("h1", "q" + size(question, 28, 60), question); q.tabIndex = -1;
    leaf.replaceChildren(q, el("p", "by", from), el("div", "yn", button("go", "Yes", yes), button("go", "No", no)));
    return q;
  }
  function yes() {
    const h = el("h1", "said", "You said yes"); h.tabIndex = -1;
    const paper = el("article", "paper", flowers(), h, el("p", "", afterYes), el("p", "", signoff), el("p", "signed" + size(from, 11, 22), from));
    stage.replaceChildren(...(sound ? [sound] : []), paper, el("div", "after", ...reply(`Yes! (${question})`), change()));
    scrollTo(0, 0); h.focus({ preventScroll: true });
  }
  function no() {
    song?.pause(); sound?.remove();
    const h = el("h1", "q mid", afterNo); h.tabIndex = -1;
    leaf.replaceChildren(h, ...reply(`I opened your card. My answer is no. (${question})`), change()); h.focus();
  }

  leaf.inert = true; front.type = "button"; front.setAttribute("aria-label", `Tap to open it. A question for ${to}, from ${from}`);
  front.onclick = () => {
    front.disabled = true; cue.textContent = ""; song?.play().catch(() => sound.remove());
    const q = ask(); card.classList.add("opened"); leaf.inert = false;
    setTimeout(() => { front.remove(); cue.remove(); q.focus({ preventScroll: true }); }, 700);
  };
  document.title = `A question for ${to}`;
  stage.replaceChildren(...(sound ? [sound] : []), card, cue);
})();
