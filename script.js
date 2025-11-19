function myFunction() {
  var input, filter, table, tr, td, i, txtValue;
  input = document.getElementById("myInput");
  filter = input.value.toUpperCase();
  table = document.getElementById("myTable");
  tr = table.getElementsByTagName("tr");
  for (i = 0; i < tr.length; i++) {
    td = tr[i].getElementsByTagName("td")[0];
    if (td) {
      txtValue = td.textContent || td.innerText;
      if (txtValue.toUpperCase().indexOf(filter) > -1) {
        tr[i].style.display = "";
      } else {
        tr[i].style.display = "none";
      }
    }       
  }
}

class siswa{
    constructor(nama, nilai){
        this.nama = nama;
        this.nilai = nilai;
    }
    getStatus() {
    return this.nilai >= 75 ? "Lulus" : "Tidak Lulus";
  }
}

const siswa1 = new siswa("epul", 70);
const Lulus = siswa1.getStatus()


console.log(Lulus)
