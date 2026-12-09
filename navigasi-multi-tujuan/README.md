# Navigasi Multi Tujuan

Aplikasi web untuk memilih satu titik awal dan beberapa tujuan pada peta, menentukan urutan kunjungan, lalu menampilkan rute jalan beserta jarak tempuhnya. Aplikasi ini ditujukan sebagai implementasi pembelajaran struktur data dan algoritma pencarian jalur.

## Fitur

- Pemilihan titik awal dan tujuan langsung pada peta interaktif.
- Dua metode penentuan rute:
  - **Sesuai Urutan**: mempertahankan urutan titik yang dipilih pengguna.
  - **Otomatis (Greedy)**: memilih tujuan terdekat berikutnya menggunakan jarak Haversine.
- Perhitungan rute jalan melalui OSRM untuk profil berkendara.
- Penampilan total jarak dan jarak setiap ruas perjalanan.
- Tombol **Undo** untuk menghapus titik terakhir.
- Tombol **Ulangi Pilih Titik** untuk menghapus seluruh titik.
- Tampilan jaringan hubungan antar-titik sebagai garis putus-putus.
- Marker titik awal dan tujuan pada peta.

## Teknologi

- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- [Leaflet](https://leafletjs.com/)
- [Leaflet Routing Machine](https://www.liedman.net/leaflet-routing-machine/)
- [OSRM](https://project-osrm.org/)
- [OpenStreetMap](https://www.openstreetmap.org/)
- [Vitest](https://vitest.dev/)

## Persyaratan

- Node.js versi 18 atau lebih baru.
- npm.
- Koneksi internet untuk memuat peta OpenStreetMap dan layanan rute OSRM.

## Instalasi

```bash
npm install
```

## Menjalankan Aplikasi

```bash
npm run dev
```

Buka alamat yang ditampilkan Vite, biasanya `http://localhost:5173`.

## Cara Menggunakan

1. Klik peta untuk memilih titik.
2. Titik pertama yang dipilih akan menjadi titik awal.
3. Titik berikutnya akan menjadi tujuan kunjungan.
4. Pilih salah satu mode:
   - **Sesuai Urutan** untuk mempertahankan urutan klik.
   - **Otomatis (Greedy)** untuk memilih tujuan terdekat secara berurutan.
5. Lihat total jarak dan rincian jarak per ruas pada panel hasil.

Gunakan **Tampilkan Jaringan Graf** untuk melihat semua hubungan antar-titik. Gunakan **Undo** untuk menghapus titik terakhir atau **Ulangi Pilih Titik** untuk menghapus seluruh pilihan.

## Struktur Proyek

```text
navigasi-multi-tujuan/
├── src/
│   ├── components/
│   │   ├── ControlPanel.tsx    # Tampilan panel dan hasil perjalanan
│   │   └── MapView.tsx         # Inisialisasi peta dan marker Leaflet
│   ├── core/
│   │   ├── dijkstra.ts         # Algoritma Dijkstra
│   │   ├── graph.ts            # Pembentukan graf berbobot
│   │   ├── greedy.ts           # Urutan tujuan greedy dan Haversine
│   │   ├── routeSummary.ts     # Penghitungan jarak tiap ruas
│   │   ├── router.ts           # Integrasi OSRM/Leaflet Routing Machine
│   │   ├── traversal.ts        # Algoritma BFS dan DFS
│   │   └── types.ts            # Tipe dan struktur data bersama
│   ├── data/
│   │   └── surabayaGraph.ts    # Contoh data graf Surabaya
│   ├── main.ts                 # Penghubung antarmuka dan logika aplikasi
│   └── style.css               # Gaya antarmuka
├── test/
│   └── core.test.ts            # Pengujian fungsi inti algoritma
├── index.html
├── package.json
└── vite.config.ts
```

## Algoritma dan Implementasi

- **Graf** direpresentasikan sebagai adjacency list melalui `Map<string, Map<string, number>>`.
- **Dijkstra** mencari lintasan dengan biaya terendah pada graf berbobot.
- **BFS** menelusuri graf berdasarkan tingkat kedalaman.
- **DFS** menelusuri cabang graf secara mendalam.
- **Greedy** memilih tujuan yang memiliki jarak Haversine terdekat dari titik saat ini. Urutan ini bersifat heuristik dan tidak menjamin jarak jalan terpendek secara global.
- **OSRM** menghitung rute jalan aktual setelah urutan kunjungan ditentukan.

## Build Produksi

```bash
npm run build
```

Hasil build akan tersedia pada direktori `dist/`.

## Menjalankan Pengujian

```bash
npm test -- --run
```

Pengujian mencakup Dijkstra, validasi graf, greedy route, BFS/DFS, dan penghitungan jarak per ruas.

## Catatan

- OSRM dapat menolak permintaan atau kehilangan koneksi ketika internet tidak tersedia.
- Kinerja dan ketersediaan jalur bergantung pada layanan OSRM publik.
- Data peta © OpenStreetMap contributors.