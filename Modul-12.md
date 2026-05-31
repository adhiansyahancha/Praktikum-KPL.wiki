# Performance Analysis, Unit Testing, dan Debugging

| Properti | Nama |
|--|--|
| Nama repositori | `12_Performance_Analysis_Unit_Testing_dan_Debugging` |
| Tugas Pendahuluan | `TP_12`|
| Tugas Mandiri | `TM_12` |

# 12.1 Performance Analysis

_Performance analysis_ adalah kegiatan melihat bagaimana sebuah program berjalan pada umumnya dan kasus-kasus yang memperlambat kinerja aplikasi dan menyebabkan kecacatan baik di masa kini maupun di masa depan.

Mengapa perlu telaah? Jika perangkat lunak yang kita kembangkan memiliki masalah performa, ini akan berdampak pada produktivitas penggunanya yang mengharapkan sistem perangkat lunak untuk lebih efisien dan efektif dari awal, dan jika tidak segera diatasi perangkat lunak dan pengembangnya bisa jadi menyandang reputasi buruk.

### 12.1.1 Software Profiling

_Software profiling_ adalah teknik menelaah program saat dijalankan untuk mengetahui bagian kode yang paling banyak menghabiskan waktu, memori, atau sumber daya lainnya (mis. operasi input dan output yang dilakukan). Node.js memiliki _profiler_ bawaan yang bisa kamu gunakan.

Pertama, kode yang kita akan gunakan untuk menunjukkan _profiling_ adalah sebuah program yang mengukur seberapa lama waktu makan operasi `Array.slice()`.

```javascript
// Source - https://stackoverflow.com/a/67588617
// Posted by Antonio
// Retrieved 2026-05-16, License - CC BY-SA 4.0

const f = async () => {
  const n = 80000000;
  const tries = 100;
  const array = [];
  for (let i = 0; i < n; i++) { // build initial array
    array.push(i);
  }
  
  let totalBiaya = 0;
  for (let i = 0; i < tries; i++) {
    const index = Math.floor(Math.random() * (n));
    const start = new Date();
    array.splice(index, 1); // UNCOMMENT FOR OPTION A
    // array.splice(index, 0, -1); // UNCOMMENT FOR OPTION B
    const time = new Date().getTime() - start.getTime();
    totalBiaya += time;
    array.push(-2); // UNCOMMENT FOR OPTION A, to keep it of size n
    // array.pop(); // UNCOMMENT FOR OPTION B, to keep it of size n

  }
  console.log('for an array of size', n, 'the average time of', tries, 'splices was:', totalBiaya / tries);
 };
f();
```

Kedua, simpan program sebagai `index.js` dan jalankan perintah `node --prof index.js`. Ini akan menghasilkan sebuah berkas log bernama `isolate-*-v8.log`. Untuk bisa membacanya lebih gampang, jalankan perintah `node --prof-process isolate-0000023A3DCE1000-18400-v8.log > result.txt`.

Berikut ini adalah isi `result.txt`:

