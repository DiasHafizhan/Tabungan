let user = JSON.parse(localStorage.getItem('currentUser')) || [];
const alert = document.querySelector('.message');
const username = document.getElementById('username')


const btnProfile = document.getElementById('btnProfile');

user.map((item) => {
  if (item.username) {
    btnProfile.disabled = true;
    username.textContent = item.username

    return
  } else {
    btnProfile.disabled = false;
    return
  }
})

function openProfile() {
  const boxUser = document.querySelector('.box-user')
  boxUser.style.display = 'flex'
}


function handelUser(e) {
  e.preventDefault();

  const usernameInp = document.getElementById('user');
  const tabunganInp = document.getElementById('tabungan');
  let tabunganBersih = tabunganInp.value.replace(/\./g, "");

  let username = usernameInp.value;
  let uang = parseInt(tabunganBersih) || 0;

  if (!username.trim() || !uang) {
    alert.textContent = 'Username dan Jumlah Tabungan tidak boleh kosong'
    return
  }

  user.push({ username, uang })
  localStorage.setItem('currentUser', JSON.stringify(user))

  closeProfile()
}


function closeProfile() {
  const boxUser = document.querySelector('.box-user')
  boxUser.style.display = 'none'
}







let table = JSON.parse(localStorage.getItem('history')) || [];
const message = document.querySelector('.message');
const totalUang = document.getElementById('totalUang');
const totalPengeluaran = document.getElementById('totalPengeluaran');
const totalTabungan = document.getElementById('totalTabungan');

document.addEventListener('DOMContentLoaded', loadTable)


function updateTotal() {
  // const user = JSON.parse(localStorage.getItem('currentUser'))
  totalUang.textContent = `Rp. ${user[0].uang.toLocaleString()}`

  total = user[0].uang
  console.log(total)
  totalPg = 0
  totalTb = 0

  table.map(item => {

    if (item.pengeluaran) {
      total -= item.price
      totalPg += item.price
      totalUang.textContent = `Rp. ${total.toLocaleString()}`
      totalPengeluaran.textContent = `-Rp. ${totalPg.toLocaleString()}`
      return
    } else if (item.tabungan) {
      console.log(item.tabungan)
      total += item.price
      totalTb += item.price
      totalUang.textContent = `Rp. ${total.toLocaleString()}`
      totalTabungan.textContent = `+${totalTb.toLocaleString()}`
      return
    }
  })
}

function loadTable() {
  const tBody = document.getElementById('tBody')

  tBody.innerHTML = ''

  table.map((item, index) => {
    const tr = document.createElement('tr')

    tr.innerHTML = `
    <td>${index + 1}</td>
    <td>${item.nama}</td>
    <td>
      <p class="${item.pengeluaran === true ? 'pengeluaran' : 'tabungan'}">
        ${item.pengeluaran === true ? 'Pengeluaran' : 'Tabungan'}
      </p>
    </td>
    <td>Rp. ${item.price.toLocaleString()}</td>
    <td style="text-align: center">
      <button class="btn-action btn-delete" onclick="handleDelete(${item.id})">
        Hapus
      </button>
    </td>
    `
    tBody.appendChild(tr)
  })

  updateTotal()
}


function handelInp(e) {
  e.preventDefault();
  
  const namaInp = document.getElementById('namaProduk');
  const priceInp = document.getElementById('productPrice');
  const tabunganInp = document.getElementById('tabungan');
  const pengeluaranInp = document.getElementById('pengeluaran');

  let nama = namaInp.value.trim();
  let price = parseInt(priceInp.value) || 0;
  
  // Mengambil status check (true/false)
  let isTabungan = tabunganInp.checked;
  let isPengeluaran = pengeluaranInp.checked;

  // 1. Validasi Nama & Harga
  if (!nama || price <= 0) {
    message.textContent = 'Masukkan Nama dan Harga terlebih dahulu';
    return;
  } 
  
  // 2. Validasi Jika Keduanya Dipilih
  if (isTabungan && isPengeluaran) {
    message.textContent = 'Anda harus pilih salah satu (Tabungan atau Pengeluaran)';
    return;
  } 
  
  // 3. Validasi Jika Tidak Ada yang Dipilih
  if (!isTabungan && !isPengeluaran) {
    message.textContent = 'Pilih salah satu status terlebih dahulu';
    return;
  }

  // Tentukan tipe untuk disimpan ke history agar lebih mudah dibaca
  const tipe = isTabungan ? 'Tabungan' : 'Pengeluaran';

  // Simpan ke array table
  table.push({ 
    id: Date.now(), // Gunakan timestamp agar ID unik
    nama, 
    price, 
    tipe: tipe 
  });

  localStorage.setItem('history', JSON.stringify(table));
  
  // Reset Form
  namaInp.value = "";
  priceInp.value = "";
  tabunganInp.checked = false;
  pengeluaranInp.checked = false;

  loadTable();
  closeInp();
}

// function handelInp(e) {
//   e.preventDefault()
//   const namaInp = document.getElementById('namaProduk')
//   const priceInp = document.getElementById('productPrice');
//   const tabunganInp = document.getElementById('tabungan');
//   const pengeluaranInp = document.getElementById('pengeluaran');

//   let nama = namaInp.value;
//   let price = parseInt(priceInp.value);
//   let tabungan = tabunganInp.checked;
//   let pengeluaran = pengeluaranInp.checked;

//   console.log(tabungan)

//   if (!nama.trim() || !price) {
//     message.textContent = 'Masukan Nama dan Price nya terlibih dahulu'
//     return
//   }
//   if (tabungan && pengeluaran) {
//     message.textContent = 'Anda harus pilih salah satu'
//     return
//   }
//   // } else if (!tabungan && !pengeluaran) {
//   //   message.textContent = 'Anda harus memilih salah satu status terlebih dahulu'
//   //   return
//   // }

//   table.push({ id: table.length + 1, nama, price, tabungan, pengeluaran })
//   localStorage.setItem('history', JSON.stringify(table))
//   console.log(table)

//   namaInp.value = ""
//   priceInp.value = ""
//   pengeluaranInp.checked = false
//   tabunganInp.checked = false

//   loadTable()
//   closeInp()
// }

function handleDelete(id) {
  table = table.filter((item) => item.id !== id)
  localStorage.setItem('history', JSON.stringify(table))
  loadTable()
}

function handelBox() {
  // Mencari elemen container
  const container = document.querySelector('.container-inp');
  // Mengubah display menjadi flex agar muncul di tengah
  container.style.display = 'flex';
}

// Fungsi tambahan untuk tombol Close
function closeInp() {
  const container = document.querySelector('.container-inp');
  container.style.display = 'none';
  loadTable()
}