# Modul 1: Pengantar Praktikum Konstruksi Perangkat Lunak

## 1.1. Konstruksi Perangkat Lunak
Konstruksi adalah bagian penting dari rekayasa perangkat lunak. Konstruksi dilakukan untuk
melakukan pembuatan perangkat lunak yang bermakna secara detail. Dalam pelaksanaannya,
konstruksi terdiri dari kegiatan coding, verifikasi, unit testing, integration testing dan debugging.
Pada praktikum mata kuliah Konstruksi Perangkat Lunak, mahasiswa akan belajar bagaimana
menerapkan teknologi konstruksi perangkat lunak yang sudah dijelaskan di kelas. Pada akhir
pertemuan mahasiswa diharapkan dapat menunjukan penerapan teknologi konstruksi yang benar
dan sesuai dengan kebutuhan.

## 1.2. Ekspektasi Capaian
Setelah mengikuti praktikum ini, mahasiswa diharapkan memiliki kemampuan sebagai berikut:
1. Mampu mengoperasikan dan memanfaatkan IDE, version control, dan GUI Builder sebagai
tools konstruksi.
2. Mampu menerapkan beragam teknologi konstruksi PL.
3. Mampu melakukan validasi dan verifikasi code melalui unit testing, debugging, dan
performance analysis.
4. Mampu menghasilkan kode yang berkualitas melalui penerapan design pattern dan coding
standard.
Kemampuan ini diturunkan dari CLO yang ditentukan untuk mata kuliah Konstruksi Perangkat Lunak.

## 1.3. Garis Besar Materi Praktikum
<table>
	<tbody>
		<tr>
			<td><b>Modul</b></td>
			<td><b>Materi Besar</b></td>
			<td><b>Materi</b></td>
		</tr>
		<tr>
			<td>1</td>
			<td>Pengantar Praktikum</td>
			<td>Pengantar Praktikum KPL</td>
		</tr>
		<tr>
			<td>2</td>
			<td rowspan="2">Alat Konstruksi</td>
			<td>Pemrograman JavaScript</td>
		</tr>
		<tr>
			<td>3</td>
			<td>GUI Berbasis HTML dan CSS</td>
		</tr>
		<tr>
			<td>4</td>
			<td rowspan="7">Teknologi Konstruksi</td>
			<td>Automata dan Table-Driven Construction</td>
		</tr>
		<tr>
			<td>5</td>
			<td>Generics</td>
		</tr>
		<tr>
			<td>6</td>
			<td>Design by Contract dan Defensive Programming</td>
		</tr>
		<tr>
			<td>7</td>
			<td>Grammar-Based Input
Processing Parsing</td>
		</tr>
		<tr>
			<td>8</td>
			<td>Runtime Configuration dan
Internationalization</td>
		</tr>
		<tr>
			<td>9</td>
			<td>API Design dan Construction
Using Swagger</td>
		</tr>
		<tr>
			<td>10</td>
			<td>Library Construction</td>
		</tr>
		<tr>
			<td>11</td>
			<td>Assessment</td>
			<td>Penilaian Tugas Besar CLO2 </td>
		</tr>
		<tr>
			<td>12</td>
			<td>Validasi dan Verifikasi Kode</td>
			<td>Performance Analysis, Unit
Testing, dan Debugging</td>
		</tr>
		<tr>
			<td>13</td>
			<td rowspan="2">Code Quality</td>
			<td>Design Pattern Implementation</td>
		</tr>
		<tr>
			<td>14</td>
			<td>Clean Code </td>
		</tr>
		<tr>
			<td>15</td>
			<td rowspan="2">Tugas Besar</td>
			<td>Review Tugas Besar</td>
		</tr>
		<tr>
			<td>16</td>
			<td>Presentasi Tugas Besar</td>
		</tr>
	</tbody>
</table>

## 1.4 Konfigurasi Git