```txt
Statistical profiling result from isolate-0000023A3DCE1000-18400-v8.log, (716 ticks, 0 unaccounted, 0 excluded).

 [Shared libraries]:
   ticks  total  nonlib   name
    689   96.2%          C:\Program Files\Nodejs\node.exe
      9    1.3%          C:\WINDOWS\SYSTEM32\ntdll.dll

 [JavaScript]:
   ticks  total  nonlib   name
     14    2.0%   77.8%  JS: *f C:\Users\Ampf\LabProgram\30-working\Praktikum-KPL\12_Profiling\index.js:5:11
      2    0.3%   11.1%  Builtin: MathRandom
      1    0.1%    5.6%  JS: ~f C:\Users\Ampf\LabProgram\30-working\Praktikum-KPL\12_Profiling\index.js:5:11
      1    0.1%    5.6%  Builtin: DateConstructor

 [C++]:
   ticks  total  nonlib   name

 [Summary]:
   ticks  total  nonlib   name
     18    2.5%  100.0%  JavaScript
      0    0.0%    0.0%  C++
    110   15.4%  611.1%  GC
    698   97.5%          Shared libraries

 [C++ entry points]:
   ticks    cpp   total   name

 [Bottom up (heavy) profile]:
  Note: percentage shows a share of a particular caller in the total
  jumlah of its parent calls.
  Callers occupying less than 1.0% are not shown.

   ticks parent  name
    689   96.2%  C:\Program Files\Nodejs\node.exe
    266   38.6%    C:\Program Files\Nodejs\node.exe
    180   67.7%      JS: *f C:\Users\Ampf\LabProgram\30-working\Praktikum-KPL\12_Profiling\index.js:5:11
    180  100.0%        JS: ~<anonymous> C:\Users\Ampf\LabProgram\30-working\Praktikum-KPL\12_Profiling\index.js:1:1        
    180  100.0%          JS: ~<anonymous> node:internal/main/run_main_module:1:1
     74   27.8%      JS: ~f C:\Users\Ampf\LabProgram\30-working\Praktikum-KPL\12_Profiling\index.js:5:11
     74  100.0%        JS: ~<anonymous> C:\Users\Ampf\LabProgram\30-working\Praktikum-KPL\12_Profiling\index.js:1:1        
     74  100.0%          JS: ~<anonymous> node:internal/main/run_main_module:1:1
      8    3.0%      Builtin: MathRandom
      8  100.0%        JS: ~f C:\Users\Ampf\LabProgram\30-working\Praktikum-KPL\12_Profiling\index.js:5:11
      8  100.0%          JS: ~<anonymous> C:\Users\Ampf\LabProgram\30-working\Praktikum-KPL\12_Profiling\index.js:1:1      
      8  100.0%            JS: ~<anonymous> node:internal/main/run_main_module:1:1
    263   38.2%    Builtin: ArrayPrototypeSplice
    257   97.7%      JS: ^f C:\Users\Ampf\LabProgram\30-working\Praktikum-KPL\12_Profiling\index.js:5:11
    257  100.0%        JS: ~<anonymous> C:\Users\Ampf\LabProgram\30-working\Praktikum-KPL\12_Profiling\index.js:1:1        
    257  100.0%          JS: ~<anonymous> node:internal/main/run_main_module:1:1
      6    2.3%      JS: ~f C:\Users\Ampf\LabProgram\30-working\Praktikum-KPL\12_Profiling\index.js:5:11
      6  100.0%        JS: ~<anonymous> C:\Users\Ampf\LabProgram\30-working\Praktikum-KPL\12_Profiling\index.js:1:1        
      6  100.0%          JS: ~<anonymous> node:internal/main/run_main_module:1:1
      9    1.3%    JS: ~<anonymous> C:\Users\Ampf\LabProgram\30-working\Praktikum-KPL\12_Profiling\index.js:1:1
      9  100.0%      JS: ~<anonymous> node:internal/main/run_main_module:1:1

     14    2.0%  JS: *f C:\Users\Ampf\LabProgram\30-working\Praktikum-KPL\12_Profiling\index.js:5:11
     14  100.0%    JS: ~<anonymous> C:\Users\Ampf\LabProgram\30-working\Praktikum-KPL\12_Profiling\index.js:1:1
     14  100.0%      JS: ~<anonymous> node:internal/main/run_main_module:1:1

      9    1.3%  C:\WINDOWS\SYSTEM32\ntdll.dll
      1   11.1%    C:\Program Files\Nodejs\node.exe
      1  100.0%      JS: ~<anonymous> node:internal/main/run_main_module:1:1

```

Kalau kamu lihat `Summary`, sebagian besar (97%) waktu eksekusi dihabiskan dalam _shared library_, sementara sebagian kecil (15%) dihabiskan dalam _garbage collector_.

## 12.2 Unit Test

_Unit test_ adalah pengujian pada unit-unit dasar kode (biasanya fungsi, tetapi juga bisa kelas atau lainnya). Sejak Node.js v18, kamu bisa menggunakan API bawaan untuk pengujiannya tanpa perlu memasang pustaka pihak ketiga.

