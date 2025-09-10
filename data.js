// Deklarasi variabel
const nama = "Muhammad Fitrah Wibowo";
const usia = 11

let biodata = document.getElementById('biodata');

// Fungsi untuk menghasilkan biodata berdasarkan usia
function generateBiodata() {
  let generasi // Menggunakan 'let' karena nilainya akan berubah
  // Kondisi 'if' untuk memeriksa apakah pengguna adalah remaja
  if (usia > 10 && usia < 18) {
    generasi = "generasi remaja";
  }
  else if (usia > 18 && usia < 30) {
    generasi = "generasi dewasa";
  }
  else if (usia >= 30) {
    generasi = "generasi tua";
  }
  else if (usia < 10 && usia > 5) {
    generasi = "generasi anak-anak";
  }
  else if (usia > 2 && usia < 5) {
    generasi = "generasi balita";
  }
  else {
    // Ini adalah jika kondisi tidak terpenuhi
    generasi = "generasi bayi";
  }
  // Menampilkan hasil generasi ke konsol, jika ada
   return biodata.innerHTML = generasi
}

// Menampilkan variabel ke konsol
console.log(nama);
console.log(usia);

// Memanggil fungsi untuk menjalankan logika
generateBiodata()