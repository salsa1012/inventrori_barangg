let barang = [
  { nama: "Keyboard", stok: 10 },
  { nama: "Mouse", stok: 15 },
  { nama: "Monitor", stok: 5 },
  { nama: "cpu",stok: 5 }
];

function tampilkanBarang() {
  let output = "<ul>";
  for (let i = 0; i < barang.length; i++) {
    output += `<li>${barang[i].nama} — Stok: ${barang[i].stok}</li>`;
  }
  output += "</ul>";
  document.getElementById("list").innerHTML = output;
}

tampilkanBarang();

function tambah() {
  let index = document.getElementById("pilihBarang").value;
  let jumlah = parseInt(document.getElementById("jumlah").value);
  
  barang[index].stok += jumlah;
  tampilkanBarang();
}

function kurang() {
  let index = document.getElementById("pilihBarang").value;
  let jumlah = parseInt(document.getElementById("jumlah").value);

  if (barang[index].stok - jumlah < 0) {
    alert("Stok tidak boleh minus!");
  } else {
    barang[index].stok -= jumlah;
    tampilkanBarang();
  }
}

function hitungTotalStok() {
  let total = 0;
  for (let i = 0; i < barang.length; i++) {
    total += barang[i].stok;
  }
  alert("Total barang di gudang ada: " + total);
}