```javascript
import test from 'node:test';
import assert from 'node:assert';

// test.it adalah yang unit test-nya
test.describe('Pemrosesan untuk lazada.com', () => {
    ...
    test.it('Tidak memiliki Sitemap', () => {
        assert.deepStrictEqual(result.Sitemap, []);
    })
    ...
});
```

Untuk menjalankannya cukup dengan ketik perintah `node --test`. Perintah ini akan mencari semua berkas kriterianya `**/*test.js`.

### 12.2.1 Asersi yang bisa digunakan

| Metode | Tujuan | Contoh |
|--------|---------|---------|
| `assert.strictEqual(actual, expected)` | Pastikan kedua nilai benar-benar sama (===) | `assert.strictEqual(2 + 2, 4)` |
| `assert.deepStrictEqual(actual, expected)` | Pastikan kedua larik atau objek benar-benar sama | `assert.deepStrictEqual({a: 1}, {a: 1})` |
| `assert.throws(fn, error)` | Pastikan galat dilempar | `assert.throws(() => throw new Error(), Error)` |
| `assert.doesNotThrow(fn)` | Pastikan galat tidak dilempar | `assert.doesNotThrow(() => true)` |
| `assert.ok(value)` | Pastikan nilai variabel berupa _truthy_ | `assert.ok(true)` |
| `assert.equal(actual, expected)` | Pastikan sama tanpa pengetatan (==) | `assert.equal(1, '1')` |
| `assert.notEqual(actual, expected)` | Pastikan tidak sama tanpa pengetatan (!=) | `assert.notEqual(1, 2)` |

## 12.3 Debugging

Peramban web modern memiliki fitur _debugger_ yang canggih.

```javascript
function jumlahkan(harga, persentasePajak) {
  let totalBiaya = 0;

  for (let i = 0; i <= harga.length; i++) {
    totalBiaya += harga[i]
  }

  let total = totalBiaya * persentasePajak;
  return total;
}

const harga = [10, 20, 30, 40];
const persentasePajak = 0.1;

debugger; // Kasih pemecah "debugger" di sini agar bisa ditangkap
console.log("Total:", jumlahkan(harga, tax))
```

Ketiak kamu jalankan berkas ini sebagai modul `src` HTML dan membuak konsol, _Debugger_ akan otomatis menyala.

## 12.4 Tugas Pendahuluan

<details>

  <summary>Buka untuk melihat</summary>

Cobalah untuk menangkap kecacatan dalam kode ini

```javascript
function main() {
  const data = [
    "123",
    456,
    "hello",
    78.9,
    true,
  ];

  for (let i = 0; i < data.length; i++) {
    const result = processData(data[i]);
    console.log(`Item ${i + 1}: ${data[i]} -> ${result}`);
  }
}

function processData(data) {
  const str = data.toLowerCase();
  const num = parseInt(str);
  if (!isNaN(num) && str === String(num)) {
    return `Number: ${num * 2}`;
  }
  return `Teks: ${str} (panjangnya: ${str.length})`;
}

main();
```

</details>

## 12.5 Tugas Mandiri

<details>

  <summary>Buka untuk melihat</summary>

Tambah dan tambah!

Fungsi di bawah ini melakukan penjumlaha pada penghitung (_counter_), yang sesederhana menambahk jumlah jika kamu menekan tombol.

`hitung.js`
```javascript
function tambahPengitung(terkini, jumlah) {
  terkini = terkini + jumlah;
  return terkini;
}
```

`hitung.test.js`
```javascript
import { test } from 'node:test';
import assert from 'node:assert';
import { tambahPengitung } from './hitung.js';

test('5 tambah 3 sama dengan 8', () => {
  assert.strictEqual(tambahPengitung(5, 3), 8);
});

test('0 tambah 10 sama dengan 10', () => {
  assert.strictEqual(tambahPengitung(0, 10), 10);
});

```

Bisakah kamu tunjukkan apakah kode sudah benar atau bagian mana yang perlu diperbaiki beserta alasannya?

</details>
