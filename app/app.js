// StatistikNusa — router hash dan pemuat halaman.
// Rute: #/ (beranda), #/penduduk, #/ekonomi, #/harga, #/kerja,
// #/kemiskinan, #/pendidikan, #/provinsi, #/dunia, #/sumber.
// Setiap rute memanggil satu view dari views.js, lalu bind() memasang
// kontrol halaman itu. Judul dokumen mengikuti halaman aktif.

import {
  homeView, pendudukView, ekonomiView, hargaView, kerjaView,
  kemiskinanView, pendidikanView, provinsiView, duniaView,
  sumberView, notFoundView,
} from "./views.js";

const ROUTES = {
  "/": homeView,
  "/penduduk": pendudukView,
  "/ekonomi": ekonomiView,
  "/harga": hargaView,
  "/kerja": kerjaView,
  "/kemiskinan": kemiskinanView,
  "/pendidikan": pendidikanView,
  "/provinsi": provinsiView,
  "/dunia": duniaView,
  "/sumber": sumberView,
};

const NAV = [
  { path: "/", label: "Beranda" },
  { path: "/penduduk", label: "Penduduk" },
  { path: "/ekonomi", label: "Ekonomi" },
  { path: "/harga", label: "Harga" },
  { path: "/kerja", label: "Tenaga Kerja" },
  { path: "/kemiskinan", label: "Kemiskinan" },
  { path: "/pendidikan", label: "Pendidikan" },
  { path: "/provinsi", label: "Provinsi" },
  { path: "/dunia", label: "Dunia" },
  { path: "/sumber", label: "Sumber" },
];

function currentPath() {
  const raw = window.location.hash.replace(/^#/, "") || "/";
  const path = raw.split("?")[0];
  return path === "" ? "/" : path;
}

function renderNav(path) {
  const nav = document.getElementById("main-nav");
  nav.innerHTML = NAV.map(
    (n) =>
      `<a href="#${n.path}"${n.path === path ? ' aria-current="page" class="active"' : ""}>${n.label}</a>`
  ).join("");
}

function render() {
  const path = currentPath();
  const makeView = ROUTES[path] || null;
  const view = makeView ? makeView() : notFoundView(path);
  document.getElementById("page").innerHTML = view.html;
  document.title = `${view.title} · StatistikNusa — Statistik Nasional Indonesia`;
  renderNav(path);
  if (view.bind) view.bind();
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", render);
render();
