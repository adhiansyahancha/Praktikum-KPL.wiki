# Pemrograman JavaScript
JavaScript adalah bahasa pemrograman yang umum digunakan untuk menambahkan fungsionalitas program ke dalam laman Web. JavaScript melakukan _pemrograman skrip di sisi klien_, artinya JavaScript menjalankan tugas-tugas sampingan yang mendukung situs web utama untuk klien (pengguna/pengunjung situs web). Siapa yang menerjemahkan program JavaScript? Itu adalah tugasnya mesin peramban (_browser engine_), yang juga bertugas menampilkan HTML dan CSS menjadi dokumen pada pengguna.

[JavaScript tidak ada hubungannya dengan Java](https://eloquentjavascript.net/00_intro.html), tetapi namanya memang diambil dari Java karena JavaScript ingin memanfaatkan kepopuleran Java pada 1990-an. Java sempat bersaing dalam pasar pemrograman skrip dengan produknya bernama [Java Applet](https://www.vice.com/en/article/a-brief-history-of-the-java-applet/). Pada 2005, Applet digunakan untuk membuat model 3D protein dan alat pembelajaran daring, sementara JavaScript [dikenal dengan lambat eksekusinya](https://johnresig.com/blog/javascript-performance-rundown/). Pada 2015, Applet adalah produk yang dibenci oleh kalangan pemrogram Web, sementara JavaScript memperoleh versi pembaruan yang signifikan.

Kebangkitan kembali JavaScript ini dimungkinkan berkat adanya dua teknologi terobosan, yaitu [Node.js](https://nodejs.org/en) pada 2008 dan [V8](https://v8.dev/) (digunakan oleh Google Chrome) pada 2011.

1. Node.js memungkinkan JavaScript [bisa dijalankan di luar peramban web](https://blog.risingstack.com/history-of-node-js/) (_web browser_)
2. V8 memungkinkan program JavaScript berjalan dengan [sangat cepat dan efisien](https://v8.dev/blog/10-years).

Pada 2015, JavaScript mendapatkan versi pembaruan yang signifikan, dinamakan ES6 (ES2015). [Fitur-fiturnya yang memudahkan](https://stackoverflow.com/a/56744386) pemrograman OOP di JavaScript adalah hasil karya dari ES6.

Kini, JavaScript digunakan oleh sekitar 66% pengembang di berbagai belahan dunia per [Survei Stack Overflow 2025](https://survey.stackoverflow.co/2025/technology#most-popular-technologies-language).

## 2.1 Membuat Proyek Node.js
Agar bisa menjalankan JavaScript dengan Node.js, kita perlu membuat proyek baru.

1. Buat direktori baru di dalam repositori yang sudah dibuat kemarin bernama `02_Pemrograman_JavaScript`.

    <img width="400" alt="image" src="https://github.com/user-attachments/assets/8610517a-e2c2-4f71-a6c2-4f358991be38" />

2. Jalankan perintah `npm init`. Pastikan bahwa konsol mengarah pada lokasi direktori yang sudah dibuat (lihat gambar di atas).
3. Kamu akan melihat dialog yang akan menuntun pembuatan proyeknya. Tekan `Enter` untuk mengisi secara default (nanti bisa diubah).

    <img width="400" alt="image" src="https://github.com/user-attachments/assets/0419ec09-0d32-4e4f-a012-2b5077a50aa1" />

4. Jika sudah diisikan semuanya, nanti akan ditampilkan bentuk akhirnya. Tekan `Enter` untuk menyudahi pembuatan.
    <img width="400" alt="image" src="https://github.com/user-attachments/assets/7b9d76a0-0290-4443-8500-685da80a730c" />

## 2.2 Membuat program
Mari kita menyelesaikan masalah "perkalian bilangan-bilangan positif' dalam JavaScript! Dalam modul ini saya akan membuat berkas bernama `index.js`. Ketentuan permasalahannya adalah sebagai berikut:

```text
Kalikan semua bilangan positif yang ada dalam sebuah larik.

Input:
[1, -2, 3, -4, 5, -6]

Output:
15
```

Untuk saat ini kita bisa langsung menuliskan input sebagai variabel. Kode di bawah ini menyatakan variabel dengan `const`, ditutup dengan titik kurung (_semicolon_).
```javascript
const arr1 = [1, -2, 3, -4, 5, -6];
```

Praktik baik ketika kita menulis solusi adalah dengan membungkusnya ke dalam fungsi. Dengan ini, kita membuat sebuah blok kode bisa dipakai lagi di berkas lain (misalnya untuk diuji di berkas yang terpisah). Dalam JavaSript, fungsi dideklarasikan dengan `function NAMA(PARAMETER) {}`.
```javascript
const arr1 = [1, -2, 3, -4, 5, -6];

function mulOfArray(arr) {
    // Deklarasikan variabel
    // Buat perulangan di sini
       // Setiap elemen yang lewat, tambahkan ke variabel
    // Kembalikan hasilnya
}
```

Ketika kamu menghadapi masalah seperti ini, perhatikan tipe data input dan outpunya. Input pada contoh di atas adalah larik (_array_), yang berarti perlu disebutkan satu per satu. Cara menyebutkan satu per satu adalah dengan perulangan. Perulangan dalam JavaScript disediakan oleh `for`.

```javascript
const arr1 = [1, -2, 3, -4, 5, -6];

function mulOffArray(arr) {
    let result = 1;
    for (let i = 0; i < arr.length; i = i + 1) {
       // Setiap elemen yang lewat, tambahkan ke variabel
    }
    // Kembalikan hasilnya
}
```

Di sini kita bertemu dengan `let` dan `arr.length`. Dalam JavaScript, `let` digunakan jika kita ingin variabelnya bisa diubah (`const` sendiri digunakan untuk mencegah variabel bisa diubah) dan `arr.length` merupakan properti yang disediakan oleh larik untuk mengetahui berapa ukuran/jumlah elemen yang dimiliki.

Selanjutnya, kita buat [klausa penjaga](https://refactoring.guru/replace-nested-conditional-with-guard-clauses) (_guard clause_) yang hanya memproses bilangan-bilangan positif dengan `if` dan operasi perbandingan.

```javascript
const arr1 = [1, -2, 3, -4, 5, -6];

function mulOfArray(arr) {
    let result = 1;
    for (let i = 0; i < arr.length; i = i + 1) {
       if (arr[i] >= 0) {
           result = result * arr[i];
       }
    }
    
    return result;
}
```

Fungsi yang kita buat mengembalikan nilai. Agar kita bisa memprosesnya, panggil fungsinya. Contoh di bawah berikut menggunakan `console.log` untuk mencetak hasilnya.

```javascript
const arr1 = [1, -2, 3, -4, 5, -6];

function mulOfArray(arr) {
    let result = 1;
    for (let i = 0; i < arr.length; i = i + 1) {
       if (arr[i] >= 0) {
           result = result * arr[i];
       }
    }
    
    return result;
}

// Panggil fungsinya
const arr1Result = mulOfArray(arr1);
console.log(arr1Result);
```
Untuk menjalankan program, cukup masukkan perintah `node index.js`. Untuk membuka konsol di Visual Studio Code, tekan `` Ctrl+` ``.

## 2.3 Menyimpan perubahan ke repositori di GitHub

1. Pindah lokasi direktori ke repositori (bukan direktori materi)

    <img width="400" alt="image" src="https://github.com/user-attachments/assets/ad7a4065-4681-4add-87d1-b4edc7aae42a" />

2. Cek status repositori dengan `git status`. Jika ada _untracked files_, berarti ada perubahan baru yang belum diperbarui ke GitHub.

    <img width="400" alt="image" src="https://github.com/user-attachments/assets/fffc954a-816f-4b6d-bea2-ea867711e48c" />

3. Tandai perubahan baru sebagai siap perbarui dengan `git add .`. Tanda titik (`.`) di sini berarti menandai _semua_ perubahan yang ada. Jika kamu mendapatkan peringatan seperti di bawah ini, aman untuk diabaikan. Peringatan muncul karena akhiran baris berkas di Windows menggunakan [CRLF](https://stackoverflow.com/a/71364324), sementara Git menggunakan LF, sehingga Git akan mengkonversinya menjadi LF.

    <img width="900" alt="image" src="https://github.com/user-attachments/assets/a956be7c-74d2-49a9-89d5-bba8a7c1f18f" />

4. Lakukan komitmen untuk memperbarui dengan `git commit -m PESAN_PERUBAHAN`. Ganti `PESAN_PERUBAHAN` dengan pesan yang ingin kamu tulis. Mau bentuk pesan yang lebih keren? Gunakan [Conventional Commit](https://www.conventionalcommits.org/en/v1.0.0/#examples).

    <img width="600" alt="image" src="https://github.com/user-attachments/assets/006e0759-8121-46fd-98c4-ac9dfb8452e2" />

5. Dorong perubahan ke GitHub dengan `git push`.

    <img width="600" alt="image" src="https://github.com/user-attachments/assets/9baf1966-a595-4a05-9de9-c528c796788c" />

## 2.4 Tugas Pendahuluan
<details>
  <summary>Buka untuk melihat</summary>
  
  Kamu sudah menulis fungsi `mulOfArray`. Ujilah dengan input `[2, 0, 26, 28, -2]`, dengan output yang seharusnya adalah `1456`. Jika kamu menemukan bahwa hasilnya berbeda, bisakah kamu memperbaikinya? Jika kamu menemukan bahwa hasilnya sama, bisakah kamu menjelaskan mengapa demikian?
  
  Untuk melihat format pengumpulan TP, cek [contohnya di sini](https://github.com/adhiansyahancha/Praktikum-KPL/tree/main/02_Pemrograman_JavaScript/TP).
</details>

## 2.5 Tugas Mandiri
<details>
  <summary>Buka untuk melihat</summary>
  
Buatlah sebuah fungsi bernama `fizzBuzz` yang menerima input larik (_array_) dan mengembalikan deretan bilangan dan "Fizz" untuk kelipatan 2, "Buzz" untuk kelipatan 7, dan "FizzBuzz" untuk kelipatan 14. Beri nama berkas program sebagai `tm.js` dan taruh di direktori `TM`.

Contoh:
```javascript
Input:
[8, 9, 32, 75, 84]

Output:
Fizz 9 Fizz 75 FizzBuzz
```

(Tip: Gunakan operator penyambungan string)

Agar bisa dinilai, pastikan bahwa fungsi bisa diekspor dan lolos uji. Berkas uji bisa dilihat di test.js. Cara menjalankannya:
1. Unduh dulu berkas `test.js` ([bisa lihat di sini](https://github.com/adhiansyahancha/Praktikum-KPL/blob/main/02_Pemrograman_JavaScript/TM/test.js)) dan taruh di direktori `TM` yang sama dengan `tm.js`.
2. Ekspor fungsi yang kamu tulis di `tm.js` dengan:
```javascript
...
module.exports = fizzBuzz;
```
3. Jalankan test.js dengan `node test.js`
4. Jika ada yang gagal lolos, perbaiki lagi
5. Jika sudah benar semua, dokumentasikan outputnya

Jangan lupa untuk menjelaskan deskpripsinya. Isi dan struktur Tugas Mandiri mengikuti format Tugas Pendahuluan. Cek di [sini](https://github.com/adhiansyahancha/Praktikum-KPL/blob/main/02_Pemrograman_JavaScript/TP/TP_02_Pemrograman_JavaScript.md).

Untuk format berkas Tugas Mandiri adalah `TM_02_Pemrograman_JavaScript.md`

Lihat contoh kode sumbernya untuk Tugas Mandiri di [sini](https://github.com/adhiansyahancha/Praktikum-KPL/tree/main/02_Pemrograman_JavaScript/TM).

</details>