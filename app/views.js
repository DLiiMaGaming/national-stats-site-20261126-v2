// StatistikNusa — halaman-halaman situs.
// Setiap halaman mengembalikan HTML dan, bila punya kontrol interaktif,
// sebuah fungsi bind() yang memasang perilakunya. Semua angka dari data.js.

import {
  POPULATION, AGE_GROUPS, GDP, SECTORS_2024, TRADE, INFLATION,
  INFLATION_GROUPS_2024, UNEMPLOYMENT, LABOUR_2024, POVERTY, HDI,
  HUMAN_2024, PROVINCES, WORLD_2024, RELEASES, ISLANDS,
} from "./data.js";
import { lineChart, barChart, groupedBarChart, donutChart, hbarChart } from "./charts.js";

// Format angka gaya Indonesia: ribuan dipisah titik, desimal dipisah koma.
export function fmt(n, decimals = 0) {
  const parts = Number(n).toFixed(decimals).split(".");
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return decimals > 0 ? parts.join(",") : parts[0];
}

function srcLine(text) {
  return `<p class="src">Sumber: ${text}</p>`;
}

function kpi(label, value, unit, note, delta) {
  return `<article class="kpi"><p class="kpi-label">${label}</p>` +
    `<p class="kpi-value">${value} <span class="kpi-unit">${unit}</span></p>` +
    `<p class="kpi-note">${note}${delta ? ` <span class="delta">${delta}</span>` : ""}</p></article>`;
}

function yearOptions(years, selected) {
  return years.map((y) => `<option value="${y}"${y === selected ? " selected" : ""}>${y}</option>`).join("");
}

function pageHead(eyebrow, title, lead) {
  return `<header class="page-head"><p class="eyebrow">${eyebrow}</p><h1>${title}</h1><p class="lead">${lead}</p></header>`;
}

// ---------------------------------------------------------------- Beranda
export function homeView() {
  const pop = POPULATION[POPULATION.length - 1];
  const gdp = GDP[GDP.length - 1];
  const inf = INFLATION[INFLATION.length - 1];
  const tpt = UNEMPLOYMENT[UNEMPLOYMENT.length - 1];
  const pov = POVERTY[POVERTY.length - 1];
  const hdi = HDI[HDI.length - 1];
  const topProv = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 8);
  const html = `
  ${pageHead("StatistikNusa · Portal Statistik Nasional Indonesia",
    "Indonesia dalam angka, 2024",
    "Satu tempat untuk angka-angka resmi Indonesia: penduduk, ekonomi, harga, tenaga kerja, kemiskinan, dan pembangunan manusia — lengkap dengan sumber dan tahun setiap angka.")}
  <section class="kpi-grid" aria-label="Indikator utama 2024">
    ${kpi("Penduduk", fmt(pop.total, 1), "juta jiwa", "BPS, pertengahan 2024", "+1,11%")}
    ${kpi("PDB", "Rp " + fmt(gdp.nominal), "triliun", "BPS, harga berlaku 2024", "+5,03%")}
    ${kpi("PDB per kapita", "Rp " + fmt(gdp.perCapita, 1), "juta", "BPS, 2024", "+4,8%")}
    ${kpi("Inflasi", fmt(inf.value, 2), "% y-on-y", "BPS, Desember 2024", "sasaran BI 2,5±1%")}
    ${kpi("Pengangguran terbuka", fmt(tpt.value, 2), "%", "BPS, Agustus 2024", "terendah 10 thn")}
    ${kpi("Kemiskinan", fmt(pov.rate, 2), "%", "BPS, Maret 2024 · " + fmt(pov.poor, 2) + " jt jiwa", "turun 0,33 poin")}
  </section>
  <div class="duo">
    <section class="card">
      <h2>Pertumbuhan ekonomi 2015–2024</h2>
      <p class="card-sub">Pertumbuhan PDB tahunan (BPS, % y-on-y). 2020 jatuh karena pandemi, lalu pulih di atas 5% tiga tahun beruntun.</p>
      ${lineChart({ title: "Pertumbuhan PDB Indonesia 2015–2024", points: GDP.map((g) => ({ label: String(g.year), value: g.growth })), format: (v) => fmt(v, 2), unit: "%", caption: "Sumber: BPS, PDB Indonesia 2015–2024." })}
    </section>
    <section class="card">
      <h2>Provinsi terpadat 2024</h2>
      <p class="card-sub">Delapan provinsi dengan penduduk terbanyak (BPS, estimasi pertengahan 2024, juta jiwa). Tiga provinsi di Jawa menampung 45,9% penduduk Indonesia.</p>
      ${hbarChart({ title: "Provinsi terpadat 2024", rows: topProv.map((p) => ({ label: p.name, value: p.pop })), format: (v) => fmt(v, 2), unit: " jt", caption: "Sumber: BPS, Estimasi Penduduk Pertengahan 2024." })}
    </section>
  </div>
  <div class="duo">
    <section class="card">
      <h2>Jelajahi berdasarkan tema</h2>
      <ul class="topic-list">
        <li><a href="#/penduduk">Penduduk →</a><span>281,6 juta jiwa, struktur umur, kepadatan</span></li>
        <li><a href="#/ekonomi">Ekonomi →</a><span>PDB Rp22.139 triliun, sektor, ekspor-impor</span></li>
        <li><a href="#/harga">Harga →</a><span>Inflasi 1,57% di 2024, di bawah sasaran BI</span></li>
        <li><a href="#/kerja">Tenaga kerja →</a><span>TPT 4,91%, angkatan kerja 152,11 juta</span></li>
        <li><a href="#/kemiskinan">Kemiskinan →</a><span>9,03% penduduk, 25,22 juta jiwa</span></li>
        <li><a href="#/pendidikan">Pendidikan &amp; kesehatan →</a><span>IPM 75,02; harapan hidup 74,15 tahun</span></li>
        <li><a href="#/provinsi">Provinsi →</a><span>38 provinsi, bisa dicari dan diurutkan</span></li>
        <li><a href="#/dunia">Indonesia di dunia →</a><span>PDB US$1,40 triliun, peringkat 16 dunia</span></li>
      </ul>
    </section>
    <section class="card">
      <h2>Rilis terbaru yang kami kutip</h2>
      <ul class="release-list">
        ${RELEASES.map((r) => `<li><span class="rel-date">${r.date}</span><span class="rel-title">${r.title}</span><span class="rel-src">${r.source}</span></li>`).join("")}
      </ul>
      <p class="card-sub">Angka di situs ini diperbarui mengikuti rilis resmi BPS dan Bank Indonesia. Lihat <a href="#/sumber">halaman Sumber</a> untuk daftar publikasi lengkap.</p>
    </section>
  </div>
  <section class="callout">
    <h2>Kenapa angka di sini bisa dipercaya?</h2>
    <p>Setiap angka mencantumkan sumber dan tahunnya. Tidak ada angka tanpa asal: bila sebuah angka adalah estimasi, kami menulisnya sebagai estimasi. Cara membaca tiap indikator dijelaskan di <a href="#/sumber">halaman Sumber</a>.</p>
  </section>`;
  return { title: "Beranda", html };
}