Jika belum punya Git:
1. Unduh [Git untuk Windows](https://git-scm.com/install/windows), pilih yang _Git for Windows/x64 Setup_
2. Ketika sudah selesai diunduh, buka .EXE-nya untuk memulai instalasi
3. Lanjutkan "Next" pada tahap persetujuan lisensi
<img width="500" src="https://github.com/user-attachments/assets/9027baea-34b1-4ed1-907c-d9d3235ae784" />

4. Lanjutkan "Next" pada tahap pemilihan folder (pastikan ada di "Program Files")
<img width="500" src="https://github.com/user-attachments/assets/f96a23cb-ecb7-408b-bbb4-2a8700a0c464" />

5. PENTING: Pastikan untuk mencentang **Add a GIt Bash Profile to Windows Terminal**
<img width="500" src="https://github.com/user-attachments/assets/ba140689-e7aa-4652-98e1-597f86d3a680" />

6. Lanjutkan "Next" pada tahap pembuatan ikon start menu
<img width="500" src="https://github.com/user-attachments/assets/cb71d96d-f2b2-4b88-8086-0742e072144f" />

7. Pilih **Use Notepad as Git default editor**
<img width="500" src="https://github.com/user-attachments/assets/8b50e43d-0be5-4338-8d38-bf47178e1183" />

8. Lanjutkan "Next" pada tahap pengaturan _git init_
<img width="500" src="https://github.com/user-attachments/assets/761c9a9b-3d3c-4e53-9d6a-6f46229ecb52" />

9. Pilih **Run Git from the Windows Command Prompt** pada tahap ini
<img width="500" src="https://github.com/user-attachments/assets/007cae6f-6a84-4396-a2f0-2039a0780bcc" />

10. Lanjutkan "Next" pada tahap pemilihan SSH
<img width="500" src="https://github.com/user-attachments/assets/c42687d9-b620-41d6-b165-d9fe6e482179" />

11. Lanjutkan "Next" pada tahap pemilihan SSL library
<img width="500" alt="https-transport-backend-1" src="https://github.com/user-attachments/assets/b89c9de7-2577-456d-be4e-e98a79a25c28" />

12. Lanjutkan "Next" pada tahap pemilihan line ending
<img width="500" alt="line-ending-conversions" src="https://github.com/user-attachments/assets/4bb9d1e6-e288-434f-b214-15794395a72a" />

13. Pilih **Use Windows' default console window**
<img width="500" alt="terminal-emulator" src="https://github.com/user-attachments/assets/ece4fdaa-4438-4792-97d9-c57fc125b37b" />

14. Lanjutkan "Next" pada tahap git pull
<img width="500" alt="git-pull-default-behavior" src="https://github.com/user-attachments/assets/e705103e-1b59-4f0f-b269-9c9e16b509ab" />

15. Lanjutkan "Next" pada tahap credential helper
<img width="500" alt="credential-helper" src="https://github.com/user-attachments/assets/34291f51-6ca5-4d22-a12d-0d6ba5b4666e" />

16. Lanjutkan "Next" pada tahap opsi ekstra
<img width="500" alt="extra-options" src="https://github.com/user-attachments/assets/062bf7ae-cc92-44ec-9cfc-c54ffa0508df" />

17. Selesai (jika ada opsi lain, lanjutkan "Next" saja)

18. Verifikasi dengan buka Command Prompt dan ketikkan `git --version`

## 1.5 Instalasi Node.js
Jika belum punya Node.js:
1. Buka [unduhan Node.js](https://nodejs.org/en/download)
2. Gulir ke bawah sedikit dan pilih **Windows Intaller (.msi)**
3. Buka .MSI-nya
4. Lanjutkan sampai selesai

## 1.6 Buat Repositori GitHub
1. Klik tombol `+` di pojok kanan atas dan pilih **New repository**
<img width="250" alt="add repository image" src="https://github.com/user-attachments/assets/8540c685-f064-493f-8da5-d55a49978c4f" />

2. Isikan nama repo dengan format **KPL_NAMA_NIM_KELAS**. Pastikan visibilitasnya **Public**
<img width="450" alt="create new repository image" src="https://github.com/user-attachments/assets/2a5fad9f-18c2-4b81-832e-af61577144a9" />

3. Jika sudah, klik "Create repository"

4. Di komputermu sendiri, pastikan Git telah terinstal. Selanjutnya pilih folder yang diinginkan untuk menyalin repositori yang telah dibuat.

5. Jalankan perintah `git clone https://github.com/adhiansyahancha/KPL_AdhiansyahMPF_2211104038_SE0602.git`. Ganti link dengan repositorimu.

6. Selesai
