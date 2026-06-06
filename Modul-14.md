# Clean Code

| Properti | Nama |
|--|--|
| Nama repositori | `14_Clean_Code` |
| Tugas Pendahuluan | `TP_14`|
| Tugas Mandiri | `TM_14` |

## 14.1 Clean Code

_Clean Code_ adalah sebuah buku karya Robert C. Martin (Uncle Bob) yang rilis pada 2008. Ini adalah salah satu buku populer dalam rekayasa perangkat lunak. Dalam kata pengantarnya:

> Even bad code can function. But if code isn’t clean, it can bring a development organization to its knees.

> Bahkan kode yang buruk bisa berjalan. Namun, jika kodenya tidak bersih, organisasi pengembangnya bisa bertekuk lutut 

_Clean Code_ jika diterjmahkan secara harfiah berarti "kode bersih". Ini merujuk pada praktik-pratik baik untuk membut kode kita bisa dibaca dan dipahami oleh manusia (tidak hanya untuk komputer).

Pada modul ini kita kana menjabarkan beberapa praktik "kode bersih", meskipun modul ini tidak banyak menggunakan rujukan buku tersebut.

Sumber-sumber yang bisa kamu baca dan digunakan dalam modul ini adalah [Douglas Crockford](https://www.crockford.com/code.htmlhttps://www.crockford.com/code.html), [Atyantik](https://atyantik.com/javascript-clean-coding-practices-a-guide-to-writing-better-code/), dan [ryanmcdermott](https://github.com/ryanmcdermott/clean-code-javascript#variables).


### 14.1.1 Nama

1. Penamaan _identifier_ (nama variable, nama kelas, dsb.) sebaiknya **tidak** menggunakan karakter internasional karena bisa jadi tidak dapat dipahami oleh orang lain.

```javascript
// Silakan jika bisa baca
const 年龄 = 25
```
2. Beri nama yang ada maknanya

```javascript
// Jangan
const t = new Date().getFullYear();

// Begini
const tahunTerkini = new Date().getFullYear();
```

### 14.1.2 Variabel

1. Usahakan untuk menggunakan `const` untuk variabel yang tidak pernah ditugaskan kembali

```javascript
// for of akan mengikat variabel baru setiap diulang
// jadi aman-aman saja pakai const di sini
for (const a of [1, 2, 3]) {
  console.log(a);
}

// untuk for biasa, let diperlukan di sini
for (let i = 0, e = 10; i < e; ++i) {
    console.log(a);
}
```

2. Jangan beri konteks yang tidak perlu

```javascript
// Sudah jelas ada identifier Car, jadi gak usah sampai menamai carMake
const Car = {
  carMake: "Honda",
  carModel: "Accord",
  carColor: "Blue"
};

// Cukup kata tunggal saja
const Car = {
  maker: "Honda",
  model: "Accord",
  color: "Blue"
};

console.log(Car.maker); // Alih-alih Car.carMake
```

### 14.1.3 Fungsi

1. Tetapkan dua atau kurang parameter dalam fungsi. Jika memang perlu banyak, gunakan _destructuring_

```javascript
// Perhatikan kurung gelombang di sini
function createArticle({ title, body }) {
  ...
}

createArticle({
  title: "Foo",
  body: "Bar",
});
```

2. Hindari spasi antara _identifier_ fungsi dan operator pemanggil (`()`)

```javascript
// Manggil siapa?
function foo () {}

// Begini
function foo() {
  ...
}
```

3. Buat fungsi melakukan satu pekerjaan saja dan lakukan dengan baik

```javascript
// Jangan
function fooAndBar(name, year) {}

// Pisahkan jadi dua fungsi
function foo(name) {}
function bar(year) {}
```
### 14.1.4 Komentar

1. Hapus komentar berisi kode program jika benar-benar tidak digunakan. Jika suatu hari ini mengambil kode lama, kamu bisa menggunakan Git dan cari historinya

```javascript
// function foo(name) {}
// function bar(year) {}
```

2. Gunakan komentar sewajarnya. Prinsip dalam menggunakan komentar adalah menjelaskan seperlunya hal-hal yang memang tidak jelas dari kode yang ditulis hanya dari membacanya.

## 13.2 Tugas Pendahuluan

<details>

  <summary>Buka untuk melihat</summary>

Kode ini tampak baik dan bagus, tetapi menyalahi beberapa prinsip kode bersih. Bisakah kamu melakukan refaktorisasi? Dimodifikasi dari [amrrwael/Delivery-website-Hits](https://github.com/amrrwael/Delivery-website-Hits).

Sebagai konteks, fungsi di bawah ini menampilkan rincian pesanan di modal dan jika klik konfirmasi, sistem apa menyimpannya.

```javascript
function fetchOrderDetails(orderId, token) {
    fetch(`https://example.com/api/order/${orderId}`, {
        headers: {
            'Authorization': token
        }
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Failed to fetch order details');
        }
        return response.json();
    })
    .then(order => {
        // Display order info
        const modal = document.getElementById('orderModal');
        const detailsDiv = modal.querySelector('#orderDetails');
        detailsDiv.innerHTML = '';

        const header = document.createElement('h3');
        header.textContent = `Order ID: ${order.id}`;
        detailsDiv.appendChild(header);

        const status = document.createElement('p');
        status.textContent = `Status: ${order.status}`;
        detailsDiv.appendChild(status);

        // Show modal
        modal.style.display = 'block';

        // Setup close button
        const closeBtn = modal.querySelector('.close');
        closeBtn.addEventListener('click', () => {
            modal.style.display = 'none';
        });

        // Setup confirm button
        const confirmBtn = modal.querySelector('#confirmOrderBtn');
        if (order.status === 'Delivered') {
            confirmBtn.style.display = 'none';
        } else {
            confirmBtn.addEventListener('click', () => {
                confirmOrder(order.id, token);
            });
        }
    })
    .catch(error => {
        console.error('Error:', error);
    });
}
```

</details>

## 13.3 Tugas Mandiri

<details>

  <summary>Buka untuk melihat</summary>

Dari dua kode di bawah ini, mana yang kamu ingin cari masalahnya dan perbaiki di tengah-tengah malam, katakanlah jam 1 malam? Mengapa?

```javascript
function processUser(user) {
  if (user) {
    if (user.isActive) {
      if (user.hasPermission) {
        return doSomething(user)
      }
    }
  }
  return null
}
```

```javascript
function processUser(user) {
  if (!isValidCandidate(user)) return null;
  return doSomething(user);
}

function isValidCandidate(user) {
  return user && user.isActive && user.hasPermission;
}
```

</details>
