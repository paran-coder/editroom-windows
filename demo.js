"use strict";
// A small stand-in for the app: each request changes the same timeline data the picture is drawn from.
(() => {
  const LENGTH = 15, FADE = 1;
  const $ = id => document.getElementById(id);
  const files = { sea: ["아침 바다", "images/sea.webp"], ridge: ["산 능선", "images/ridge.webp"], city: ["도시의 밤", "images/city.webp"] };
  const start = () => ({ clips: [{ id: "a", of: "sea", len: 5 }, { id: "b", of: "ridge", len: 5 }, { id: "c", of: "city", len: 5 }], dissolve: false, title: false, done: [] });
  const edits = {
    split(s) {
      const i = s.clips.findIndex(c => c.id === s.clips[0].id), c = s.clips[i];
      s.clips.splice(i, 1, { ...c, len: 2, fresh: true }, { ...c, id: c.id + "2", len: c.len - 2, fresh: true, cut: true });
      return [2, `‘${files[c.of][0]}’ 클립을 2초에서 둘로 나눴습니다.`];
    },
    dissolve(s) { s.dissolve = true; const j = joins(s)[0]; return [j, "장면이 바뀌는 곳마다 디졸브를 넣었습니다. 재생해서 확인해 보세요."]; },
    title(s) { s.title = true; return [1.5, "맨 앞에 4초 길이로 제목을 넣었습니다."]; },
    move(s) {
      const i = s.clips.findIndex(c => c.of === "city"), [c] = s.clips.splice(i, 1);
      s.clips.unshift({ ...c, fresh: true });
      return [0.5, "‘도시의 밤’을 맨 앞으로 옮기고 나머지를 뒤로 밀었습니다."];
    }
  };
  let state = start(), past = [], timer = 0;

  const place = s => { let at = 0; return s.clips.map(c => { const p = { ...c, at }; at += c.len; return p; }); };
  // Pieces of one split clip play straight through, so only real scene changes count.
  const joins = s => place(s).filter((c, i, all) => i && all[i - 1].of !== c.of).map(c => c.at);

  function show() {
    const t = +$("seek").value, all = place(state), i = Math.max(0, all.findLastIndex(c => c.at <= t));
    let under = all[i].of, over = under, mix = 0;
    if (state.dissolve) for (const j of joins(state)) if (Math.abs(t - j) < FADE / 2) {
      const n = all.findIndex(c => c.at === j); under = all[n - 1].of; over = all[n].of; mix = (t - j) / FADE + .5;
    }
    for (const [el, of] of [[$("under"), under], [$("over"), over]]) if (el.dataset.of !== of) { el.dataset.of = of; el.src = files[of][1]; }
    $("over").style.opacity = mix;
    $("caption").hidden = !(state.title && t < 4);
    $("playhead").style.left = t / LENGTH * 100 + "%";
    $("clock").textContent = t.toFixed(1) + "초";
    $("seek").setAttribute("aria-valuetext", t.toFixed(1) + "초, " + files[mix > .5 ? over : under][0]);
  }

  function draw() {
    const box = $("clips"), seen = new Set(), calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    for (const c of place(state)) {
      let el = box.querySelector(`[data-id="${c.id}"]`);
      if (!el) { el = document.createElement("div"); el.dataset.id = c.id; el.append(document.createElement("span")); box.append(el); }
      const before = el.offsetLeft, known = el.style.left;
      seen.add(c.id); el.className = "clip" + (c.fresh ? " new" : "");
      el.style.cssText = `left:${c.at / LENGTH * 100}%;width:${c.len / LENGTH * 100}%;background-image:url(${files[c.of][1]})`;
      // A clip that changes place slides there, so the edit can be followed by eye.
      const moved = before - el.offsetLeft;
      if (known && moved && !calm) el.animate([{ transform: `translateX(${moved}px)` }, { transform: "none" }], { duration: 400, easing: "cubic-bezier(.22,1,.36,1)" });
      el.firstChild.textContent = files[c.of][0];
    }
    for (const el of [...box.children]) if (!seen.has(el.dataset.id)) el.remove();
    if (state.dissolve) for (const j of joins(state)) {
      const el = document.createElement("div"); el.className = "join";
      el.style.cssText = `left:${(j - FADE / 2) / LENGTH * 100}%;width:${FADE / LENGTH * 100}%`; box.append(el);
    }
    $("titles").replaceChildren();
    if (state.title) { const el = document.createElement("div"); el.className = "clip text"; el.style.cssText = `left:0;width:${4 / LENGTH * 100}%`; el.textContent = "우리의 가을 여행"; $("titles").append(el); }
    for (const b of $("requests").children) b.disabled = state.done.includes(b.dataset.edit);
    $("undo").disabled = !past.length;
    show();
  }

  function stop() { cancelAnimationFrame(timer); timer = 0; $("play").textContent = "재생"; }

  $("requests").addEventListener("click", e => {
    const kind = e.target.closest("button")?.dataset.edit; if (!kind) return;
    stop(); past.push(structuredClone(state)); state.clips.forEach(c => delete c.fresh);
    const [t, text] = edits[kind](state); state.done.push(kind);
    $("seek").value = t; $("answer").textContent = text; draw();
    if (e.target.disabled) $("undo").focus({ preventScroll: true });
  });
  $("undo").addEventListener("click", () => { stop(); state = past.pop(); $("answer").textContent = "바로 앞 편집을 되돌렸습니다."; draw(); });
  $("seek").addEventListener("input", () => { stop(); show(); });
  $("play").addEventListener("click", () => {
    if (timer) return stop();
    let from = +$("seek").value; if (from >= LENGTH) from = 0;
    const t0 = performance.now(); $("play").textContent = "멈춤";
    const step = now => { const t = Math.min(LENGTH, from + (now - t0) / 1000); $("seek").value = t; show(); if (t < LENGTH) timer = requestAnimationFrame(step); else stop(); };
    timer = requestAnimationFrame(step);
  });
  draw();
})();

// On phones, choosing a section also closes the menu that covers the page.
document.querySelector(".menu").addEventListener("click", e => { if (e.target.closest("a")) e.currentTarget.open = false; });

// The download button already points at a real installer. This moves it to the newest one, so the page needs no edit per release.
fetch("https://api.github.com/repos/paran-coder/editroom-windows/releases/latest")
  .then(r => r.ok ? r.json() : null)
  .then(release => {
    const file = release?.assets?.find(a => a.name.endsWith("-setup.exe"));
    if (file?.browser_download_url.startsWith("https://github.com/paran-coder/editroom-windows/releases/download/")) document.getElementById("download").href = file.browser_download_url;
  })
  .catch(() => {});