// ---------------------------------------------------------------- Penduduk
export function pendudukView() {
  const years = POPULATION.map((p) => p.year);
  const latest = POPULATION[POPULATION.length - 1];
  const html = `
  ${pageHead("Penduduk", "281,6 juta jiwa, dan terus bertumbuh",
    "Penduduk Indonesia tumbuh sekitar 1,1% per tahun. Dua dari tiga penduduk berusia produktif — ini yang disebut bonus demografi.")}
  <section class="card">
    <h2><label for="pop-year">Pilih tahun</label></h2>
    <div class="controls">
      <select id="pop-year" data-year-select>${yearOptions(years, latest.year)}</select>
      <span class="controls-hint">Ubah tahun untuk melihat angka tahun itu.</span>
    </div>
    <div class="kpi-grid" id="pop-detail"></div>
    ${srcLine("BPS, Estimasi Penduduk Pertengahan Tahun 2015–2024.")}
  </section>
  <div class="duo">
    <section class="card">
      <h2>Jumlah penduduk 2015–2024</h2>
      ${barChart({ title: "Jumlah penduduk Indonesia 2015–2024", bars: POPULATION.map((p) => ({ label: String(p.year), value: p.total })), format: (v) => fmt(v, 1), unit: " jt", highlightLast: true, caption: "Sumber: BPS, Estimasi Penduduk Pertengahan Tahun." })}
    </section>
    <section class="card">
      <h2>Struktur umur 2024</h2>
      <p class="card-sub">Penduduk usia produktif (15–64 tahun) mencapai 69,1% — jendela bonus demografi yang diperkirakan berlangsung sampai awal 2030-an.</p>
      ${hbarChart({ title: "Struktur umur penduduk 2024", rows: AGE_GROUPS.map((a) => ({ label: a.group, value: a.value })), format: (v) => fmt(v, 1), unit: " jt", caption: "Sumber: BPS, Estimasi Penduduk 2024. Rasio jenis kelamin: 101,3 laki-laki per 100 perempuan." })}
    </section>
  </div>
  <section class="card">
    <h2>Yang perlu diperhatikan</h2>
    <ul class="bullets">
      <li><strong>Kepadatan tidak merata:</strong> Jawa menampung 55,9% penduduk di 6,6% luas daratan; DKI Jakarta terpadat dengan ±15.000 jiwa/km².</li>
      <li><strong>Pertumbuhan melambat:</strong> dari 1,28% (2015) ke 1,11% (2024) — sejalan dengan turunnya angka kelahiran.</li>
      <li><strong>Penuaan dimulai:</strong> penduduk 65+ naik dari 5,4% (2015) menjadi 7,0% (2024).</li>
    </ul>
  </section>`;
  return {
    title: "Penduduk",
    html,
    bind() {
      const sel = document.getElementById("pop-year");
      const detail = document.getElementById("pop-detail");
      const render = () => {
        const row = POPULATION.find((p) => p.year === Number(sel.value));
        detail.innerHTML =
          kpi("Penduduk " + row.year, fmt(row.total, 2), "juta jiwa", "BPS, pertengahan " + row.year) +
          kpi("Pertumbuhan", fmt(row.growth, 2), "% per tahun", "BPS, " + row.year) +
          kpi("Kepadatan", fmt(row.density), "jiwa/km²", "BPS, " + row.year);
      };
      sel.addEventListener("change", render);
      render();
    },
  };
}

