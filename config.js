// Paste your new Apps Script web app URL between the quotes
const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzw-sP4m8iYIWAroio59fxS4XbksF-7zGsF6Fj2adGRq7nKv-HwRqU8WmqA-NXfScnZ/exec";
const EVENTS = [
  ["ratjaga","Ratjaga","23 January"],
  ["telmayan","Telmayan Mandap","24 January"],
  ["haldi","Haldi","24 January"],
  ["mehendi","Mehendi","24 January"],
  ["sangeet","Sangeet","24 January"],
  ["shadi","Shadi","25 January"],
  ["reception","Reception","25 January"]
];
async function api(data) {
  if (!SCRIPT_URL.startsWith("https://")) throw new Error("The site isn't connected yet. Please tell the family.");
  let res;
  try { res = await (await fetch(SCRIPT_URL, { method: "POST", body: JSON.stringify(data) })).json(); }
  catch (e) { throw new Error("Couldn't connect. Check your internet and try again."); }
  if (!res.ok) throw new Error(res.error);
  return res;
}
const $ = id => document.getElementById(id);
function el(tag, props = {}, ...kids) { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; }
function photo(p, caption) {
  return el("a", { href: "https://drive.google.com/file/d/" + p.id + "/view", target: "_blank" },
    el("img", { src: "https://drive.google.com/thumbnail?id=" + p.id + "&sz=w600", loading: "lazy", alt: "Photo by " + p.name }),
    el("span", { textContent: caption || p.name }));
}
