# Design by Contract dan Defensive Programming

| Properti | Nama |
|--|--|
| Nama repositori | `06_Design_by_Contract_dan_Defensive_Programming` |
| Tugas Pendahuluan | `TP_06`|
| Tugas Mandiri | `TM_06` |

## 6.1 Design by Contract

_Design-by-Contract_ (DbC) adalah ide pemrograman yang pertama kali oleh Bertrand Meyer pada 1986 dalam bahasa pemrograman Eiffel. Ia menyebutnya sebagai ["cara membangun perangkat lunak yang langsung bekerja pada pertamanya"](https://bertrandmeyer.com/wp-content/upLoads/OOSC.pdf).

Prinsip dasar DbC adalah adanya "kontrak" dalam pengembangan perangkat lunak. Meyer menganalogikannya sebagai kontrak antara kontraktor dengan klien.

1. Kontrak melindungi klien dengan menentukan seberapa banyak sesuatu harus dilakukan, dan klien berhak mendapatkan hasil tertentu.
2. Kontrak melindungi kontraktor dengan menentukan seberapa sedikit sesuatu yang dilakukan dapat diterima, dan kontraktor tidak bisa dimintai pertanggungjawaban karena gagal melakukan tugas di luar lingkup yang ditentukan.

Kontrak dalam DbC bisa dilakukan dengan tiga cara: prakondisi, pascakondisi, dan invariansi. Asersi (_assertion_) juga masuk dalam ide DbC.

Perlu diketahui bahwa DbC tidak begitu luas diterapkan (lihat [§6.1.4](https://github.com/adhiansyahancha/Praktikum-KPL/wiki/Modul-6#614-tidak-begitu-luas-penggunaannya)) sehingga sangat tidak biasa untuk menerapkan DbC pada JavaScript. JavaScript tidak memiliki dukungan DbC yang bagus, tetapi juga berlaku demikian bagi bahasa pemrograman populer lainnya.

> Dalam modul Konstruksi Perangkat Lunak asli, bahasa pemrograman C# memiliki fitur _design-by-contract_ bawaan bernama "Code Contracts", tetapi [sejak 2018](https://github.com/dotnet/docs/issues/6361) fitur ini telah ditinggalkan.

### 6.1.1 Prakondisi
Prakondisi digunakan untuk menentukan nilai parameter yang valid (inputnya harus valid sebelum masuk).

Contoh:
```javascript
function divide (a, b) {
  prakondisi:
    typeof a === 'number';
    typeof b === 'number';
    b !== 0, 'Tidak boleh dibagi dengan 0';
  
  return a / b;
}
```

> Seperti yang disampaikan secara singkat di atas, JavaScript tidak memiliki dukungan DbC. Contoh ini disesuaikan dari Contractual, sebuah pustaka lama yang menyediakan DbC: \<https://codemix.github.io/contractual/\>

### 6.1.2 Pascakondisi
Pascakondisi digunakan menentukan hasil program yang valid (outpunya harus valid sebelum keluar).

Contoh:
```javascript
function divide (a, b) {
    return a / b;
  pascakondisi:
    __result * b === a; // Karena pembagian adalah perkalian dibalik
}
```

### 6.1.3 Invariansi
Invariansi artinya "tidak bervariasi", atau dengan kata lain harus tetap benar terus. Ia digunakan untuk memastikan bahwa apa yang kita tetapkan ini terus benar selama fungsi dijalankan.

Contoh:
```javascript
function withdraw (fromAccount, amount) {
  prakondisi: {
    typeof amount === 'number';
    amount > 0;
  }
  invarian: {
    fromAccount.balance - amount > -fromAccount.overdraftLimit; // Jumlah yang ditarik baik sebelum dan sesudah tidak boleh lebih dari limit
  }

  fromAccount.balance -= amount;
}
```

### 6.1.4 Tidak begitu luas penggunaannya

Ada beberapa alasan mengapa DbC tidak begitu populer digunakan.
1. [Sedikit sekali bahasa pemrograman yang mendukungnya secara penuh](https://slashdot.org/comments.pl?sid=225948&cid=18298140)
2. [Pada malas melakukannya](https://softwareengineering.stackexchange.com/a/355281)
3. Karena prinsip fitur DbC addalah memastikan validitas nilai, [kita bisa mencapainya semirip mungkin dengan tipe data dan pengujian](https://philippe.bourgau.net/almost-15-years-of-using-design-by-contract/)
3. Produk Eiffel [terlalu mahal](https://news.ycombinator.com/item?id=22281615) atau [eksklusif](https://softwareengineering.stackexchange.com/a/128745) untuk bisa mendukung penyebaran idenya
4. Meskipun demikian, ada [diskusi](https://philippe.bourgau.net/almost-15-years-of-using-design-by-contract/) hangat mengenai penggunaan `assert` sebagi pengganti pengujian.

## 6.2 Defensive Programming

_Defensive programming_ adalah ide pemrograman bahwa setiap komponen perangkat lunak harus dirancang sedemikian sehingga bisa "melindungi" dirinya dari kesalahan-kesalahan sistem.

Ada dua fitur untuk mencapai _defensive programming_: Asersi dan eksepsi. Keduanya melakukan hal yang sama, tetapi lingkupnya berbeda.

### 6.2.1 Asersi

Asersi biasanya digunakan dalam pengembangan. Asersi memungkinkan kita melakukan pemastian bahwa data yang kita terima sesuai dengan harapan.

Ini adalah contoh asersi yang digunakan dalam Tugas Mandiri Modul 5
```javascript
assert.deepStrictEqual(fb.fizzBuzz([1, 2, 3, 4, 5]), [1, 2, 'Fizz', 4, 'Buzz'], "Tes 1 gagal lolos");
```

Karena asersi tidak ada dalam spesifikasi resmi JavaScript, `assert` di sini merupakan bawaan dari Node.js. Kode atas melakukan asersi apakah dua buah larik sama isinya.

### 6.2.1 Eksepsi

Ekspesi adalah fitur yang lebih sering digunakan, khususnya ketika sistem menangani proses asinkron (umumnya lumrah dalam sistem yang ingin mengambil data melalui Internet).

Ini adalah contoh dari eksepsi.

```javascript
async function fetchData() {
    try {
        const data = await fetch("example.com/data.json");
        return data;
    } catch (error) {
        console.log("Async error:", error.message);
    }
}

fetchData();
```

## 6.3 Tugas Pendahuluan
<details>

  <summary>Buka untuk melihat</summary>

Diberikan dua kode yang sama-sama melakukan operasi pembagian. Pertama menggunakan asersi, kedua menggunakan eksepsi.
```javascript
const assert = require('assert');

function divide(a, b) {
  assert(typeof a === 'number' && typeof b === 'number', 'Nilai harus bilangan bulat');

  assert(b !== 0, 'Tidak bisa pembagian dengan nol');

  return a / b;
}
```

```javascript
function divide(a, b) {
  if (typeof a !== "number" || typeof b !== "number") {
    throw new TypeError("Nilai harus bilangan bulat");
  }

  if (b === 0) {
    throw new Error("Tidak bisa pembagian dengan nol");
  }

  return a / b;
}

try {
  const result = divide(10, 2);
  console.log("Hasilnya adalah:", result);
} catch (error) {
  console.error("Error:", error);
}
```

Menurutmu, kapankah kita saatnya menggunakan asersi atau eksepsi untuk fungsi seperti ini di atas? Apakah kita harus sepenuhnya asersi, atau sepenuhnya eksepsi? Lakukan riset dan berikan jawabannya dalam bentuk esai minimal 300 kata.

</details>

## 6.4 Tugas Mandiri
<details>

  <summary>Buka untuk melihat</summary>

Lindungi kode ini dari bilangan-bilangan "fizz buzz"!

Tugasmu adalah membuat fungsi yang menolak bilangan-bilangan kelipatan 3, 5, atau 15, menerima bilangan-bilangan bukan "fizz buzz", dan melempar yang bukan bilangan bulat.

```javascript
function is_not_fizzbuzz(number) {
  // TODO
}

console.log(is_not_fizzbuzz(1)) // true
console.log(is_not_fizzbuzz(3)) // false
console.log(is_not_fizzbuzz(5)) // false
console.log(is_not_fizzbuzz(30)) // false
console.log(is_not_fizzbuzz(7)) // true
console.log(is_not_fizzbuzz(null)) // Lempar TypeError
console.log(is_not_fizzbuzz(NaN)) // Lempar TypeError
console.log(is_not_fizzbuzz(Infinity)) // Lempar TypeError
```

</details>