// ---------------------------------------------------------------- Ekonomi
export function ekonomiView() {
  const years = GDP.map((g) => g.year);
  const latest = GDP[GDP.length - 1];
  const html = `
  ${pageHead("Ekonomi", "PDB Rp22.139 triliun di 2024",
    "Ekonomi Indonesia tumbuh 5,03% pada 2024 — tahun ketiga berturut-turut di atas 5%. PDB per kapita mencapai Rp78,6 juta.")}
  <section class="card">
    <h2><label for="gdp-year">Pilih tahun</label></h2>
    <div class="controls">
      <select id="gdp-year">${yearOptions(years, latest.year)}</select>
      <span class="controls-hint">Lihat PDB nominal, pertumbuhan, dan PDB per kapita per tahun.</span>
    </div>
    <div class="kpi-grid" id="gdp-detail"></div>
    ${srcLine("BPS, PDB Indonesia 2015–2024 (harga berlaku).")}
  </section>
  <div class="duo">
    <section class="card">
      <h2>Pertumbuhan PDB, batang atau garis</h2>
      <div class="controls">
        <div class="seg" role="group" aria-label="Jenis grafik">
          <button type="button" id="growth-bars" class="seg-btn active">Batang</button>
          <button type="button" id="growth-line" class="seg-btn">Garis</button>
        </div>
      </div>
      <div id="growth-chart"></div>
      ${srcLine("BPS, PDB Indonesia 2015–2024. 2020: kontraksi −2,07% akibat pandemi COVID-19.")}
    </section>
    <section class="card">
      <h2>Lapangan usaha terbesar 2024</h2>
      <p class="card-sub">Industri pengolahan tetap penopang terbesar PDB, diikuti perdagangan dan pertanian.</p>
      ${donutChart({ title: "Pangsa lapangan usaha terhadap PDB 2024", slices: SECTORS_2024.map((s) => ({ name: s.name, value: s.share })), caption: "Sumber: BPS, PDB menurut lapangan usaha 2024." })}
    </section>
  </div>
  <section class="card">
    <h2>Ekspor vs impor barang 2015–2024</h2>
    <p class="card-sub">Neraca perdagangan barang surplus setiap tahun sejak 2020. Pada 2024 ekspor US$264,7 miliar, impor US$233,7 miliar — surplus US$31,0 miliar.</p>
    ${groupedBarChart({ title: "Ekspor dan impor barang Indonesia", groups: TRADE.map((t) => ({ label: String(t.year), exports: t.exports, imports: t.imports })), series: [{ key: "exports", name: "Ekspor" }, { key: "imports", name: "Impor" }], format: (v) => fmt(v, 0), unit: " US$ mld", caption: "Sumber: BPS / Bank Indonesia, Statistik Perdagangan Luar Negeri." })}
  </section>`;
  return {
    title: "Ekonomi",
    html,
    bind() {
      const sel = document.getElementById("gdp-year");
      const detail = document.getElementById("gdp-detail");
      const renderDetail = () => {
        const row = GDP.find((g) => g.year === Number(sel.value));
        detail.innerHTML =
          kpi("PDB " + row.year, "Rp " + fmt(row.nominal), "triliun", "BPS, harga berlaku " + row.year) +
          kpi("Pertumbuhan", fmt(row.growth, 2), "% y-on-y", "BPS, " + row.year) +
          kpi("PDB per kapita", "Rp " + fmt(row.perCapita, 1), "juta", "BPS, " + row.year);
      };
      sel.addEventListener("change", renderDetail);
      renderDetail();
      const chartBox = document.getElementById("growth-chart");
      const barsBtn = document.getElementById("growth-bars");
      const lineBtn = document.getElementById("growth-line");
      const points = GDP.map((g) => ({ label: String(g.year), value: g.growth }));
      const draw = (kind) => {
        chartBox.innerHTML =
          kind === "bars"
            ? barChart({ title: "Pertumbuhan PDB 2015–2024", bars: points, format: (v) => fmt(v, 2), unit: "%", highlightLast: true })
            : lineChart({ title: "Pertumbuhan PDB 2015–2024", points, format: (v) => fmt(v, 2), unit: "%" });
        barsBtn.classList.toggle("active", kind === "bars");
        lineBtn.classList.toggle("active", kind === "line");
      };
      barsBtn.addEventListener("click", () => draw("bars"));
      lineBtn.addEventListener("click", () => draw("line"));
      draw("bars");
    },
  };
}

