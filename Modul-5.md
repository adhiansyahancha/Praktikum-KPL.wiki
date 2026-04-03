# Generics

| Properti | Nama |
|--|--|
| Nama repositori | `05_Generics` |
| Tugas Pendahuluan | `TP_05`|
| Tugas Mandiri | `TM_05` |

Sebelum kita mengenal _generics_, kita perlu tahu konsep _tipe data_.

## 5.1 Tipe data JavaScript

Tipe data (_data type_) itu terdiri dari dua kata, yaitu "tipe" dan "data". Tipe bisa diaritkan sebagai [corak](https://kamus.sabda.org/kamus/tipe/), atau memiliki sifat-sifat tertentu. Data bisa diartikan sebagai nilai yang membawa fakta/keterangan dan bisa berbentuk kuantitas maupun kualitas.

JavaScript mengakui tujuh tipe dasar, disebut [tipe data primitif](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Data_structures):

| Tipe                         | Nilai kembali `typeof`| Inisialisasi objek    |
| ---------------------------- | --------------------- | --------------------- |
| Null          | `"object"`            | N/A                   |
| Undefined | `"undefined"`         | N/A                   |
| Boolean     | `"boolean"`           | `Boolean` |
| Number       | `"number"`            | `Number`  |
| BigInt       | `"bigint"`            | `BigInt`  |
| String       | `"string"`            | `String`  |
| Symbol       | `"symbol"`            | `Symbol`  |

Kita tidak menentukan apa tipenya ketika kita mendeklarasikan variabel, karen JavaScript mengikat tipe data pada nilainya bukan pada variabelnya.
```javascript
let lubangHitam = null;
let kripto = 0.00000000002002424522135;
let tahun = "2014";
```

Ini disebut tipe dinamis (_dynamic typing_).

## 5.2 Mengenai Generics
_Generics_ ada pada bahasa pemrogramman yang memiliki tipe statis (_static typing_), yang artinya tipe data diikit pada variabelnya, bukan pada nilainya.

Ide dasarnya adalah seperti ini. Kita mulai dengan membuat sebuah fungsi `tukar_nilai`.
```txt
FUNGSI tukar_nilai DENGAN TIPE bilangan
  INPUT ADALAH a, b

  BUAT c
  c SAMA DENGAN a
  a SAMA DENGAN b
  b SAMA DENGAN c

  OUTPUT ADALAH a, b
```

Tapi, kekhawatiran yang kita punya adalah "Kalau saya ingin menukar string bagaimana?"

Tidak mungkin kita pakai `tukar_nilai` yang bertipe bilangan bulat. Solusinya? Buat fungsinya generik (artinya umum, inilah kenapa disebut _generics_). Contoh di bawah ini menggunakan tipe data spesial bernama `terserah_pengguna`.

```txt
FUNGSI tukar_nilai DENGAN TIPE terserah_pengguna
  INPUT ADALAH a BERTIPE terserah_pengguna, b BERTIPE terserah_pengguna

  BUAT c
  c DIISI a
  a DIISI b
  b DIISI c

  OUTPUT ADALAH a, B
```

Cara pakainya?

```txt
PANGGIL tukar_nilai("Rakus", "Sukar") DENGAN TIPE teks // Outpunya: ("Sukar", "Rakus")
PANGGIL tukar_nilai(6, 12) DENGAN TIPE bilangan // Outpunya: (12, 6)
PANGGIL tukar_nilai(Benar, Salah) DENGAN TIPE boolean // Outpunya: (Salah, Benar)
```

## 5.3 JavaScript dan Generics

Singkat cerita: JavaScript tidak mendukung _generics_, karena dia bisa menerima tipe data apapun. JavaScript bahkan memungkinkan kamu untuk mencapurkan dua tipe data yang berbeda.

```javascript
function swap(a, b) {
   return [b, a];
}

console.log(swap('Uang', 0.24125125)); // Output: [0.24125125, 'Uang']
```

Kalau kamu ingin ada _generics_, kembarannya yang bernama [TypeScript](https://www.typescriptlang.org/) [punya fiturnya](https://www.freecodecamp.org/news/how-typescript-generics-work/):
```typescript
function swap<T>(a: T, b: T): [T, T] {
    return [b, a];
}

console.log(swap<number>(1, 2));      // Output: [2, 1]
console.log(swap<string>("a", "b"));  // Output: ["b", "a"]
```

Satu-satunya yang bisa kita lakukan jika ingin mengetahui nilai kembali apa yang diharapkan fungsi adalah menggunakan JSDoc. Ini adalah fitur yang memungkinkan kita menganotasikan tipe data apa yang diterima dan dikeluarkan oleh sebuah fungsi.
```javascript
/**
 * @param {string} text - Teks dengan akhiran baris baru
 * @returns {Array} Larik per baris
 */
function splitPerLine(text) {
    return text.split(/\r?\n/g);
}
```

## 5.4 Singkat panjang cerita tipe statis

Pada survei [State of JavaScript 2025](https://2025.stateofjs.com), mereka menanyakan dua pertanyaan berikut:
1. _What are your main pain points regarding the JavaScript language?_
2. _What do you feel is currently missing from JavaScript?_

Jawaban teratas no. 1 adalah "Lack of static typing."

<img width="500" alt="image" src="https://github.com/user-attachments/assets/6fbaf631-695e-49a1-be73-1cb8290937d8" />

Jawaban teratas no. 2 adalah "Static Typing", diikuti dengan "Standard Library."

<img width="500" alt="image" src="https://github.com/user-attachments/assets/d39a36fa-ddfb-412e-a53d-1261a1a8f691" />  

JavaScript dikenal sebagai bahasa pemrograman yang begitu fleksibel struktur datanya.

Sebenarnya TypeScript hadir untuk menuntaskan masalah tipe statis. [Berbagai perusahaan besar](https://theirstack.com/en/technology/typescript) menggunakan TypeScript dalam sistemnya. Namun, ada penelitian yang mengindikasikan bahwa menggunakan TypeSscript demi tipe statis [juga membawa beban teknis yang lebih besar](https://dl.acm.org/doi/abs/10.1145/3524842.3528454) ("lebih rapi, lebih rumit").

Kelemahan ini menjadi perdebatan mengenai kelayakan TS untuk sebuah proyek. Pada 2023, Svelte, pustaka _backend_, memutuskan untuk pindah dari TypeScript ke JavaScript + JSDoc, juga [memicu perdebatan](https://news.ycombinator.com/item?id=35891259) meskipun para pengembang Svelte menyatakan tetap menggunakan kompilator TS sebagia pengecek tipe data yang digunakan program.

## 5.5 Tugas Pendahuluan

<details>

  <summary>Buka untuk melihat</summary>

Ini adalah kode yang mengurus jumlah semua karakter dan jumlah huruf:
```javascript
const str = "Bar bar";

let jumlahSemua = 0;
for (const c of str) { 
    jumlahSemua++; 
}
console.log(total);

let jumlahHuruf = 0;
for (const c of str) { 
    if (c === ' ') continue;
    jumlahHuruf++;
}
console.log(letters);
```

Bagaimana caramu hanya dengan satu fungsi generik bisa mengurus keduanya?

Agar fungsi yang kamu kerjakan benar atau tidak, berikut ini adalah kode tes yang bisa kamu tempelkan:
```javascript
const str = "Bar bar bar";
...
console.log(
   hitung(str, "semua") // Harusnya 11
);

console.log(
  hitung(str, "huruf") // Harusnya 9
);

hitung(str, "huruf"); // Tidak terjadi apa-apa
```

</details>

## 5.6 Tugas Mandiri

<details>

  <summary>Buka untuk melihat</summary>

Diberikan program ```index.js``` seperti ini:
```javascript
// Tambah JSDoc di sini
function zzzzOrNum(value) {
    // Ubah kode di sini
}

// Tambah JSDOC di sini
function fizzBuzz(sequence) {
    // Ubah kode di sini

    const newSequence = sequence.map((e) => zzzzOrNum(e));

    return newSequence;
}

module.exports = {
    fizzBuzz: fizzBuzz,
    zzzzOrNum: zzzzOrNum,
};
```

Aturan FizzBuzz kali ini adalah:
1. Fungsi `fizzBuzz` hanya menerima larik yang semua elemennya terdiri dari bilangan bulat dan mengeluarkan larik pula yang bisa jadi bercampur string dan bilangan
2. Fungsi `zzzzOrNum` hanya menerima sebuah data tunggal berupa bilangan bulat dan mengembalikan "Fizz", "FizzBuzz", "Buzz", atau bilanga bulat sesuai logikanya
3. Kedua fungsi harus ada dan harus disertai JSDoc sesuai tipe data yang disiratkan dari no. 1, no. 2, dan perilaku yang diharapkan di bawah
4. `fizzBuzz` harus menggunakan fungsi `zzzzOrNum` di dalamnya

Gunakan [konfigurasi ini](https://github.com/adhiansyahancha/Praktikum-KPL/blob/main/05_Generics/tsconfig.json) untuk `tsconfig.json` dan [test.js](https://github.com/adhiansyahancha/Praktikum-KPL/blob/main/05_Generics/test.js) ini untuk menguji kode yang kamu buat. 

Jika ada kendala atau kejanggalan, hubungi segara ya.

</details>