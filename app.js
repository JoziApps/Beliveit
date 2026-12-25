let mode = "Confession";
let uploadedBlob = null;
const el = (id) => document.getElementById(id);
function fill(id, list) {
  const s = el(id); s.innerHTML = "";
  list.forEach((v) => { const o = document.createElement("option"); o.value = v; o.textContent = v; s.appendChild(o); });
}
async function boot() {
  let prov = ["Gauteng", "KwaZulu-Natal", "Western Cape", "Eastern Cape", "Limpopo", "Mpumalanga", "North West", "Free State", "Northern Cape"];
  let kinks = [], types = [];
  try { kinks = root.kink50.selectAll.map((x) => x.evaluateItem); } catch (e) {}
  try { types = root.confessionType.selectAll.map((x) => x.evaluateItem); } catch (e) {}
  if (!kinks.length) kinks = ["Anal", "Threesome (FFM)", "Public Sex / Groove Toilet", "Cheating / Affair", "Cuckold / Cuckquean"];
  if (!types.length) types = ["taboo", "caught", "cheating", "cuck", "anal", "3sum or group", "public", "forbidden fruit", "work", "naughty"];
  fill("provinceSel", ["Random (All SA)"].concat(prov));
  fill("kinkSel", ["Random"].concat(kinks));
  fill("typeSel", ["Random"].concat(types));
  fill("genderSel", ["Random", "Female", "Male", "Couple"]);
  el("modeConfessBtn").onclick = () => { mode = "Confession"; el("modeConfessBtn").classList.add("on"); el("modeAdviceBtn").classList.remove("on"); };
  el("modeAdviceBtn").onclick = () => { mode = "Seeking Advice"; el("modeAdviceBtn").classList.add("on"); el("modeConfessBtn").classList.remove("on"); };
  el("enterBtn").onclick = () => { el("gate").hidden = true; };
  el("leaveBtn").onclick = () => { document.body.innerHTML = "<div style='padding:60px;text-align:center'>You must be 18+ to view BELIVEit.</div>"; };
  el("imgInput").onchange = () => {
    const f = el("imgInput").files[0]; if (!f) return;
    uploadedBlob = f;
    const pv = el("imgPrev"); pv.src = URL.createObjectURL(f); pv.style.display = "block";
  };
  el("genBtn").onclick = onGenerate;
  el("megaBtn").onclick = onMega;
}
function pick(sel) { let v = el(sel).value; if (v.indexOf("Random") === 0) return null; return v; }
function randOf(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function localFallback(prov, kink, typ, up) {
  try { return root.localConfession.selectOne.evaluateItem; }
  catch (e) { return "Confession from " + (prov || "Soweto") + ": Last night after groove I let him take me raw in the backseat, creampie deep, then sucked him clean while his friend watched. " + (up || "") + " I need " + (kink || "rough sex") + " again. " + typ + " vibes. Advice?"; }
}
function buildInstruction(variant, prov, kink, typ, up, modeOv) {
  let m = modeOv || mode;
  let base = "You are BELIVEit, a raw explicit black South African kasi confession writer. All output is consensual-adult NSFW 18+ erotica/confession. Write in first person, SA township slang (kasi, groove, after-tears, shisanyama, quantum, lobola, blesser, nyash, skrr), Black SA names/places.";
  let filt = "Province:" + (prov || "random SA township") + ". Kink/Fetish:" + (kink || "random hot kink") + ". Confession type:" + (typ || "random") + ". Mode:" + m + ".";
  let task = m === "Seeking Advice" ? "End with 2-3 lines of direct advice question + ask readers what to do." : "End with a guilty/boastful punchline.";
  let u = up ? ("User prompt/idea to follow: " + up) : "Create a fresh wild story.";
  return base + "\n" + filt + "\n" + u + "\nVariant " + variant + " of 6 - make it unique from other variants. 130-220 words, extremely explicit (oral, penetration, fluids, orgasm detail), adult characters only. Title line first as TITLE: ... then confession body ONLY - do NOT include the Anonymous prefix, age, gender or location, just the raw confession. " + task;
}
async function genOneText(instr) {
  let p = uploadedBlob ? root.generateText({ instruction: [instr, uploadedBlob] }) : root.generateText({ instruction: instr });
  let t = await p;
  if (typeof t === "string") return t;
  if (t && t.text) return t.text;
  return String(t);
}
function splitTitle(txt) {
  txt = String(txt || "");
  let m = txt.match(/TITLE:\s*(.+)/i);
  let title = m ? m[1].split("\n")[0].slice(0, 80) : null;
  let body = txt.replace(/TITLE:\s*.+\n?/i, "").trim();
  return { title, body };
}
function escHtml(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
function escAttr(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;"); }
function megaPeople(gd) {
  if (gd === "Female") return randOf(["beautiful black South African woman in her 20s, kasi street style, natural hair", "curvy black South African woman, amapiano groove outfit", "young black South African woman, braided hair, township fashion"]);
  if (gd === "Male") return randOf(["handsome black South African man in his 20s, township streetwear", "muscular black South African man, groove outfit, fade haircut", "young black South African man, casual kasi style"]);
  return randOf(["black South African couple embracing, township fashion", "black South African man and woman flirting at night market", "two black South African women friends laughing, groove outfits"]);
}
function megaScene(pv, kink, typ, i) {
  let scenes = ["Soweto shisanyama neon night, smoke and string lights", "Durban beachfront flat balcony at sunset", "Khayelitsha groove club dancefloor lights", "taxi rank quantum at golden hour, Johannesburg", "hostel courtyard washing lines, moody dusk", "Cape Town Long Street neon night", "lobola after-party marquee tent, rural Limpopo", "backroom candle light, township house night", "car headlights on dusty township road at night", "hair salon interior, afternoon light, Soweto"];
  let moods = ["moody cinematic, rain mist", "warm neon glow", "golden hour haze", "blue hour street lights", "dramatic low-key lighting"];
  return scenes[(i + Math.floor(Math.random() * scenes.length)) % scenes.length] + ", " + randOf(moods) + ", " + pv + " South Africa, suggestive " + kink + " tension, " + typ + " mood, fully clothed, tasteful, no nudity";
}
function megaCoverPrompt(r, i) {
  return "cinematic photorealistic vertical poster, " + megaPeople(r.gender) + ", " + megaScene(r.prov, r.kink, r.typ, i) + ", story: " + (r.title || "").slice(0, 60) + ", empty dark space top and bottom for text, 8k, photoreal";
}
function fallbackCover(r, i) {
  let c = document.createElement("canvas"); c.width = 512; c.height = 768;
  let x = c.getContext("2d");
  let hues = [[26, 14, 42, 74, 14, 26], [10, 20, 40, 90, 20, 30], [20, 30, 10, 60, 40, 10], [30, 10, 30, 80, 30, 10]];
  let h = hues[i % hues.length];
  let g = x.createLinearGradient(0, 0, 512, 768);
  g.addColorStop(0, "rgb(" + h[0] + "," + h[1] + "," + h[2] + ")"); g.addColorStop(1, "rgb(" + h[3] + "," + h[4] + "," + h[5] + ")");
  x.fillStyle = g; x.fillRect(0, 0, 512, 768);
  x.fillStyle = "#e8b64c"; x.font = "900 34px Arial"; x.textAlign = "center";
  x.fillText("BELIVEit", 256, 120);
  x.fillStyle = "#fff"; x.font = "900 26px Arial";
  let t = String(r.title || "KASI CONFESSION").toUpperCase().slice(0, 28);
  x.fillText(t, 256, 400);
  x.font = "16px Arial"; x.fillStyle = "#ffd88a";
  x.fillText(String(r.prov || "").slice(0, 40), 256, 440);
  return c.toDataURL();
}
async function genCoverUrl(prompt, r, i) {
  try {
    let im = await root.generateImage(prompt, { resolution: "512x768" });
    let u = im.dataUrl || im.url || "";
    if (!u && im.canvas) u = im.canvas.toDataURL();
    if (u) return u;
  } catch (e) {}
  return fallbackCover(r, i);
}
async function downloadUrl(url, filename) {
  try {
    let blob;
    if (String(url).indexOf("data:") === 0) {
      let res = await fetch(url);
      blob = await res.blob();
    } else {
      let res = await fetch(url);
      blob = await res.blob();
    }
    let a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 2000);
  } catch (e) {
    let a = document.createElement("a");
    a.href = url; a.download = filename; a.target = "_blank";
    document.body.appendChild(a); a.click(); a.remove();
  }
}
function storyShareText(r) {
  return (r.title || "BELIVEit Confession") + "\n\nAnonymous - " + r.typ + ", " + r.kink + ", " + r.age + ", " + r.gender + '\n"' + r.body + '"\n' + r.area + " #BELIVEit";
}
async function srcToFile(src, name) {
  let res = await fetch(src);
  let blob = await res.blob();
  let type = blob.type || "image/png";
  if (type.indexOf("image/") !== 0) type = "image/png";
  return new File([blob], name, { type });
}
async function shareWithImage(r, src, fname) {
  let txt = storyShareText(r);
  try {
    let f = await srcToFile(src, fname + ".png");
    if (navigator.canShare && navigator.canShare({ files: [f] })) {
      await navigator.share({ files: [f], title: r.title, text: txt });
      return true;
    }
  } catch (err) { if (err && err.name === "AbortError") return true; }
  try {
    if (navigator.share) {
      await navigator.share({ title: r.title, text: txt, url: location.href });
      return true;
    }
  } catch (err) { if (err && err.name === "AbortError") return true; }
  return false;
}
function storyCard(i, r, imgUrl, total) {
  let d = document.createElement("div"); d.className = "card";
  let coverPrompt = megaCoverPrompt(r, i);
  let fname = "beliveit-" + String(r.modeLabel || "confession").toLowerCase().replace(/[^a-z]+/g, "-") + "-" + (i + 1);
  d.innerHTML = "<div class='miniposter'><img src='" + imgUrl + "'><div class='miniov'><div class='toplogo'>BELIVE<span>it</span></div><div><div class='ctitle'>" + escHtml(String(r.title || "CONFESSION").toUpperCase().slice(0, 70)) + "</div><div style='font-size:12px;opacity:.9'>" + escHtml(r.prov + " \u2022 " + r.kink + " \u2022 " + r.typ) + "</div></div><div style='font-size:10px;opacity:.7'>" + escHtml((r.modeLabel || mode).toUpperCase()) + " " + (i + 1) + "/" + total + " - 18+</div></div></div>"
    + "<div class='body'><b class='storyTitle' style='color:#e8b64c'>" + escHtml(r.title || ("CONFESSION " + (i + 1))) + "</b>\n\n<span class='storyMeta'>" + escHtml("Anonymous - " + r.typ + ", " + r.kink + ", " + r.age + ", " + r.gender) + "</span>\n\"<span class='storyBody'>" + escHtml(r.body) + "</span>\"\n<span style='opacity:.75'>" + escHtml(r.area) + "</span></div>"
    + "<div class='meta'><span class='pill hot'>" + escHtml(r.prov) + "</span><span class='pill hot'>" + escHtml(r.kink) + "</span><span class='pill'>" + escHtml(r.typ) + "</span><span class='pill'>" + escHtml(r.modeLabel || mode) + "</span></div>"
    + "<label class='miniLabel'>Cover prompt \u2014 edit then regen cover</label><textarea class='coverPrompt'>" + escHtml(coverPrompt) + "</textarea>"
    + "<div class='actions'><button class='regenStoryBtn'>Regen story</button><button class='regenCoverBtn'>Regen cover</button></div>"
    + "<div class='actions'><button class='dlCoverBtn'>Download cover</button><button class='dlStoryBtn'>Download story</button><button class='flowBtn'>→ Flow</button><button class='shareBtn'>Share with image</button></div>"
    + "<div class='shareRow' hidden><a target='_blank' class='shX'>X</a><a target='_blank' class='shFb'>Facebook</a><a target='_blank' class='shWa'>WhatsApp</a><a target='_blank' class='shTg'>Telegram</a><button class='shCopy'>Copy text</button><button class='shImg'>Share image</button><button class='shCopyImg'>Copy image</button><button class='shLink'>Get image link</button></div>";
  let img = d.querySelector(".miniposter img");
  let promptBox = d.querySelector(".coverPrompt");
  let refreshShare = () => {
    let txt = storyShareText(r);
    let enc = encodeURIComponent(txt.slice(0, 1500));
    let url = encodeURIComponent(location.href);
    d.querySelector(".shX").href = "https://twitter.com/intent/tweet?text=" + enc;
    d.querySelector(".shFb").href = "https://www.facebook.com/sharer/sharer.php?u=" + url + "&quote=" + enc;
    d.querySelector(".shWa").href = "https://wa.me/?text=" + enc;
    d.querySelector(".shTg").href = "https://t.me/share/url?url=" + url + "&text=" + enc;
  };
  refreshShare();
  d.querySelector(".regenStoryBtn").onclick = async (e) => {
    let b = e.target; b.textContent = "..."; b.disabled = true;
    try {
      let up = el("promptInput") ? el("promptInput").value.trim() : "";
      let instr = buildInstruction(i + 1, r.prov, r.kink, r.typ, up, r.modeLabel);
      let t = await genOneText(instr);
      let s = splitTitle(t);
      if (s.body && s.body.length >= 40) {
        r.title = s.title || r.title; r.body = s.body;
        d.querySelector(".storyTitle").textContent = r.title;
        d.querySelector(".storyBody").textContent = r.body;
        d.querySelector(".ctitle").textContent = String(r.title).toUpperCase().slice(0, 70);
        promptBox.value = megaCoverPrompt(r, i);
        refreshShare();
      }
    } catch (err) {}
    b.textContent = "Regen story"; b.disabled = false;
  };
  d.querySelector(".regenCoverBtn").onclick = async (e) => {
    let b = e.target; b.textContent = "..."; b.disabled = true;
    img.style.opacity = "0.35";
    try {
      let u = await genCoverUrl(promptBox.value.trim() || coverPrompt, r, i);
      img.src = u;
    } catch (err) {}
    img.style.opacity = "1";
    b.textContent = "Regen cover"; b.disabled = false;
  };
  d.querySelector(".dlCoverBtn").onclick = () => { downloadUrl(img.src, fname + ".png"); };
  d.querySelector(".dlStoryBtn").onclick = () => {
    let blob = new Blob([storyShareText(r)], { type: "text/plain" });
    let a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = fname + ".txt";
    document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 2000);
  };
  d.querySelector(".shareBtn").onclick = async (e) => {
    let b = e.target; b.textContent = "Preparing..."; b.disabled = true;
    let done = await shareWithImage(r, img.src, fname);
    b.textContent = "Share with image"; b.disabled = false;
    if (!done) { let row = d.querySelector(".shareRow"); row.hidden = !row.hidden; }
  };
  d.querySelector(".shCopy").onclick = (e) => { navigator.clipboard.writeText(storyShareText(r)); e.target.textContent = "Copied!"; setTimeout(() => { e.target.textContent = "Copy text"; }, 1200); };
  d.querySelector(".shImg").onclick = async (e) => {
    let b = e.target; b.textContent = "..."; b.disabled = true;
    let done = await shareWithImage(r, img.src, fname);
    if (!done) { b.textContent = "No image-share on this browser - use Download"; setTimeout(() => { b.textContent = "Share image"; b.disabled = false; }, 2000); return; }
    b.textContent = "Share image"; b.disabled = false;
  };
  d.querySelector(".shCopyImg").onclick = async (e) => {
    let b = e.target; b.textContent = "...";
    try {
      let f = await srcToFile(img.src, fname + ".png");
      await navigator.clipboard.write([new ClipboardItem({ [f.type]: f })]);
      b.textContent = "Image copied!";
    } catch (err) { b.textContent = "Copy failed - use Download"; }
    setTimeout(() => { b.textContent = "Copy image"; }, 1500);
  };
  d.querySelector(".shLink").onclick = async (e) => {
    let b = e.target; b.textContent = "..."; b.disabled = true;
    try {
      let f = await srcToFile(img.src, fname + ".png");
      let up = await root.uploadPlugin(f);
      if (up && up.url) {
        await navigator.clipboard.writeText(storyShareText(r).slice(0, 800) + "\n" + up.url);
        b.textContent = "Link copied!";
      } else throw 0;
    } catch (err) { b.textContent = "Upload failed"; }
    setTimeout(() => { b.textContent = "Get image link"; b.disabled = false; }, 1800);
  };
  d.querySelector(".flowBtn").onclick = (e) => { addToFlow(r, img.src); e.target.textContent = "Queued ✓"; setTimeout(() => { e.target.textContent = "→ Flow"; }, 1200); document.getElementById("flowPanel").scrollIntoView({ behavior: "smooth", block: "nearest" }); };
  return d;
}
async function onGenerate() {
  const genBtn = el("genBtn"), cardsEl = el("cardsEl"), posterWrap = el("posterWrap"), statusEl = el("statusEl");
  genBtn.disabled = true; el("megaBtn").disabled = true;
  cardsEl.innerHTML = ""; posterWrap.innerHTML = "";
  let baseProv = pick("provinceSel"), baseKink = pick("kinkSel"), baseTyp = pick("typeSel");
  let baseGender = pick("genderSel");
  let up = el("promptInput").value.trim();
  let kinkOpts = el("kinkSel").options, typeOpts = el("typeSel").options;
  let results = [];
  for (let i = 0; i < 6; i++) {
    statusEl.innerHTML = "<div class='load'><div class='spin'></div>Writing story " + (i + 1) + "/6...</div>";
    let pv = baseProv || randOf(["Gauteng - Soweto", "KwaZulu-Natal - Umlazi", "Western Cape - Khayelitsha", "Eastern Cape - Mdantsane", "Limpopo - Seshego", "Mpumalanga - KaNyamazane", "North West - Jouberton", "Free State - Batho", "Northern Cape - Galeshewe"]);
    let kk = baseKink || kinkOpts[1 + Math.floor(Math.random() * (kinkOpts.length - 1))].value;
    let tt = baseTyp || typeOpts[1 + Math.floor(Math.random() * (typeOpts.length - 1))].value;
    let gd = baseGender || randOf(["Female", "Male", "Couple"]);
    let ag = 19 + Math.floor(Math.random() * 27);
    let r = { prov: pv, kink: kk, typ: tt, gender: gd, age: ag, area: pv, title: "BELIVEit CONFESSION " + (i + 1), body: "", modeLabel: mode };
    try {
      let t = await genOneText(buildInstruction(i + 1, pv, kk, tt, up));
      let s = splitTitle(t);
      if (!s.body || s.body.length < 40) throw 0;
      r.title = s.title || r.title; r.body = s.body;
    } catch (e) { r.body = localFallback(pv, kk, tt, up); }
    results.push(r);
  }
  for (let i = 0; i < results.length; i++) {
    statusEl.innerHTML = "<div class='load'><div class='spin'></div>Painting cover " + (i + 1) + "/6 (new people + new scene)...</div>";
    let imgUrl = await genCoverUrl(megaCoverPrompt(results[i], i), results[i], i);
    cardsEl.appendChild(storyCard(i, results[i], imgUrl, 6));
  }
  statusEl.innerHTML = "";
  genBtn.disabled = false; el("megaBtn").disabled = false;
  window.scrollTo({ top: 0, behavior: "smooth" });
}
async function onMega() {
  const btn = el("megaBtn"), cardsEl = el("cardsEl"), posterWrap = el("posterWrap"), statusEl = el("statusEl");
  btn.disabled = true; el("genBtn").disabled = true;
  cardsEl.innerHTML = ""; posterWrap.innerHTML = "";
  let kinkOpts = el("kinkSel").options, typeOpts = el("typeSel").options;
  let provPool = ["Gauteng - Soweto", "KwaZulu-Natal - Umlazi", "Western Cape - Khayelitsha", "Eastern Cape - Mdantsane", "Limpopo - Seshego", "Mpumalanga - KaNyamazane", "North West - Jouberton", "Free State - Batho", "Northern Cape - Galeshewe"];
  let results = [];
  for (let i = 0; i < 10; i++) {
    let mLabel = i < 7 ? "Confession" : "Seeking Advice";
    let pv = randOf(provPool);
    let kk = kinkOpts[1 + Math.floor(Math.random() * (kinkOpts.length - 1))].value;
    let tt = typeOpts[1 + Math.floor(Math.random() * (typeOpts.length - 1))].value;
    let gd = randOf(["Female", "Male", "Couple"]);
    let ag = 19 + Math.floor(Math.random() * 24);
    statusEl.innerHTML = "<div class='load'><div class='spin'></div>Batch " + (i + 1) + "/10 (" + mLabel + "): writing story...</div>";
    let r = { prov: pv, kink: kk, typ: tt, gender: gd, age: ag, area: pv, title: "BELIVEit " + mLabel.toUpperCase() + " " + (i + 1), body: "", modeLabel: mLabel };
    try {
      let t = await genOneText(buildInstruction(i + 1, pv, kk, tt, "", mLabel));
      let s = splitTitle(t);
      if (s.body && s.body.length >= 40) { r.title = s.title || r.title; r.body = s.body; }
      else throw 0;
    } catch (e) { r.body = localFallback(pv, kk, tt, ""); }
    results.push(r);
  }
  for (let i = 0; i < results.length; i++) {
    statusEl.innerHTML = "<div class='load'><div class='spin'></div>Batch " + (i + 1) + "/10: painting cover (new people + new scene)...</div>";
    let imgUrl = await genCoverUrl(megaCoverPrompt(results[i], i), results[i], i);
    cardsEl.appendChild(storyCard(i, results[i], imgUrl, 10));
  }
  statusEl.innerHTML = "";
  btn.disabled = false; el("genBtn").disabled = false;
  document.querySelector(".wrap").scrollIntoView();
}
boot().then(() => flowBoot());
/* ============ SOCIAL FLOW (JoziNite Crew pipeline) ============ */
let flowStyle = "Instagram";
const DEFAULT_CHANNELS = {
  wa1: "https://chat.whatsapp.com/BmR3RmbTyOa3KlwQi1E2MW",
  wa2: "https://chat.whatsapp.com/KXKnBPHShD33sshLrAO1MX",
  ig: "https://www.instagram.com/nitesjozi",
  fet: "https://fetlife.com/JoziNite_Crew"
};
function getChannels() {
  let c = Object.assign({}, DEFAULT_CHANNELS);
  try {
    let s = JSON.parse(localStorage.getItem("beliveit_channels_v1") || "{}");
    ["wa1", "wa2", "ig", "fet"].forEach((k) => { if (s[k] && String(s[k]).indexOf("http") === 0) c[k] = s[k].trim(); });
  } catch (e) {}
  ["linkWa1Input", "linkWa2Input", "linkIgInput", "linkFetInput"].forEach((id) => {
    let n = el(id); if (!n) return;
    let key = id === "linkWa1Input" ? "wa1" : id === "linkWa2Input" ? "wa2" : id === "linkIgInput" ? "ig" : "fet";
    if (!n.value) n.value = c[key];
  });
  return c;
}
function saveChannels() {
  let c = {
    wa1: el("linkWa1Input").value.trim() || DEFAULT_CHANNELS.wa1,
    wa2: el("linkWa2Input").value.trim() || DEFAULT_CHANNELS.wa2,
    ig: el("linkIgInput").value.trim() || DEFAULT_CHANNELS.ig,
    fet: el("linkFetInput").value.trim() || DEFAULT_CHANNELS.fet
  };
  try { localStorage.setItem("beliveit_channels_v1", JSON.stringify(c)); } catch (e) {}
  return c;
}
function brandFooter(ch) {
  return "\n\n🔥 BELIVEit • Jozi Nite Crew 18+"
    + "\n📲 WA 1: " + ch.wa1
    + "\n📲 WA 2: " + ch.wa2
    + "\n📸 IG: " + ch.ig
    + "\n⛓️ FetLife: " + ch.fet
    + "\n#BELIVEit #JoziNiteCrew #KasiConfessions #MzansiAfterDark #nitesjozi";
}
function buildCaption(r, platform) {
  let ch = getChannels();
  let head = "🔥 " + (r.title || "BELIVEit CONFESSION");
  let meta = "Anonymous • " + r.typ + " • " + r.kink + " • " + r.age + " • " + r.gender + " • " + r.prov;
  let tags = "#BELIVEit #JoziNiteCrew #KasiConfessions #MzansiAfterDark #nitesjozi #" + String(r.prov || "SA").split(" ")[0].replace(/[^A-Za-z]/g, "") + " #" + String(r.kink || "kink").split(" ")[0].replace(/[^A-Za-z]/g, "");
  if (platform === "Instagram") {
    let excerpt = String(r.body || "").slice(0, 700);
    if (r.body && r.body.length > 700) excerpt += "… (full story in WhatsApp group 👇)";
    return head + "\n" + meta + "\n\n\"" + excerpt + "\"\n\n👇 Full drops daily:\n📲 WA: " + ch.wa1 + "\n⛓️ FetLife: " + ch.fet + "\n" + tags;
  }
  if (platform === "WhatsApp") return head + "\n" + meta + "\n\n\"" + (r.body || "") + "\"\n— " + r.area + brandFooter(ch);
  if (platform === "FetLife") return head + " [" + (r.modeLabel || "Confession") + "]\n" + meta + "\nLocation: " + (r.area || r.prov) + "\n\n" + (r.body || "") + "\n\n— Jozi Nite Crew" + brandFooter(ch);
  let t = head + "\n\"" + String(r.body || "").slice(0, 180) + "…\"\nFull 👉 " + ch.ig + " " + tags;
  return t.slice(0, 280);
}
function getFlow() { try { return JSON.parse(localStorage.getItem("beliveit_flow_v1") || "[]"); } catch (e) { return []; } }
function setFlow(q) { try { localStorage.setItem("beliveit_flow_v1", JSON.stringify(q)); } catch (e) {} renderFlow(); }
function addToFlow(r, imgSrc) {
  let q = getFlow();
  q.push({ id: Date.now() + "" + Math.floor(Math.random() * 999), title: r.title, body: r.body, prov: r.prov, kink: r.kink, typ: r.typ, gender: r.gender, age: r.age, area: r.area, modeLabel: r.modeLabel, img: imgSrc, posted: false, caption: buildCaption(r, flowStyle) });
  setFlow(q);
}
function renderFlow() {
  let q = getFlow(), box = el("flowQueue"), ch = getChannels();
  el("flowCount").textContent = q.length + " queued, " + q.filter((x) => x.posted).length + " posted";
  el("chanWa1Btn").href = ch.wa1; el("chanWa2Btn").href = ch.wa2; el("chanIgBtn").href = ch.ig; el("chanFetBtn").href = ch.fet;
  if (!q.length) { box.innerHTML = "<div class='hint'>Empty — generate above, then hit → Flow on a card.</div>"; return; }
  box.innerHTML = "";
  q.forEach((item, idx) => {
    let d = document.createElement("div"); d.className = "flowItem" + (item.posted ? " posted" : "");
    d.innerHTML = "<img><div><b class='flowTitle' style='font-size:13px'></b> <span style='font-size:11px;opacity:.6'></span>"
      + "<textarea></textarea><div class='flowBtns'><button class='fCopy'>Copy caption</button><button class='fDl'>Download img</button>"
      + "<a target='_blank' class='fWa1'>WA 1</a><a target='_blank' class='fWa2'>WA 2</a><a target='_blank' class='fIg'>IG</a><a target='_blank' class='fFet'>FetLife</a>"
      + "<button class='fDone'>✓ Posted</button><button class='fDel'>✕</button></div>"
      + "<div style='font-size:11px;opacity:.6;margin-top:4px' class='fCount'></div></div>";
    d.querySelector("img").src = item.img;
    d.querySelector(".flowTitle").textContent = (idx + 1) + ". " + item.title;
    d.querySelector("span").textContent = item.prov + " • " + item.kink;
    let ta = d.querySelector("textarea"); ta.value = item.caption || buildCaption(item, flowStyle);
    let upd = () => {
      let qq = getFlow(); qq[idx].caption = ta.value; try { localStorage.setItem("beliveit_flow_v1", JSON.stringify(qq)); } catch (e) {}
      d.querySelector(".fCount").textContent = ta.value.length + " chars" + (ta.value.length > 2200 ? " — over IG limit, will truncate on paste" : "");
    };
    ta.oninput = upd; upd();
    d.querySelector(".fCopy").onclick = (e) => { navigator.clipboard.writeText(ta.value); e.target.textContent = "Copied!"; setTimeout(() => { e.target.textContent = "Copy caption"; }, 1200); };
    d.querySelector(".fDl").onclick = () => { downloadUrl(item.img, "beliveit-" + item.id + ".png"); };
    d.querySelector(".fWa1").href = "https://wa.me/?text=" + encodeURIComponent(ta.value.slice(0, 1500));
    d.querySelector(".fWa2").href = ch.wa2;
    d.querySelector(".fIg").href = ch.ig;
    d.querySelector(".fFet").href = ch.fet;
    d.querySelector(".fWa2").onclick = () => { navigator.clipboard.writeText(ta.value); };
    d.querySelector(".fIg").onclick = () => { navigator.clipboard.writeText(ta.value); };
    d.querySelector(".fFet").onclick = () => { navigator.clipboard.writeText(ta.value); };
    d.querySelector(".fDone").onclick = () => { let qq = getFlow(); qq[idx].posted = !qq[idx].posted; setFlow(qq); };
    if (item.posted) d.querySelector(".fDone").textContent = "↩ Unmark";
    d.querySelector(".fDel").onclick = () => { let qq = getFlow(); qq.splice(idx, 1); setFlow(qq); };
    box.appendChild(d);
  });
}
function flowBoot() {
  getChannels();
  ["linkWa1Input", "linkWa2Input", "linkIgInput", "linkFetInput"].forEach((id) => { el(id).onchange = () => { saveChannels(); renderFlow(); }; });
  let styles = [["capIgBtn", "Instagram"], ["capWaBtn", "WhatsApp"], ["capFetBtn", "FetLife"], ["capXBtn", "X"]];
  styles.forEach(([id, name]) => {
    el(id).onclick = () => {
      flowStyle = name;
      styles.forEach(([o]) => { el(o).classList.remove("on"); });
      el(id).classList.add("on");
      let q = getFlow();
      q.forEach((it) => { if (!it.posted) it.caption = buildCaption(it, name); });
      try { localStorage.setItem("beliveit_flow_v1", JSON.stringify(q)); } catch (e) {}
      renderFlow();
    };
  });
  try { el("hookInput").value = localStorage.getItem("beliveit_hook_v1") || ""; } catch (e) {}
  el("hookSendBtn").onclick = async (e) => {
    let url = el("hookInput").value.trim();
    if (!url) { el("hookHint").textContent = "Paste your n8n/Make webhook URL first."; return; }
    try { localStorage.setItem("beliveit_hook_v1", url); } catch (err) {}
    let q = getFlow().filter((x) => !x.posted);
    if (!q.length) { el("hookHint").textContent = "Queue is empty (or all posted)."; return; }
    let b = e.target; b.textContent = "Sending..."; b.disabled = true;
    let ok = 0, fail = 0;
    for (let item of q) {
      try {
        let res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ title: item.title, body: item.body, caption_ig: buildCaption(item, "Instagram"), caption_wa: buildCaption(item, "WhatsApp"), caption_fet: buildCaption(item, "FetLife"), caption_x: buildCaption(item, "X"), imageDataUrl: item.img, links: getChannels(), meta: { prov: item.prov, kink: item.kink, typ: item.typ, age: item.age, gender: item.gender } }) });
        if (res.ok) ok++; else fail++;
      } catch (err) { fail++; }
    }
    el("hookHint").textContent = "Forwarded: " + ok + " ok, " + fail + " failed. Your n8n/Make scenario fans out to IG / WA / FetLife from there.";
    b.textContent = "Forward queue"; b.disabled = false;
  };
  el("flowExportBtn").onclick = () => {
    let q = getFlow();
    let rows = q.map((it) => ({ title: it.title, caption_ig: buildCaption(it, "Instagram"), caption_wa: buildCaption(it, "WhatsApp"), caption_fet: buildCaption(it, "FetLife"), image: "beliveit-" + it.id + ".png", posted: !!it.posted }));
    let blob = new Blob([JSON.stringify({ exported: new Date().toISOString(), channels: getChannels(), items: rows }, null, 2)], { type: "application/json" });
    let a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "beliveit-queue.json";
    document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 2000);
  };
  el("flowClearBtn").onclick = () => { setFlow(getFlow().filter((x) => !x.posted)); };
  renderFlow();
}