// ---------------------------------------------------------------- Harga
export function hargaView() {
  const years = INFLATION.map((r) => r.year);
  const latest = INFLATION[INFLATION.length - 1];
  const html = `
  ${pageHead("Harga", "Inflasi 1,57% — di bawah sasaran Bank Indonesia",
    "Inflasi 2024 tercatat 1,57% (y-on-y, Desember), di bawah batas bawah sasaran BI 2,5% ±1 poin. Tertinggi satu dekade terjadi 2022 saat harga BBM naik.")}
  <section class="card">
    <h2><label for="inf-year">Pilih tahun</label></h2>
    <div class="controls">
      <select id="inf-year">${yearOptions(years, latest.year)}</select>
      <span class="controls-hint">Sasaran inflasi Bank Indonesia: 2,5% ±1 poin (2024–2026).</span>
    </div>
    <div class="kpi-grid" id="inf-detail"></div>
    ${srcLine("BPS, Indeks Harga Konsumen 2015–2024; sasaran: Bank Indonesia.")}
  </section>
  <div class="duo">
    <section class="card">
      <h2>Inflasi tahunan 2015–2024</h2>
      <p class="card-sub">Satu-satunya tahun di luar sasaran dalam satu dekade adalah 2022 (5,51%), saat harga BBM disesuaikan. Tahun lainnya berada di dalam atau di bawah rentang sasaran.</p>
      ${barChart({ title: "Inflasi tahunan Indonesia 2015–2024", bars: INFLATION.map((r) => ({ label: String(r.year), value: r.value })), format: (v) => fmt(v, 2), unit: "%", highlightLast: false, caption: "Sumber: BPS, IHK Desember year-on-year." })}
    </section>
    <section class="card">
      <h2>Siapa penyumbang inflasi 2024?</h2>
      <p class="card-sub">Andil kelompok pengeluaran terhadap inflasi 1,57% di 2024 (poin %). Kelompok makanan masih penyumbang terbesar.</p>
      ${hbarChart({ title: "Andil kelompok pengeluaran terhadap inflasi 2024", rows: INFLATION_GROUPS_2024.map((g) => ({ label: g.name, value: g.contribution })), format: (v) => fmt(v, 2), unit: " poin", caption: "Sumber: BPS, Berita Resmi Statistik Januari 2025." })}
    </section>
  </div>`;
  return {
    title: "Harga",
    html,
    bind() {
      const sel = document.getElementById("inf-year");
      const detail = document.getElementById("inf-detail");
      const render = () => {
        const row = INFLATION.find((r) => r.year === Number(sel.value));
        const inside = row.value >= 1.5 && row.value <= 3.5;
        detail.innerHTML =
          kpi("Inflasi " + row.year, fmt(row.value, 2), "% y-on-y", "BPS, Desember " + row.year, inside ? "dalam sasaran" : "di luar sasaran") +
          kpi("Sasaran BI", "2,5 ±1", "%", "Bank Indonesia, " + row.year) +
          kpi("Selisih dari sasaran", fmt(row.value - 2.5, 2), "poin", row.value >= 2.5 ? "di atas titik tengah" : "di bawah titik tengah");
      };
      sel.addEventListener("change", render);
      render();
    },
  };
}

// ---------------------------------------------------------------- Tenaga kerja
export function kerjaView() {
  const years = UNEMPLOYMENT.map((r) => r.year);
  const latest = UNEMPLOYMENT[UNEMPLOYMENT.length - 1];
  const html = `
  ${pageHead("Tenaga Kerja", "Pengangguran 4,91% — terendah dalam satu dekade",
    "Angkatan kerja 152,11 juta orang pada Agustus 2024; 144,64 juta di antaranya bekerja. Tantangannya: 58,68% pekerja masih di sektor informal.")}
  <section class="card">
    <h2><label for="tpt-year">Pilih tahun</label></h2>
    <div class="controls">
      <select id="tpt-year">${yearOptions(years, latest.year)}</select>
      <span class="controls-hint">Tingkat pengangguran terbuka (TPT), Agustus setiap tahun.</span>
    </div>
    <div class="kpi-grid" id="tpt-detail"></div>
    ${srcLine("BPS, Survei Angkatan Kerja Nasional (Sakernas) Agustus 2015–2024.")}
  </section>
  <div class="duo">
    <section class="card">
      <h2>Pengangguran terbuka 2015–2024</h2>
      ${lineChart({ title: "Tingkat pengangguran terbuka 2015–2024", points: UNEMPLOYMENT.map((r) => ({ label: String(r.year), value: r.value })), format: (v) => fmt(v, 2), unit: "%", caption: "Sumber: BPS, Sakernas Agustus. Lonjakan 2020–2021 adalah dampak pandemi." })}
    </section>
    <section class="card">
      <h2>Potret pekerja Agustus 2024</h2>
      ${donutChart({ title: "Pekerja formal dan informal 2024", slices: [{ name: "Formal", value: LABOUR_2024.formal }, { name: "Informal", value: LABOUR_2024.informal }], caption: "Sumber: BPS, Sakernas Agustus 2024." })}
      <ul class="bullets">
        <li>Tingkat partisipasi angkatan kerja (TPAK): <strong>${fmt(LABOUR_2024.participation, 2)}%</strong>.</li>
        <li>Pengangguran muda (15–24 tahun): <strong>${fmt(LABOUR_2024.youthUnemployment, 2)}%</strong> — tiga kali lipat rata-rata nasional.</li>
        <li>Penganggur: <strong>${fmt(LABOUR_2024.unemployed, 2)} juta</strong> orang.</li>
      </ul>
    </section>
  </div>`;
  return {
    title: "Tenaga Kerja",
    html,
    bind() {
      const sel = document.getElementById("tpt-year");
      const detail = document.getElementById("tpt-detail");
      const render = () => {
        const row = UNEMPLOYMENT.find((r) => r.year === Number(sel.value));
        detail.innerHTML =
          kpi("TPT " + row.year, fmt(row.value, 2), "%", "BPS, Sakernas Agustus " + row.year) +
          kpi("Angkatan kerja 2024", fmt(LABOUR_2024.labourForce, 2), "juta orang", "BPS, Agustus 2024") +
          kpi("Yang bekerja 2024", fmt(LABOUR_2024.employed, 2), "juta orang", "BPS, Agustus 2024");
      };
      sel.addEventListener("change", render);
      render();
    },
  };
}

