# Design Pattern Implementation

| Properti | Nama |
|--|--|
| Nama repositori | `13_Design_Pattern_Implementation` |
| Tugas Pendahuluan | `TP_13`|
| Tugas Mandiri | `TM_13` |

## 13.1 Design pattern

Untuk memahami _design pattern_, kita harus mengetahui apa artinya _pattern_ itu, karena istilah ini punya makna yang berbeda dalam rekayasa perangkat lunak berorientasi objek. _Pattern_ di sini tidak hubungannya dengan ekspresi reguler atau pencocokan pola (_pattern-matchng_).

_Pattern_ merujuk pada dua hal, yaitu uraian dari solusi yang ditawarkan untuk sebuah masalah desain dengan konteks tertentu DAN penerapan solusi itu sendiri (kode program).

Maka, kita bisa mengatakan hal yang sama untuk [_design pattern_](https://link.springer.com/chapter/10.1007/3-540-47910-4_21). Pada 1993, Erich Gamma, Richard Helm, Ralph Johnson, dan John Vlissides (_Gang of Four_) mengusulkan _design pattern_ sebagai "buku" yang berisi solusi-solusi yang berguna untuk masalah desain tertentu. Tujuannya adalah agar orang lain bisa menerapkannya kembali dalam situasi yang mirip di masa depan

Apa saja _pattern_ yang dibukukan? Ada banyak.

|Creational Design Patterns|Structural Design Patterns|Behavioral Design Patterns|
|--|--|--|
|Simple Factory|Adapter|Chain of Responsibility|
|Factory Method|Bridge|Command|
|Abstract Factory|Composite|Iterator|
|Builder|Decorator|Mediator|
|Prototype|Facade|Memento|
|Singleton|Flyweight|Observer|
||Proxy|Visitor|
|||Strategy|
|||State|
|||Template Method|

Dalam modul ini kita akan mengenal beberapa saja, yaitu Singleton, Observer, dan MVC. Jika ini lihat penjelasan yang gampang, cek [Design Patterns for Humans](https://github.com/nilbuild/design-patterns-for-humans) di bawah CC BY 4.0. Beberapa konsep ini diadaptasikan dari sumber tersebut.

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

_Observer_ adalah desain yang memungkinkan sebuah objek (_subject_) memberi tahu pada para penerima (_observers_) ketika _state_ berubah.

```javascript
// Diadatapsikan dari https://stackoverflow.com/a/46074682
class Subject {
  constructor() {
    this.observers = [];
  }

  subscribe(observer) {
    this.observers.push(observer);
  }

  unsubscribe(observer) {
    this.observers = this.observers.filter(obs => obs !== observer);
  }

  getObservers() {
    return "Ada " + this.observers.length + " yang kepo.";
  }

  notify() {
    this.observers.forEach(observer => observer.notify());
  }
}

function Observer(name) {
  return {
    name: name,
    notifiedMessage: `${name} sudah diberi tahu.`,
    notify: function() {
      console.log(this.notifiedMessage);
    }
  };
}

const subject = new Subject();

const observer1 = Observer("Mantan Terindah");
const observer2 = Observer("Mark Zuckerberg");
const observer3 = Observer("Intelijen Israel");

subject.subscribe(observer1);
subject.subscribe(observer2);
subject.subscribe(observer3);

console.log(subject.getObservers()); 
// "Ada 3 yang kepo."

subject.notify();
// Mantan Terindah sudah diberi tahu.
// Mark Zuckerberg sudah diberi tahu.
// Intelijen Israel sudah diberi tahu.

subject.unsubscribe(observer3);
console.log(subject.getObservers()); 
// "Ada 2 yang kepo."

subject.notify();
// Mantan Terindah sudah diberi tahu.
// Mark Zuckerberg sudah diberi tahu.
```

### 13.1.3 MVC

MVC adalah _model-view-controller_. Model adalah data perangkat lunakmu, View adalah penampilan datamu, dan Controller adalah logikanya. Cara terbaik untuk memahami MVC adalah dengan langsung menggunakan pustaka JavaScript yang mengadopsi desain ini.

## 13.2 Tugas Pendahuluan

<details>

  <summary>Buka untuk melihat</summary>

Bukalah repostori kode tugas besarmu dan carilah satu saja _design pattern_ yang digunakan di dalamnya (boleh _design pattern_ apa saja, akan direviu kasus-per-kasus). Sertakan kodenya di tugas ini dan coba jelaskan desainnya.

</details>

## 13.3 Tugas Mandiri

<details>

  <summary>Buka untuk melihat</summary>

Jelaskan dengan kemampuanmu apa itu _event delegation_ dalam _design pattern_ JavaScript. Tidak ada batas bobot kata dalam menjawab tugas ini, tetapi penilaian akan bergantung dari _sepaham_ apa dan _sebagus_ apa kamu menyajikan jawabanmu. 

</details>
