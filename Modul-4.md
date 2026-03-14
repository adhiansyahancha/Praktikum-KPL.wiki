# Automata dan Table-Driven Construction

## 4.1 Apa itu _automata_?

Kita bisa menata program komputer memecahkan masalahnya dalam cara tertentu. Modul ini akan menggunakan cara tertentu bernama **otomata (_automata_)**, tetapi lebih akuratnya bernama **pemrograman berbasis otomata** (_automata-based programming_).

Otomata adalah mesin abstrak yang mengurai input ke dalam berbagai keadaan, disebut _state_, tahap demi tahap, hingga sampai pada _state_ yang diinginkan (ata tidak).

Dalam konstruksi perangkat luank, kita konkretkan "mesin abstrak" ini sebagai manajemen _state_.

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

Ada dua metode yang bisa kita gunakan, yaitu `classList.add()` untuk menambah kelas dan `classList.remove()`. Pasangkan `classList` ke DOM akar dokumen dan sesuaikan metodenya untuk masing-masing tombol.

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

Manipulasi DOM tersebut merupakan bentuk _state_ yang sangat sederhana [dan implisit](https://statecharts.dev/benefit-explicit.html). Jika kamu perhatikan lebih dalam, elemen `<html>` akan memiliki kelas `dark-mode` ketika mode gelap diaktifkan.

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

Ditunggu ya!

</details>