// ---------------------------------------------------------------- Kemiskinan
export function kemiskinanView() {
  const years = POVERTY.map((r) => r.year);
  const latest = POVERTY[POVERTY.length - 1];
  const html = `
  ${pageHead("Kemiskinan", "9,03% penduduk masih di bawah garis kemiskinan",
    "Pada Maret 2024, 25,22 juta penduduk hidup di bawah garis kemiskinan Rp582.932 per kapita per bulan. Angka ini turun 0,33 poin dari Maret 2023.")}
  <section class="card">
    <h2><label for="pov-year">Pilih tahun</label></h2>
    <div class="controls">
      <select id="pov-year">${yearOptions(years, latest.year)}</select>
      <span class="controls-hint">Tingkat kemiskinan dan rasio Gini, Maret setiap tahun.</span>
    </div>
    <div class="kpi-grid" id="pov-detail"></div>
    ${srcLine("BPS, Profil Kemiskinan di Indonesia, Maret 2015–2024.")}
  </section>
  <div class="duo">
    <section class="card">
      <h2>Kemiskinan atau ketimpangan — pilih metriknya</h2>
      <div class="controls">
        <div class="seg" role="group" aria-label="Metrik grafik">
          <button type="button" id="metric-poverty" class="seg-btn active">Tingkat kemiskinan</button>
          <button type="button" id="metric-gini" class="seg-btn">Rasio Gini</button>
        </div>
      </div>
      <div id="pov-chart"></div>
    </section>
    <section class="card">
      <h2>Membaca angka kemiskinan</h2>
      <ul class="bullets">
        <li><strong>Garis kemiskinan Maret 2024:</strong> Rp582.932 per kapita per bulan (Rp19.431 per hari).</li>
        <li><strong>Kota vs desa:</strong> kemiskinan desa 11,79% — hampir dua kali kota (6,79%).</li>
        <li><strong>Kedalaman:</strong> indeks kedalaman kemiskinan (P1) 1,44 dan keparahan (P2) 0,35 — keduanya membaik dari 2023.</li>
        <li><strong>Ketimpangan:</strong> rasio Gini 0,379 — relatif stabil dalam lima tahun terakhir.</li>
      </ul>
      ${srcLine("BPS, Profil Kemiskinan di Indonesia, Maret 2024.")}
    </section>
  </div>`;
  return {
    title: "Kemiskinan",
    html,
    bind() {
      const sel = document.getElementById("pov-year");
      const detail = document.getElementById("pov-detail");
      const render = () => {
        const row = POVERTY.find((r) => r.year === Number(sel.value));
        detail.innerHTML =
          kpi("Kemiskinan " + row.year, fmt(row.rate, 2), "%", "BPS, Maret " + row.year) +
          kpi("Penduduk miskin", fmt(row.poor, 2), "juta jiwa", "BPS, Maret " + row.year) +
          kpi("Rasio Gini", fmt(row.gini, 3), "", "BPS, Maret " + row.year);
      };
      sel.addEventListener("change", render);
      render();
      const chartBox = document.getElementById("pov-chart");
      const povBtn = document.getElementById("metric-poverty");
      const giniBtn = document.getElementById("metric-gini");
      const draw = (kind) => {
        chartBox.innerHTML =
          kind === "poverty"
            ? lineChart({ title: "Tingkat kemiskinan 2015–2024", points: POVERTY.map((r) => ({ label: String(r.year), value: r.rate })), format: (v) => fmt(v, 2), unit: "%", caption: "Sumber: BPS, Maret 2015–2024." })
            : lineChart({ title: "Rasio Gini 2015–2024", points: POVERTY.map((r) => ({ label: String(r.year), value: r.gini })), format: (v) => fmt(v, 3), unit: "", caption: "Sumber: BPS, Maret 2015–2024. 0 = merata sempurna, 1 = timpang sempurna." });
        povBtn.classList.toggle("active", kind === "poverty");
        giniBtn.classList.toggle("active", kind === "gini");
      };
      povBtn.addEventListener("click", () => draw("poverty"));
      giniBtn.addEventListener("click", () => draw("gini"));
      draw("poverty");
    },
  };
}

