# Automata dan Table-Driven Construction

## 4.1 Apa itu _automata_?

Kita bisa menata program komputer memecahkan masalahnya dalam cara tertentu. Modul ini akan menggunakan cara tertentu bernama **otomata (_automata_)**, tetapi lebih akuratnya bernama **pemrograman berbasis otomata** (_automata-based programming_).

Otomata adalah mesin abstrak yang mengurai input ke dalam berbagai keadaan, disebut _state_, tahap demi tahap, hingga sampai pada _state_ yang diinginkan (atau tidak diinginkan). Otomata terdiri dari satu atau sekumpulan _state_ dihubungkan oleh transisi (panah) yang memungkinkan sistem berpindah dari satu _state_ ke _state_ lainnya. Setiap otomata memiliki awal _state_ dan akhir _state_, dan perpindahannya dipicu oleh masukan.

<img width="420" alt="image" src="https://github.com/user-attachments/assets/b0acd98b-5381-4d4e-9f11-164d1c44feed" />

> Contoh otomata untuk ekspresi reguler `ab*`. Warna merah adalah awal _state_ sementara lingaran konsentrik (tengah) adalah akhir _state_.

Dalam konstruksi perangkat lunak, kita konkretkan "mesin abstrak" ini sebagai manajemen _state_. Saking abstraknya konsep ini, penerapan bisa beragam dari representasi penyimpanan di HTML hingga manajemen berskala besar yang disimpan di peladen jauh.

