# Automata dan Table-Driven Construction

## 4.1 Apa itu _automata_?

Kita bisa menata program komputer memecahkan masalahnya dalam cara tertentu. Modul ini akan menggunakan cara tertentu bernama **otomata (_automata_)**, tetapi lebih akuratnya bernama **pemrograman berbasis otomata** (_automata-based programming_).

Otomata adalah mesin abstrak yang mengurai input ke dalam berbagai keadaan, disebut _state_, tahap demi tahap, hingga sampai pada _state_ yang diinginkan (ata tidak).

Meskipun awalnya digunakan dalam ilmu komputer teoretis (perancangan kompilator, regex, otomata seluler), "mesin abstrak" ini juga dikonkretkan di luar ranahnya, seperti dalam [perangkat keras](https://www.cs.utexas.edu/~ear/cs341/automatabook/AutomataTheoryBook.pdf).

Dalam konstruksi perangkat luank, kita konkretkan "mesin abstrak" ini sebagai manajemen _state_.

Praktik konstruksi manajemen _state_ bisa dilihar di [§4.3](#4.3-permintaan-khusus-untuk-pengkonversi-gaya-teks).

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

[Gambar gelap]

Kita bis mulai dari CSS-nya terlebih dahulu. Berikut ini adalah spesifikasi warnanya.

| Properti             | Nilai   |
|----------------------|---------|
| Warna latar belakang | #171b25 |
| Warna teks           | #EBECF7 |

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

Agar kita bisa mewujudkan fungsionalitas mode gelap, kita akan bermain dengan DOM JavaScript.

Di HTML, tambahkan dua `<button>` untuk menyalakan mode gelap dan mode terang di bawah tombol pengubah besar kecil teks. 

Berikan ID `tombol-terang` dan `tombol-gelap` ke masing-masing tombol.



## 4.4 Tugas Pendahuluan

## 4.5 Tugas Mandiri