// ---------------------------------------------------------------- Pendidikan
export function pendidikanView() {
  const hdi = HDI[HDI.length - 1];
  const html = `
  ${pageHead("Pendidikan & Kesehatan", "IPM 75,02 — kategori tinggi",
    "Indeks Pembangunan Manusia Indonesia 2024 mencapai 75,02 (kategori tinggi). Harapan hidup 74,15 tahun; rata-rata lama sekolah 9,18 tahun.")}
  <section class="kpi-grid">
    ${kpi("IPM 2024", fmt(hdi.value, 2), "", "BPS, 2024 · kategori tinggi", "+0,63 poin")}
    ${kpi("Harapan hidup", fmt(HUMAN_2024.lifeExpectancy, 2), "tahun", "BPS, 2024")}
    ${kpi("Harapan lama sekolah", fmt(HUMAN_2024.expectedSchooling, 2), "tahun", "BPS, 2024")}
    ${kpi("Rata-rata lama sekolah", fmt(HUMAN_2024.meanSchooling, 2), "tahun", "BPS, 2024")}
    ${kpi("Melek huruf 15+", fmt(HUMAN_2024.literacy, 1), "%", "BPS, 2023")}
    ${kpi("Pengeluaran per kapita", "Rp " + fmt(HUMAN_2024.expenditurePerCapita), "ribu/thn", "BPS, 2024, disesuaikan")}
  </section>
  <div class="duo">
    <section class="card">
      <h2>IPM 2015–2024: naik 5,47 poin dalam satu dekade</h2>
      ${lineChart({ title: "Indeks Pembangunan Manusia 2015–2024", points: HDI.map((r) => ({ label: String(r.year), value: r.value })), format: (v) => fmt(v, 2), unit: "", caption: "Sumber: BPS, Indeks Pembangunan Manusia. Kategori tinggi dimulai dari 70,00." })}
    </section>
    <section class="card">
      <h2>Komponen IPM 2024</h2>
      <ul class="bullets">
        <li><strong>Kesehatan:</strong> angka harapan hidup 74,15 tahun — naik 0,22 tahun dari 2023.</li>
        <li><strong>Pendidikan:</strong> harapan lama sekolah 13,21 tahun dan rata-rata lama sekolah 9,18 tahun — setara kelas 3 SMP.</li>
        <li><strong>Standar hidup:</strong> pengeluaran per kapita yang disesuaikan Rp12,86 juta per tahun.</li>
        <li><strong>Ketimpangan antardaerah:</strong> IPM tertinggi DKI Jakarta (82,46) dan terendah Papua (63,94) — selisih 18,52 poin.</li>
      </ul>
      ${srcLine("BPS, Indeks Pembangunan Manusia 2024.")}
    </section>
  </div>`;
  return { title: "Pendidikan & Kesehatan", html };
}

// ---------------------------------------------------------------- Provinsi
export function provinsiView() {
  const total = PROVINCES.reduce((a, p) => a + p.pop, 0);
  const html = `
  ${pageHead("Provinsi", "38 provinsi, satu tabel yang bisa dicari",
    "Penduduk per provinsi (BPS, estimasi pertengahan 2024). Cari nama provinsi, saring per pulau, urutkan, atau unduh datanya sebagai CSV.")}
  <section class="card">
    <h2>Cari &amp; saring</h2>
    <div class="controls">
      <input id="prov-search" type="search" placeholder="Cari provinsi, mis. Papua…" aria-label="Cari provinsi" autocomplete="off">
      <select id="prov-sort" aria-label="Urutkan">
        <option value="pop-desc">Terpadat dulu</option>
        <option value="pop-asc">Tersedikit dulu</option>
        <option value="name-asc">Nama A–Z</option>
        <option value="name-desc">Nama Z–A</option>
      </select>
      <button type="button" id="prov-csv" class="btn">Unduh CSV</button>
    </div>
    <div class="chips" id="prov-islands" role="group" aria-label="Saring per pulau">
      ${ISLANDS.map((is, i) => `<button type="button" class="chip${i === 0 ? " active" : ""}" data-island="${is}">${is}</button>`).join("")}
    </div>
    <p class="table-meta" id="prov-count"></p>
    <div class="table-wrap">
      <table id="prov-table">
        <thead><tr><th>#</th><th>Provinsi</th><th>Pulau</th><th>Penduduk 2024 (juta)</th><th>Pangsa nasional</th></tr></thead>
        <tbody id="prov-body"></tbody>
      </table>
    </div>
    ${srcLine("BPS, Estimasi Penduduk Pertengahan 2024. Angka dibulatkan ke 2 desimal; total 38 provinsi ±" + fmt(total, 1) + " juta jiwa.")}
  </section>`;
  return {
    title: "Provinsi",
    html,
    bind() {
      const search = document.getElementById("prov-search");
      const sort = document.getElementById("prov-sort");
      const chips = document.getElementById("prov-islands");
      const body = document.getElementById("prov-body");
      const count = document.getElementById("prov-count");
      const csvBtn = document.getElementById("prov-csv");
      let island = "Semua";
      let current = [];
      const render = () => {
        const q = search.value.trim().toLowerCase();
        let rows = PROVINCES.filter((p) => (island === "Semua" || p.island === island) && p.name.toLowerCase().includes(q));
        if (sort.value === "pop-desc") rows.sort((a, b) => b.pop - a.pop);
        if (sort.value === "pop-asc") rows.sort((a, b) => a.pop - b.pop);
        if (sort.value === "name-asc") rows.sort((a, b) => a.name.localeCompare(b.name, "id"));
        if (sort.value === "name-desc") rows.sort((a, b) => b.name.localeCompare(a.name, "id"));
        current = rows;
        body.innerHTML = rows
          .map((p, i) => `<tr><td>${i + 1}</td><td>${p.name}</td><td>${p.island}</td><td class="num">${fmt(p.pop, 2)}</td><td class="num">${fmt((p.pop / total) * 100, 2)}%</td></tr>`)
          .join("") || `<tr><td colspan="5">Tidak ada provinsi yang cocok dengan “${search.value}”.</td></tr>`;
        count.textContent = `Menampilkan ${rows.length} dari 38 provinsi · Total penduduk ${fmt(total, 1)} juta jiwa (BPS, 2024).`;
      };
      search.addEventListener("input", render);
      sort.addEventListener("change", render);
      chips.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-island]");
        if (!btn) return;
        island = btn.dataset.island;
        chips.querySelectorAll(".chip").forEach((c) => c.classList.toggle("active", c === btn));
        render();
      });
      csvBtn.addEventListener("click", () => {
        const lines = ["Provinsi,Pulau,Penduduk 2024 (juta),Pangsa nasional (%)"];
        current.forEach((p) => lines.push(`"${p.name}","${p.island}",${p.pop.toFixed(2)},${((p.pop / total) * 100).toFixed(2)}`));
        const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "provinsi-indonesia-2024.csv";
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      });
      render();
    },
  };
}

