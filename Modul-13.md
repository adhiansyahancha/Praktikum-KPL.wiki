# Design Pattern Implementation

| Properti | Nama |
|--|--|
| Nama repositori | `13_Design_Pattern_Implementation` |
| Tugas Pendahuluan | `TP_13`|
| Tugas Mandiri | `TM_13` |

## 13.1 Design pattern

Pada 1993, Erich Gamma, Richard Helm, Ralph Johnson, dan John Vlissides (_Gang of Four_) mengusulkan dan memopulerkan konsep [_design pattern_](https://link.springer.com/chapter/10.1007/3-540-47910-4_21). Ini bukanlah bahasa baru, melainkan sebuah ide untuk menyimpan pengetahuan desain yang berhasil diterapkan dengan baik dalam situasi tertentu. Tujuannya adalah agar orang lain dapat menerapkannya kembali dalam situasi yang mirip di masa depan.

Desain apa yang disimpan dalam ide ini? Ada banyak.

| Jenis | Creational | Structural | Behavioral |
|---|---|---|---|
| Kelas | Factory Method | Adapter (class), Bridge (class) | Template Method |
| Objek | Abstract Factory, Prototype, Singleton, Lazy Loading | Adapter (object), Bridge (object), Glue, Proxy, DAO | Chain of Responsibility, Command, Observer, State, Strategy |
| Campuran | Builder | Composite, Wrapper | Interpreter, MVC |

Dalam modul ini kita akan mengenal beberapa saja, yaitu Singleton, Observer, Factory, dan MVC. Jika ini lihat penjelasan yang gampang, cek [Design Patterns for Humans](https://github.com/nilbuild/design-patterns-for-humans) di bawah CC BY 4.0. Beberapa konsep ini diadaptasikan dari sumber itu.

### 13.1.1 Singleton

Singleton pada dasarnya adalah desain yang memastikan bahwa hanya ada satu saja objek yang dibuat, tidak boleh lebih.

Di JavaScript, singleton bisa sesederhana ini.

```javascript
const President = Object.freeze({
  name: "Partia",
  greet: function() {
    console.log(`Selamat pagi, nama saya ${President.name}`);
  }
});

const p1 = President;
const p2 = President;

console.log(p1 === p2); // true
console.log(p1 == p2);  // true
```

Tidak perlu pakai kata kunci `new` karena ia sudah objek tersendiri, bukan objek buatan dari kelas.

Jika kita ingin menulisnya dalam bentuk kelas, kita kembalikan objek langsung dari kelas itu sendiri.

```javascript
class President {
  static instance;

  constructor(name="") {
    if (President.instance) {
      return President.instance;
    }
    President.instance = this;
    this.name = name;
    return this;
  }

  greet() {
    console.log(`Selamat pagi, nama saya ${this.name}`);
  }
}

const p1 = new President("Partia");
const p2 = new President("Aitrap");
console.log(p1 === p2); // true
p1.greet(); // Selamat pagi, nama saya Partia
p2.greet(); // Selamat pagi, nama saya Partia
```
### 13.1.2 Observer

### 13.1.3 Factory

### 13.1.X MVC

MVC adalah _model-view-controller_. Model adalah data perangkat lunakmu, View adalah penampilan datamu, dan Controller adalah logikanya.

# 13.2 Tugas Pendahuluan

<details>

  <summary>Buka untuk melihat</summary>

Bukalah repostori kode tugas besarmu dan carilah satu saja _design pattern_ yang digunakan di dalamnya (boleh _design pattern_ apa saja, akan direviu kasus-per-kasus). Sertakan kodenya di tugas ini dan coba jelaskan desainnya.

</details>

# 13.3 Tugas Mandiri

<details>

  <summary>Buka untuk melihat</summary>

Ditunggu ya!

</details>