Di satu kasus, manajemen _state_ diterapkan untuk UI, tetapi tidak pada programnya. Di satu kasus, manajemen _state_ diterapkan untuk program, tetapi tidak untuk UI-nya. Meskipun begitu, hampir setiap elemen perangkat lunak menyimpan _state_, dengan sebagian besar dinyatakan [secara implisit](https://statecharts.dev/benefit-explicit.html). Memutar lagu di Spotify bisa dicatat sebagai _state_, entah itu dilakukan di balik layar atau ternyata ada di depan mata.

Beberapa [konsep penting](https://namastedev.com/blog/state-management-strategies-without-frameworks-vanilla-patterns-that-scale/) dalam manajemen _state_ adalah sebagai berikut.
1. State: Data yang merepresentasikan keadaan program
2. Action: Interaksi yang mengubah _state_
3. Store: Tempat di mana _state_ disimpan sebagai titik tunggal kebenaran (_single source of truth_)

## 4.2 Apa itu _table-driven construction_?

Konstruksi berbasis tabel, atau _table-driven construction_, adalah ide untuk [mencari data/informasi dalam tabel](https://stackoverflow.com/a/28268626) (atau sejenis struktur data dua dimensi) daripada menggunakan logika.

Sebagai contoh, kita akan menyimpan data operasi matematika.

| Nama    | Operasi |
|---------|---------|
| tambah  | a + b   |
| kurang  | a - b   |
| kali    | a * b   |
| bagi    | a / b   |

Berikut ini adalah representasinya dalam struktur data JavaScript.

```javascript
const opmat = {
  tambah: (a, b) => a + b,
  kurang: (a, b) => a - b,
  kali: (a, b) => a * b,
  bagi: (a, b) => a / b
};

const ot = opmat[tambah];

// Hasilnya 3
console.log(
    ot(1, 2)
);
```

## 4.3 Permintaan khusus untuk Pengkonversi Gaya Teks

Setelah menyusun Pengkoversi Gaya Teks, kita akan menambah fitur model gelap agar pengguna bisa menggunakannya di malam hari.

<img width="500" alt="image" src="https://github.com/user-attachments/assets/12e712f6-169f-4c04-8fb6-f6a3cc6c8f7c" />

Kita bis mulai dari CSS-nya terlebih dahulu. Berikut ini adalah spesifikasi warnanya.

| Properti             | Nilai   |
|----------------------|---------|
| Warna latar belakang | [#171b25](https://encycolorpedia.com/171b25) |
| Warna teks           | [#ebecf7](https://encycolorpedia.com/ebecf7) |

Siapkan selektor baru berupa kelas bernama `mode-gelap`.

<details>

  <summary>🤫 Lihat bocoran</summary>

```css
.mode-gelap {
    background-color: #171b25;
    color: #EBECF7;
}
```
</details>

<br>

Agar kita bisa mewujudkan fungsionalitas mode gelap, HTML, CSS, dan JavaScript-nya harus bekerja sama. Mulai dari HTML, tambahkan dua `<button>` untuk menyalakan mode gelap dan mode terang di bawah tombol pengubah besar kecil teks. Berikan ID `tombol-terang` dan `tombol-gelap` ke masing-masing tombol, sekaligus beri nama "Mode Terang" dan "Mode Gelap" ke masing-masing tombol.

<details>

  <summary>🤫 Lihat bocoran</summary>

```html
...
<div class="grup-tg">
  <button id="tombol-terang">Mode Terang</button>
  <button id="tombol-gelap">Mode Gelap</button>
</div>
...
```

</details>

<br>

Jika sudah, kita tambahkan interaksinya di JavaScript. Pada `index.js`, ambil kedua elemen tombol dan simpan ke dalam variabel masing-masing.

<details>

  <summary>🤫 Lihat bocoran</summary>

```javascript
...
const buttonLightElement = document.getElementById("tombol-terang");
const buttonDarkElement = document.getElementById("tombol-gelap");
...
```

</details>

<br>

Agar kita bisa menerapkan warna pada seluruh laman, gunakan elemen `<html>`. Kita tidak perlu mengambilnya dengan `getElementById()`, karena DOM menyediakan properti khusus untuknya bernama `document.documentElement` yang merepresentasikan akar dokumen.

Tambahkan `addEventListener` pada tombol masing-masing berjenis `click`. Karena mode gelap ktia ditulis sebagai kelas CSS, kita bisa memanipulasi kelas ke akar dokumen dengan properti bernama [`classList`](https://developer.mozilla.org/en-US/docs/Web/API/Element/classList).

Ada dua metode yang bisa kita gunakan, yaitu `classList.add()` untuk menambah kelas dan `classList.remove()` untuk menghapus kelas. Pasangkan `classList` ke DOM akar dokumen dan sesuaikan metodenya untuk masing-masing tombol. Logikanya di sini adalah kita hanya memberikan proeprti khusus mode gelap alih-laih sekaligus menyiapkan properti khusus mode terang.

<details>

  <summary>🤫 Lihat bocoran</summary>

```javascript
...
buttonLightElement.addEventListener("click", (event) => {
    document.documentElement.classList.remove("dark-mode");
});

buttonDarkElement.addEventListener("click", (event) => {
    document.documentElement.classList.add("dark-mode");
});
...
```

</details>

<br>

Jika kamu perhatikan lebih dalam, elemen `<html>` akan memiliki kelas `dark-mode` ketika mode gelap diaktifkan. Inilah salah satu bentuk _state_ yang implisit. _State_-nya ada, tetapi belum ada struktur data yang didedikasikan untuk menangani _state_. Sejauh ini, kita memiliki dua _state_, yaitu mode terang dan mode gelap, digerakkan (dipindahkan) oleh interaksi pengguna mengklik tombol terkait.

## 4.4 Tugas Pendahuluan

<details>

  <summary>Buka untuk melihat</summary>

Tambahkan mode gelap sekaligus untuk `editor-kecil` dan tombol-tombolnya. Ketentuan warna untuk latar belakang `editor-kecil` adalah [#2e3443](https://encycolorpedia.com/2e3443), sementara untuk tombol adalah [#29ddcc](https://encycolorpedia.com/29ddcc). Teks untuk tombol tetap mengikuti warna teks sebelumnya.

Untuk menghapus pinggiran tombol, nyatakan properti `border` untuk tidak ditunjukkan.

<img width="500" alt="image" src="https://github.com/user-attachments/assets/a0330caf-09d0-4aa7-9dc9-b2987d5c9358" />

> Contoh tampilan

</details>

## 4.5 Tugas Mandiri

<details>

  <summary>Buka untuk melihat</summary>

Tambahkan mode sepia dengan ketentuan:

| Elemen | Warna |
|--|--|
| Latar belakang | #F4ECD8 |
| Warna teks | #5B4636 |

Biarkan form tetap warna putih.

<img width="500" alt="image" src="https://github.com/user-attachments/assets/b949a0bd-a8a4-4cd1-8772-a185eb2a173b" />

> Contoh tampilan

Ketentuan lainnya:
1. Bagian `mode-div` harus menaungi tiga `button`: `light`, `dark`, dan `sepia`
2. Bisa berpindah _state_ secara mulus: `sepia` menghasilkan `sepia-mode`, `dark` menghasilkan `dark-mode`, dan `light` menghasilkan `light-mode`

</details>