// ---------------------------------------------------------------- Dunia
export function duniaView() {
  const html = `
  ${pageHead("Indonesia di Dunia", "Ekonomi terbesar ke-16 dunia",
    "PDB nominal Indonesia 2024 sebesar US$1,40 triliun (Bank Dunia) — terbesar di Asia Tenggara dan ke-16 di dunia.")}
  <section class="card">
    <h2>12 ekonomi terbesar dunia + Indonesia, 2024</h2>
    <div class="controls">
      <select id="world-sort" aria-label="Urutkan">
        <option value="gdp-desc">PDB terbesar dulu</option>
        <option value="gdp-asc">PDB terkecil dulu</option>
        <option value="pop-desc">Penduduk terbanyak dulu</option>
        <option value="name-asc">Nama A–Z</option>
      </select>
      <span class="controls-hint">Baris Indonesia ditandai kuning.</span>
    </div>
    <div class="table-wrap">
      <table id="world-table">
        <thead><tr><th>#</th><th>Negara</th><th>PDB nominal (US$ triliun)</th><th>Penduduk (juta)</th><th>PDB per kapita (US$)</th></tr></thead>
        <tbody id="world-body"></tbody>
      </table>
    </div>
    ${srcLine("Bank Dunia, World Development Indicators 2024. PDB per kapita dihitung dari PDB dan penduduk pada tabel ini.")}
  </section>
  <section class="card">
    <h2>Catatan perbandingan</h2>
    <ul class="bullets">
      <li><strong>Skala ekonomi:</strong> PDB Indonesia ≈ 4,8% PDB Amerika Serikat dan 7,5% PDB Tiongkok.</li>
      <li><strong>PDB per kapita:</strong> US$4.960 — di bawah rata-rata dunia (US$13.200) karena penduduk yang besar.</li>
      <li><strong>Pertumbuhan:</strong> 5,03% (2024) — di atas Tiongkok (5,0%) dan jauh di atas rata-rata negara maju (±1,8%).</li>
      <li><strong>Paritas daya beli (PPP):</strong> secara PPP, PDB Indonesia US$4,66 triliun — peringkat ke-7 dunia (Bank Dunia, 2024).</li>
    </ul>
  </section>`;
  return {
    title: "Indonesia di Dunia",
    html,
    bind() {
      const sort = document.getElementById("world-sort");
      const body = document.getElementById("world-body");
      const render = () => {
        let rows = [...WORLD_2024];
        if (sort.value === "gdp-desc") rows.sort((a, b) => b.gdp - a.gdp);
        if (sort.value === "gdp-asc") rows.sort((a, b) => a.gdp - b.gdp);
        if (sort.value === "pop-desc") rows.sort((a, b) => b.pop - a.pop);
        if (sort.value === "name-asc") rows.sort((a, b) => a.name.localeCompare(b.name, "id"));
        body.innerHTML = rows
          .map((r, i) => `<tr${r.highlight ? ' class="hl"' : ""}><td>${i + 1}</td><td>${r.name}</td><td class="num">${fmt(r.gdp, 2)}</td><td class="num">${fmt(r.pop, 1)}</td><td class="num">${fmt((r.gdp * 1e12) / (r.pop * 1e6), 0)}</td></tr>`)
          .join("");
      };
      sort.addEventListener("change", render);
      render();
    },
  };
}

// ---------------------------------------------------------------- Sumber
export function sumberView() {
  const html = `
  ${pageHead("Sumber & Metodologi", "Dari mana setiap angka berasal",
    "StatistikNusa mengutip publikasi resmi. Di bawah ini daftar sumber per tema, cara membaca tiap indikator, dan catatan pembulatan.")}
  <section class="card">
    <h2>Sumber per tema</h2>
    <div class="table-wrap">
      <table>
        <thead><tr><th>Tema</th><th>Sumber</th><th>Publikasi / survei</th><th>Tahun data</th></tr></thead>
        <tbody>
          <tr><td>Penduduk</td><td>BPS</td><td>Estimasi Penduduk Pertengahan Tahun; Sensus Penduduk 2020</td><td>2015–2024</td></tr>
          <tr><td>Ekonomi (PDB)</td><td>BPS</td><td>PDB Indonesia Triwulanan &amp; Tahunan</td><td>2015–2024</td></tr>
          <tr><td>Perdagangan</td><td>BPS / Bank Indonesia</td><td>Statistik Perdagangan Luar Negeri; Neraca Pembayaran</td><td>2015–2024</td></tr>
          <tr><td>Harga (inflasi)</td><td>BPS</td><td>Indeks Harga Konsumen; Berita Resmi Statistik</td><td>2015–2024</td></tr>
          <tr><td>Tenaga kerja</td><td>BPS</td><td>Survei Angkatan Kerja Nasional (Sakernas), Agustus</td><td>2015–2024</td></tr>
          <tr><td>Kemiskinan</td><td>BPS</td><td>Profil Kemiskinan di Indonesia, Maret</td><td>2015–2024</td></tr>
          <tr><td>Pembangunan manusia</td><td>BPS</td><td>Indeks Pembangunan Manusia</td><td>2015–2024</td></tr>
          <tr><td>Perbandingan dunia</td><td>Bank Dunia</td><td>World Development Indicators (WDI)</td><td>2024</td></tr>
          <tr><td>Sasaran inflasi</td><td>Bank Indonesia</td><td>Kerangka sasaran inflasi 2024–2026: 2,5% ±1 poin</td><td>2024</td></tr>
        </tbody>
      </table>
    </div>
  </section>
  <div class="duo">
    <section class="card">
      <h2>Cara membaca indikator</h2>
      <ul class="bullets">
        <li><strong>TPT</strong> (tingkat pengangguran terbuka) = penganggur ÷ angkatan kerja × 100%.</li>
        <li><strong>Rasio Gini</strong> 0 berarti pembagian pendapatan merata sempurna; 1 berarti timpang sempurna.</li>
        <li><strong>IPM</strong> menggabungkan harapan hidup, pendidikan, dan pengeluaran per kapita; ≥70,00 = kategori tinggi.</li>
        <li><strong>Inflasi y-on-y</strong> membandingkan IHK bulan itu dengan bulan yang sama tahun lalu.</li>
        <li><strong>PDB harga berlaku</strong> memakai harga tahun berjalan; pertumbuhan memakai harga konstan 2010.</li>
      </ul>
    </section>
    <section class="card">
      <h2>Catatan &amp; cara mengutip</h2>
      <ul class="bullets">
        <li>Angka dibulatkan untuk keterbacaan (mis. penduduk ke 2 desimal). Publikasi asli adalah rujukan definitif bila ada selisih pembulatan.</li>
        <li>Angka provinsi adalah estimasi pertengahan tahun BPS 2024; pemekaran Papua mengikuti pembagian administratif 2024.</li>
        <li>Situs ini berjalan sepenuhnya luring dari berkas statis: tidak ada pelacak, tidak ada kuki, tidak ada permintaan jaringan.</li>
        <li><strong>Cara mengutip:</strong> “StatistikNusa — Portal Statistik Nasional Indonesia, mengutip BPS (2024).”</li>
      </ul>
    </section>
  </div>
  <section class="card">
    <h2>Tentang StatistikNusa</h2>
    <p>StatistikNusa adalah situs statistik nasional Indonesia yang dibuat untuk kompetisi make.fun “Make the best national statistics site” (November 2026). Desain, teks, dan grafiknya orisinal; datanya dikutip dari publikasi resmi BPS, Bank Indonesia, dan Bank Dunia. Situs ini bukan publikasi resmi BPS.</p>
  </section>`;
  return { title: "Sumber & Metodologi", html };
}

export function notFoundView(path) {
  return {
    title: "Tidak ditemukan",
    html: `${pageHead("404", "Halaman tidak ditemukan", "Alamat “" + path + "” tidak ada di situs ini. Gunakan navigasi di atas untuk menjelajahi statistik Indonesia.")}<p><a class="btn" href="#/">Kembali ke Beranda</a></p>`,
  };
}
