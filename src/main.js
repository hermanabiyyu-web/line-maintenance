import './style.css'

const savedMachines = localStorage.getItem('line_maintenance_machines')
let machines = savedMachines ? JSON.parse(savedMachines) : []
let editingId = null
const savedBreakdowns = localStorage.getItem('line_maintenance_breakdowns')
let breakdowns = savedBreakdowns ? JSON.parse(savedBreakdowns) : []
let editingBreakdownId = null
const savedJobs = localStorage.getItem('line_maintenance_jobs')
let jobs = savedJobs ? JSON.parse(savedJobs) : []
let editingJobId = null

document.querySelector('#app').innerHTML = `
  <section id="splash" class="screen splash">
    <img class="brand-mark" src="/medifarma-logo.png" alt="Logo Medifarma">
    <div class="brand-name">MEDIFARMA</div>
    <h1>LINE MAINTENANCE</h1>
    <p>MLI PRODUCTION</p>
    <div class="gear">⚙</div>
    <div class="loading">MAINTENANCE SYSTEM</div>
    <div class="progress"><span></span></div>
  </section>

  <section id="login" class="screen login hidden">
    <div class="login-brand">
      <img class="brand-mark" src="/medifarma-logo.png" alt="Logo Medifarma">
      <div class="brand-name">MEDIFARMA</div>
      <h1>LINE MAINTENANCE</h1>
      <p>MLI PRODUCTION</p>
    </div>
    <div class="login-card">
      <h2>LOGIN USER</h2>
      <p class="subtitle">Silakan masuk untuk melanjutkan</p>
      <form id="loginForm">
        <label>Username / Email</label>
        <input type="text" placeholder="Masukkan username atau email" required>
        <label>Password</label>
        <input type="password" placeholder="Masukkan password" required>
        <button type="submit">MASUK</button>
      </form>
      <p class="notice">AUTHORIZED PERSONNEL ONLY</p>
    </div>
    <footer>LINE MAINTENANCE · MLI PRODUCTION</footer>
  </section>

  <section id="dashboard" class="dashboard hidden">
    <header class="dash-header">
      <div class="dash-brand">
        <img src="/medifarma-logo.png" alt="Medifarma">
        <div><strong>LINE MAINTENANCE</strong><small>MLI PRODUCTION</small></div>
      </div>
      <button id="logoutBtn" class="logout-btn">KELUAR</button>
    </header>
    <main class="dash-content">
      <div class="welcome">
        <p>MAINTENANCE MANAGEMENT SYSTEM</p>
        <h2>Dashboard</h2>
        <span>Ringkasan aktivitas maintenance</span>
      </div>
      <div class="stat-grid">
        <div class="stat-card"><span>Total Mesin</span><strong id="totalMachines">0</strong><small>Data mesin</small></div>
        <div class="stat-card"><span>Breakdown</span><strong id="totalBreakdowns">0</strong><small>Kerusakan aktif</small></div>
        <div class="stat-card"><span>Job Order</span><strong id="totalJobs">0</strong><small>Pekerjaan berjalan</small></div>
        <div class="stat-card"><span>PM</span><strong id="totalPM">0</strong><small>Preventive maintenance</small></div>
      </div>
      <h3>MENU MAINTENANCE</h3>
      <div class="menu-grid">
        <button class="menu-card" id="openMachines"><span>⚙️</span><strong>Data Mesin</strong><small>Daftar mesin produksi</small></button>
        <button class="menu-card" id="openBreakdowns"><span>🚨</span><strong>Laporan Kerusakan</strong><small>Catat breakdown mesin</small></button>
        <button class="menu-card" id="openJobs"><span>🛠️</span><strong>Riwayat Pekerjaan</strong><small>Aktivitas perbaikan</small></button>
        <button class="menu-card" id="openPM"><span>📅</span><strong>Preventive Maintenance</strong><small>Jadwal dan pelaksanaan PM</small></button>
        <button class="menu-card" id="openSpare"><span>📦</span><strong>Spare Part</strong><small>Persediaan suku cadang</small></button>
        <button class="menu-card" id="openReports"><span>📊</span><strong>Laporan MTTR & MTBF</strong><small>Analisis performa mesin</small></button>
      </div>
    </main>
    <footer class="dash-footer">LINE MAINTENANCE · MLI PRODUCTION</footer>
  </section>

  <section id="machinesPage" class="dashboard hidden">
    <header class="dash-header">
      <div class="dash-brand">
        <img src="/medifarma-logo.png" alt="Medifarma">
        <div><strong>DATA MESIN</strong><small>MLI PRODUCTION</small></div>
      </div>
      <button id="backDashboard" class="logout-btn">KEMBALI</button>
    </header>
    <main class="dash-content">
      <div class="welcome">
        <p>MASTER DATA</p>
        <h2>Data Mesin</h2>
        <span>Daftar mesin produksi dan informasi teknis</span>
      </div>
      <div class="machine-form-card">
        <h3 id="machineFormTitle">TAMBAH MESIN BARU</h3>
        <form id="machineForm">
          <label>Kode Mesin</label>
          <input id="machineCode" placeholder="Contoh: MCH-001" required>
          <label>Nama Mesin</label>
          <input id="machineName" placeholder="Nama mesin produksi" required>
          <label>Area / Line Produksi</label>
          <input id="machineArea" placeholder="Contoh: Line 1" required>
          <label>Merk / Tipe</label>
          <input id="machineType" placeholder="Merk atau tipe mesin">
          <label>Status Mesin</label>
          <select id="machineStatus">
            <option value="Running">Running</option>
            <option value="Standby">Standby</option>
            <option value="Maintenance">Maintenance</option>
          </select>
          <button type="submit" id="saveMachine">SIMPAN MESIN</button>
          <button type="button" id="cancelEdit" class="cancel-btn hidden">BATAL EDIT</button>
        </form>
      </div>
      <div class="machine-list-heading">
        <h3>DAFTAR MESIN</h3>
        <span id="machineCount">0 Mesin</span>
      </div>
      <div id="machineList"></div>
    </main>
    <footer class="dash-footer">LINE MAINTENANCE · MLI PRODUCTION</footer>
  </section>

  <section id="breakdownPage" class="dashboard hidden">
    <header class="dash-header">
      <div class="dash-brand">
        <img src="/medifarma-logo.png" alt="Medifarma">
        <div><strong>LAPORAN KERUSAKAN</strong><small>MLI PRODUCTION</small></div>
      </div>
      <button id="backBreakdown" class="logout-btn">KEMBALI</button>
    </header>
    <main class="dash-content">
      <div class="welcome">
        <p>BREAKDOWN MANAGEMENT</p>
        <h2>Laporan Kerusakan</h2>
        <span>Pencatatan dan pemantauan kerusakan mesin</span>
      </div>
      <div class="breakdown-form-card">
        <h3 id="breakdownFormTitle">BUAT LAPORAN KERUSAKAN</h3>
        <form id="breakdownForm">
          <label>Mesin</label>
          <select id="breakdownMachine" required>
            <option value="">Pilih mesin</option>
          </select>
          <label>Tanggal dan Waktu Kerusakan</label>
          <input id="breakdownDate" type="datetime-local" required>
          <label>Tingkat Kerusakan</label>
          <select id="breakdownLevel">
            <option>Normal</option>
            <option>Menengah</option>
            <option>Kritis</option>
          </select>
          <label>Deskripsi Kerusakan</label>
          <textarea id="breakdownDescription" required placeholder="Jelaskan kerusakan mesin"></textarea>
          <label>Dugaan Penyebab</label>
          <textarea id="breakdownCause" placeholder="Masukkan dugaan penyebab"></textarea>
          <label>Status</label>
          <select id="breakdownStatus">
            <option>Open</option>
            <option>In Progress</option>
            <option>Closed</option>
          </select>
          <button type="submit" id="saveBreakdown">SIMPAN LAPORAN</button>
          <button type="button" id="cancelBreakdownEdit" class="cancel-btn hidden">BATAL EDIT</button>
        </form>
      </div>
      <div class="machine-list-heading">
        <h3>RIWAYAT KERUSAKAN</h3>
        <span id="breakdownCount">0 Laporan</span>
      </div>
      <div id="breakdownList"></div>
    </main>
    <footer class="dash-footer">LINE MAINTENANCE · MLI PRODUCTION</footer>
  </section>


  <section id="jobsPage" class="dashboard hidden">
    <header class="dash-header">
      <div class="dash-brand">
        <img src="/medifarma-logo.png" alt="Medifarma">
        <div><strong>RIWAYAT PEKERJAAN</strong><small>MLI PRODUCTION</small></div>
      </div>
      <button id="backJobs" class="logout-btn">KEMBALI</button>
    </header>
    <main class="dash-content">
      <div class="welcome">
        <p>MAINTENANCE JOB ORDER</p>
        <h2>Riwayat Pekerjaan</h2>
        <span>Pencatatan aktivitas dan perbaikan mesin</span>
      </div>
      <div class="job-form-card">
        <h3 id="jobFormTitle">BUAT JOB ORDER</h3>
        <form id="jobForm">
          <label>Nomor Job Order</label>
          <input id="jobNumber" readonly>
          <label>Mesin</label>
          <select id="jobMachine" required>
            <option value="">Pilih mesin</option>
          </select>
          <label>Laporan Kerusakan</label>
          <select id="jobBreakdown">
            <option value="">Tidak terkait breakdown</option>
          </select>
          <label>Nama Teknisi</label>
          <input id="jobTechnician" placeholder="Nama teknisi" required>
          <label>Waktu Mulai</label>
          <input id="jobStart" type="datetime-local" required>
          <label>Waktu Selesai</label>
          <input id="jobFinish" type="datetime-local">
          <label>Tindakan Perbaikan</label>
          <textarea id="jobAction" required placeholder="Jelaskan tindakan perbaikan"></textarea>
          <label>Spare Part Digunakan</label>
          <textarea id="jobSparepart" placeholder="Nama dan jumlah spare part"></textarea>
          <label>Status Pekerjaan</label>
          <select id="jobStatus">
            <option>Open</option>
            <option>In Progress</option>
            <option>Closed</option>
          </select>
          <button type="submit" id="saveJob">SIMPAN JOB ORDER</button>
          <button type="button" id="cancelJobEdit" class="cancel-btn hidden">BATAL EDIT</button>
        </form>
      </div>
      <div class="machine-list-heading">
        <h3>DAFTAR PEKERJAAN</h3>
        <span id="jobCount">0 Job Order</span>
      </div>
      <div id="jobList"></div>
    </main>
    <footer class="dash-footer">LINE MAINTENANCE · MLI PRODUCTION</footer>
  </section>


  <section id="pmPage" class="dashboard hidden">
    <header class="dash-header">
      <div class="dash-brand"><img src="/medifarma-logo.png" alt="Medifarma"><div><strong>LINE MAINTENANCE</strong><small>MLI PRODUCTION</small></div></div>
      <button type="button" id="backPM" class="logout-btn">KEMBALI</button>
    </header>
    <main class="dash-content">
      <h2>PREVENTIVE MAINTENANCE</h2>
      <div class="job-form-card">
        <h3 id="pmFormTitle">JADWAL PREVENTIVE MAINTENANCE</h3>
        <form id="pmForm">
          <label>Mesin</label>
          <select id="pmMachine" required></select>
          <label>Jenis PM</label>
          <input id="pmType" placeholder="Contoh: Inspeksi rutin" required>
          <label>Tanggal PM</label>
          <input id="pmDate" type="date" required>
          <label>Nama Teknisi</label>
          <input id="pmTechnician" placeholder="Nama teknisi" required>
          <label>Checklist Pekerjaan</label>
          <textarea id="pmChecklist" placeholder="Daftar pemeriksaan"></textarea>
          <label>Catatan</label>
          <textarea id="pmNotes" placeholder="Catatan tambahan"></textarea>
          <label>Status</label>
          <select id="pmStatus">
            <option>Scheduled</option>
            <option>In Progress</option>
            <option>Completed</option>
            <option>Overdue</option>
          </select>
          <button type="submit" id="savePM">SIMPAN PM</button>
          <button type="button" id="cancelPMEdit" class="cancel-btn hidden">BATAL EDIT</button>
        </form>
      </div>
      <div class="machine-list-heading">
        <h3>DAFTAR PREVENTIVE MAINTENANCE</h3>
        <span id="pmCount">0 PM</span>
      </div>
      <div id="pmList"></div>
    </main>
    <footer class="dash-footer">LINE MAINTENANCE · MLI PRODUCTION</footer>
  </section>



  <section id="reportsPage" class="dashboard hidden">
    <header class="dash-header">
      <div class="dash-brand">
        <img src="/medifarma-logo.png" alt="Medifarma">
        <div><strong>LINE MAINTENANCE</strong><small>MLI PRODUCTION</small></div>
      </div>
      <button type="button" id="backReports" class="logout-btn">KEMBALI</button>
    </header>
    <main class="dash-content">
      <h2>LAPORAN MTTR & MTBF</h2>
      <p class="report-note">Analisis performa dan keandalan mesin</p>

      <div class="stat-grid">
        <article class="stat-card">
          <span>TOTAL BREAKDOWN</span>
          <strong id="reportBreakdowns">0</strong>
        </article>
        <article class="stat-card">
          <span>JOB SELESAI</span>
          <strong id="reportClosedJobs">0</strong>
        </article>
        <article class="stat-card">
          <span>MTTR RATA-RATA</span>
          <strong id="reportMTTR">-</strong>
        </article>
        <article class="stat-card">
          <span>MTBF ESTIMASI</span>
          <strong id="reportMTBF">-</strong>
        </article>
      </div>

      <div class="machine-list-heading">
        <h3>PERFORMA PER MESIN</h3>
      </div>
      <div id="reportMachineList"></div>
      <p class="report-note">
        Catatan: MTBF dihitung dari jarak kalender antar waktu breakdown.
        Angka ini merupakan estimasi, bukan jam operasi aktual mesin.
        MTTR dihitung dari Job Order berstatus Closed dengan waktu mulai
        dan selesai yang valid.
      </p>
    </main>
    <footer class="dash-footer">LINE MAINTENANCE · MLI PRODUCTION</footer>
  </section>

  <section id="sparePage" class="dashboard hidden">
    <header class="dash-header">
      <div class="dash-brand"><img src="/medifarma-logo.png" alt="Medifarma"><div><strong>LINE MAINTENANCE</strong><small>MLI PRODUCTION</small></div></div>
      <button type="button" id="backSpare" class="logout-btn">KEMBALI</button>
    </header>
    <main class="dash-content">
      <h2>SPARE PART MANAGEMENT</h2>
      <div class="job-form-card">
        <h3>TAMBAH MASTER SPARE PART</h3>
        <form id="spareForm">
          <label>Kode Spare Part</label>
          <input id="spareCode" required>
          <label>Nama Spare Part</label>
          <input id="spareName" required>
          <label>Lokasi Penyimpanan</label>
          <input id="spareLocation">
          <label>Stok Awal</label>
          <input id="spareInitial" type="number" min="0" value="0" required>
          <label>Minimum Stok</label>
          <input id="spareMinimum" type="number" min="0" value="1" required>
          <button type="submit">SIMPAN SPARE PART</button>
        </form>
      </div>
      <div class="job-form-card">
        <h3>TRANSAKSI STOK</h3>
        <form id="spareMovementForm">
          <label>Pilih Spare Part</label>
          <select id="movementPart" required></select>
          <label>Jenis Transaksi</label>
          <select id="movementType">
            <option value="in">STOK MASUK</option>
            <option value="out">STOK KELUAR</option>
          </select>
          <label>Jumlah</label>
          <input id="movementQty" type="number" min="1" required>
          <label>Keterangan</label>
          <textarea id="movementNote"></textarea>
          <button type="submit">SIMPAN TRANSAKSI</button>
        </form>
      </div>
      <div class="machine-list-heading">
        <h3>DAFTAR PERSEDIAAN</h3>
        <span id="spareCount">0 Item</span>
      </div>
      <div id="spareList"></div>
      <div class="machine-list-heading">
        <h3>RIWAYAT TRANSAKSI</h3>
        <span id="movementCount">0 Transaksi</span>
      </div>
      <div id="spareHistory"></div>
    </main>
    <footer class="dash-footer">LINE MAINTENANCE · MLI PRODUCTION</footer>
  </section>
`

const $ = id => document.getElementById(id)

function saveMachines() {
  localStorage.setItem('line_maintenance_machines', JSON.stringify(machines))
  renderMachines()
}

function renderMachines() {
  $('totalMachines').textContent = machines.length
  $('machineCount').textContent = `${machines.length} Mesin`

  if (!machines.length) {
    $('machineList').innerHTML = '<div class="empty-machine">Belum ada data mesin. Silakan tambahkan mesin baru.</div>'
    return
  }

  $('machineList').innerHTML = machines.map(machine => `
    <article class="machine-card">
      <div class="machine-card-top">
        <div>
          <strong>${escapeHTML(machine.name)}</strong>
          <small>${escapeHTML(machine.code)}</small>
        </div>
        <span class="machine-status ${machine.status.toLowerCase()}">${escapeHTML(machine.status)}</span>
      </div>
      <p>📍 Area: ${escapeHTML(machine.area)}</p>
      <p>🏭 Merk / Tipe: ${escapeHTML(machine.type || '-')}</p>
      <div class="machine-actions">
        <button type="button" data-edit="${machine.id}">EDIT</button>
        <button type="button" data-delete="${machine.id}" class="delete-btn">HAPUS</button>
      </div>
    </article>
  `).join('')
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;',
    '"': '&quot;', "'": '&#039;'
  })[char])
}

function resetMachineForm() {
  editingId = null
  $('machineForm').reset()
  $('machineFormTitle').textContent = 'TAMBAH MESIN BARU'
  $('saveMachine').textContent = 'SIMPAN MESIN'
  $('cancelEdit').classList.add('hidden')
}

setTimeout(() => {
  $('splash').classList.add('hidden')
  $('login').classList.remove('hidden')
}, 3000)

$('loginForm').addEventListener('submit', event => {
  event.preventDefault()
  const username = $('loginForm').querySelectorAll('input')[0].value.trim()
  const password = $('loginForm').querySelectorAll('input')[1].value

  if (username !== 'supervisor' || password !== '123456') {
    alert('Username atau password salah!')
    return
  }

  $('login').classList.add('hidden')
  $('dashboard').classList.remove('hidden')
  renderMachines()
  $('loginForm').reset()
})
$('logoutBtn').addEventListener('click', () => {
  $('dashboard').classList.add('hidden')
  $('login').classList.remove('hidden')
})

$('openMachines').addEventListener('click', () => {
  $('dashboard').classList.add('hidden')
  $('machinesPage').classList.remove('hidden')
  renderMachines()
})

$('backDashboard').addEventListener('click', () => {
  resetMachineForm()
  $('machinesPage').classList.add('hidden')
  $('dashboard').classList.remove('hidden')
  renderMachines()
})

$('machineForm').addEventListener('submit', event => {
  event.preventDefault()

  const machine = {
    id: editingId || Date.now().toString(),
    code: $('machineCode').value.trim(),
    name: $('machineName').value.trim(),
    area: $('machineArea').value.trim(),
    type: $('machineType').value.trim(),
    status: $('machineStatus').value
  }

  const duplicate = machines.some(item =>
    item.code.toLowerCase() === machine.code.toLowerCase() && item.id !== editingId
  )

  if (duplicate) {
    alert('Kode mesin sudah digunakan. Gunakan kode lain.')
    return
  }

  if (editingId) {
    machines = machines.map(item => item.id === editingId ? machine : item)
  } else {
    machines.push(machine)
  }

  saveMachines()
  resetMachineForm()
  alert('Data mesin berhasil disimpan.')
})

$('cancelEdit').addEventListener('click', resetMachineForm)

$('machineList').addEventListener('click', event => {
  const editId = event.target.dataset.edit
  const deleteId = event.target.dataset.delete

  if (editId) {
    const machine = machines.find(item => item.id === editId)
    if (!machine) return

    editingId = machine.id
    $('machineCode').value = machine.code
    $('machineName').value = machine.name
    $('machineArea').value = machine.area
    $('machineType').value = machine.type
    $('machineStatus').value = machine.status
    $('machineFormTitle').textContent = 'EDIT DATA MESIN'
    $('saveMachine').textContent = 'UPDATE MESIN'
    $('cancelEdit').classList.remove('hidden')
    $('machineForm').scrollIntoView({ behavior: 'smooth' })
  }

  if (deleteId) {
    const machine = machines.find(item => item.id === deleteId)
    if (!machine) return

    if (confirm(`Hapus mesin ${machine.name}?`)) {
      machines = machines.filter(item => item.id !== deleteId)
      saveMachines()
    }
  }
})


function saveBreakdowns() {
  localStorage.setItem('line_maintenance_breakdowns', JSON.stringify(breakdowns))
  renderBreakdowns()
  renderDashboardStats()
}

function populateBreakdownMachines() {
  $('breakdownMachine').innerHTML =
    '<option value="">Pilih mesin</option>' +
    machines.map(machine =>
      `<option value="${machine.id}">${escapeHTML(machine.code)} - ${escapeHTML(machine.name)}</option>`
    ).join('')
}

function renderBreakdowns() {
  $('breakdownCount').textContent = `${breakdowns.length} Laporan`

  if (!breakdowns.length) {
    $('breakdownList').innerHTML =
      '<div class="empty-machine">Belum ada laporan kerusakan.</div>'
    return
  }

  $('breakdownList').innerHTML = [...breakdowns].reverse().map(item => {
    const machine = machines.find(m => m.id === item.machineId)
    const statusClass = item.status.toLowerCase().replace(' ', '-')

    return `
      <article class="breakdown-card">
        <h4>${escapeHTML(machine ? machine.name : 'Mesin tidak ditemukan')}</h4>
        <p>Kode: ${escapeHTML(machine ? machine.code : '-')}</p>
        <p>Waktu: ${escapeHTML(item.date.replace('T', ' '))}</p>
        <p>Tingkat: ${escapeHTML(item.level)}</p>
        <p>Kerusakan: ${escapeHTML(item.description)}</p>
        <p>Penyebab: ${escapeHTML(item.cause || '-')}</p>
        <span class="breakdown-status ${statusClass}">${escapeHTML(item.status)}</span>
        <div class="breakdown-actions">
          <button type="button" data-breakdown-edit="${item.id}">EDIT</button>
          <button type="button" data-breakdown-delete="${item.id}" class="delete-btn">HAPUS</button>
        </div>
      </article>
    `
  }).join('')
}

function resetBreakdownForm() {
  editingBreakdownId = null
  $('breakdownForm').reset()
  $('breakdownFormTitle').textContent = 'BUAT LAPORAN KERUSAKAN'
  $('saveBreakdown').textContent = 'SIMPAN LAPORAN'
  $('cancelBreakdownEdit').classList.add('hidden')
}

$('openBreakdowns').addEventListener('click', () => {
  $('dashboard').classList.add('hidden')
  $('breakdownPage').classList.remove('hidden')
  populateBreakdownMachines()
  renderBreakdowns()
})

$('backBreakdown').addEventListener('click', () => {
  resetBreakdownForm()
  $('breakdownPage').classList.add('hidden')
  $('dashboard').classList.remove('hidden')
})

$('breakdownForm').addEventListener('submit', event => {
  event.preventDefault()

  const item = {
    id: editingBreakdownId || Date.now().toString(),
    machineId: $('breakdownMachine').value,
    date: $('breakdownDate').value,
    level: $('breakdownLevel').value,
    description: $('breakdownDescription').value.trim(),
    cause: $('breakdownCause').value.trim(),
    status: $('breakdownStatus').value
  }

  if (editingBreakdownId) {
    breakdowns = breakdowns.map(old =>
      old.id === editingBreakdownId ? item : old
    )
  } else {
    breakdowns.push(item)
  }

  saveBreakdowns()
  resetBreakdownForm()
  alert('Laporan kerusakan berhasil disimpan.')
})

$('cancelBreakdownEdit').addEventListener('click', resetBreakdownForm)

$('breakdownList').addEventListener('click', event => {
  const editId = event.target.dataset.breakdownEdit
  const deleteId = event.target.dataset.breakdownDelete

  if (editId) {
    const item = breakdowns.find(entry => entry.id === editId)
    if (!item) return

    populateBreakdownMachines()
    editingBreakdownId = item.id
    $('breakdownMachine').value = item.machineId
    $('breakdownDate').value = item.date
    $('breakdownLevel').value = item.level
    $('breakdownDescription').value = item.description
    $('breakdownCause').value = item.cause
    $('breakdownStatus').value = item.status
    $('breakdownFormTitle').textContent = 'EDIT LAPORAN KERUSAKAN'
    $('saveBreakdown').textContent = 'UPDATE LAPORAN'
    $('cancelBreakdownEdit').classList.remove('hidden')
    $('breakdownForm').scrollIntoView({ behavior: 'smooth' })
  }

  if (deleteId) {
    const item = breakdowns.find(entry => entry.id === deleteId)
    if (!item) return

    if (confirm('Hapus laporan kerusakan ini?')) {
      breakdowns = breakdowns.filter(entry => entry.id !== deleteId)
      saveBreakdowns()
    }
  }
})

renderBreakdowns()


function saveJobs() {
  localStorage.setItem('line_maintenance_jobs', JSON.stringify(jobs))
  renderJobs()
  renderDashboardStats()
}

function generateJobNumber() {
  const date = new Date()
  const day = date.getFullYear().toString() +
    String(date.getMonth() + 1).padStart(2, '0') +
    String(date.getDate()).padStart(2, '0')
  return `JO-${day}-${String(Date.now()).slice(-5)}`
}

function populateJobOptions() {
  const selectedMachine = $('jobMachine').value

  $('jobMachine').innerHTML =
    '<option value="">Pilih mesin</option>' +
    machines.map(machine =>
      `<option value="${machine.id}">${escapeHTML(machine.code)} - ${escapeHTML(machine.name)}</option>`
    ).join('')

  $('jobMachine').value = selectedMachine

  const machineId = $('jobMachine').value
  const relatedBreakdowns = breakdowns.filter(item =>
    !machineId || item.machineId === machineId
  )

  $('jobBreakdown').innerHTML =
    '<option value="">Tidak terkait breakdown</option>' +
    relatedBreakdowns.map(item => {
      const machine = machines.find(m => m.id === item.machineId)
      return `<option value="${item.id}">${escapeHTML(machine ? machine.code : '-') } - ${escapeHTML(item.description)}</option>`
    }).join('')
}

function renderJobs() {
  $('jobCount').textContent = `${jobs.length} Job Order`

  if (!jobs.length) {
    $('jobList').innerHTML =
      '<div class="empty-machine">Belum ada riwayat pekerjaan.</div>'
    return
  }

  $('jobList').innerHTML = [...jobs].reverse().map(item => {
    const machine = machines.find(m => m.id === item.machineId)
    const breakdown = breakdowns.find(b => b.id === item.breakdownId)
    const statusClass = item.status.toLowerCase().replace(' ', '-')

    let duration = '-'
    if (item.start && item.finish) {
      const minutes = (new Date(item.finish) - new Date(item.start)) / 60000
      if (minutes >= 0) {
        duration = `${Math.floor(minutes / 60)} jam ${Math.round(minutes % 60)} menit`
      }
    }

    return `
      <article class="job-card">
        <h4>${escapeHTML(item.number)}</h4>
        <p>Mesin: ${escapeHTML(machine ? machine.code + ' - ' + machine.name : 'Mesin tidak ditemukan')}</p>
        <p>Breakdown: ${escapeHTML(breakdown ? breakdown.description : 'Tidak terkait')}</p>
        <p>Teknisi: ${escapeHTML(item.technician)}</p>
        <p>Mulai: ${escapeHTML(item.start.replace('T', ' '))}</p>
        <p>Selesai: ${escapeHTML(item.finish ? item.finish.replace('T', ' ') : '-')}</p>
        <p>Durasi perbaikan: ${duration}</p>
        <p>Tindakan: ${escapeHTML(item.action)}</p>
        <p>Spare part: ${escapeHTML(item.sparepart || '-')}</p>
        <span class="job-status ${statusClass}">${escapeHTML(item.status)}</span>
        <div class="job-actions">
          <button type="button" data-job-edit="${item.id}">EDIT</button>
          <button type="button" data-job-delete="${item.id}" class="delete-btn">HAPUS</button>
        </div>
      </article>
    `
  }).join('')
}

function resetJobForm() {
  editingJobId = null
  $('jobForm').reset()
  $('jobNumber').value = generateJobNumber()
  $('jobFormTitle').textContent = 'BUAT JOB ORDER'
  $('saveJob').textContent = 'SIMPAN JOB ORDER'
  $('cancelJobEdit').classList.add('hidden')
  populateJobOptions()
}

$('openJobs').addEventListener('click', () => {
  $('dashboard').classList.add('hidden')
  $('jobsPage').classList.remove('hidden')
  resetJobForm()
  renderJobs()
})

$('backJobs').addEventListener('click', () => {
  resetJobForm()
  $('jobsPage').classList.add('hidden')
  $('dashboard').classList.remove('hidden')
})

$('jobMachine').addEventListener('change', () => {
  populateJobOptions()
})

$('jobForm').addEventListener('submit', event => {
  event.preventDefault()

  const start = $('jobStart').value
  const finish = $('jobFinish').value

  if (finish && new Date(finish) < new Date(start)) {
    alert('Waktu selesai tidak boleh lebih awal dari waktu mulai.')
    return
  }

  if ($('jobStatus').value === 'Closed' && !finish) {
    alert('Isi waktu selesai sebelum menutup Job Order.')
    return
  }

  const item = {
    id: editingJobId || Date.now().toString(),
    number: $('jobNumber').value,
    machineId: $('jobMachine').value,
    breakdownId: $('jobBreakdown').value,
    technician: $('jobTechnician').value.trim(),
    start,
    finish,
    action: $('jobAction').value.trim(),
    sparepart: $('jobSparepart').value.trim(),
    status: $('jobStatus').value
  }

  if (editingJobId) {
    jobs = jobs.map(old => old.id === editingJobId ? item : old)
  } else {
    jobs.push(item)
  }

  saveJobs()
  resetJobForm()
  alert('Job Order berhasil disimpan.')
})

$('cancelJobEdit').addEventListener('click', resetJobForm)

$('jobList').addEventListener('click', event => {
  const editId = event.target.dataset.jobEdit
  const deleteId = event.target.dataset.jobDelete

  if (editId) {
    const item = jobs.find(entry => entry.id === editId)
    if (!item) return

    editingJobId = item.id
    $('jobNumber').value = item.number
    $('jobMachine').value = item.machineId
    populateJobOptions()
    $('jobBreakdown').value = item.breakdownId || ''
    $('jobTechnician').value = item.technician
    $('jobStart').value = item.start
    $('jobFinish').value = item.finish
    $('jobAction').value = item.action
    $('jobSparepart').value = item.sparepart
    $('jobStatus').value = item.status
    $('jobFormTitle').textContent = 'EDIT JOB ORDER'
    $('saveJob').textContent = 'UPDATE JOB ORDER'
    $('cancelJobEdit').classList.remove('hidden')
    $('jobForm').scrollIntoView({ behavior: 'smooth' })
  }

  if (deleteId) {
    const item = jobs.find(entry => entry.id === deleteId)
    if (!item) return

    if (confirm(`Hapus Job Order ${item.number}?`)) {
      jobs = jobs.filter(entry => entry.id !== deleteId)
      saveJobs()
    }
  }
})

renderJobs()

renderMachines()

// PREVENTIVE MAINTENANCE
const savedPM = localStorage.getItem('line_maintenance_pm')
let preventive = savedPM ? JSON.parse(savedPM) : []
let editingPMId = null

function renderDashboardStats() {
  $('totalMachines').textContent = machines.length
  $('totalBreakdowns').textContent = breakdowns.filter(item => item.status === 'Open' || item.status === 'In Progress').length
  $('totalJobs').textContent = jobs.filter(item => item.status === 'Open' || item.status === 'In Progress').length
  $('totalPM').textContent = preventive.length
}

function savePMData() {
  localStorage.setItem('line_maintenance_pm', JSON.stringify(preventive))
  renderPM()
  renderDashboardStats()
}

function populatePMMachines() {
  $('pmMachine').innerHTML = '<option value="">Pilih mesin</option>' +
    machines.map(m => `<option value="${m.id}">${escapeHTML(m.code)} - ${escapeHTML(m.name)}</option>`).join('')
}

function renderPM() {
  const today = new Date().toISOString().slice(0, 10)
  $('pmCount').textContent = `${preventive.length} PM`
  const overdue = preventive.filter(p => p.status !== 'Completed' && p.date < today).length
  if (!preventive.length) {
    $('pmList').innerHTML = '<div class="empty-machine">Belum ada jadwal PM.</div>'
    return
  }
  $('pmList').innerHTML = preventive.map(p => {
    const machine = machines.find(m => String(m.id) === String(p.machineId))
    return `<article class="job-card">
      <div class="job-card-top">
        <div><strong>${escapeHTML(p.type)}</strong><small>${escapeHTML(machine ? machine.code + ' - ' + machine.name : 'Mesin tidak ditemukan')}</small></div>
        <span class="job-status">${escapeHTML(p.status)}${p.status !== 'Completed' && p.date < today ? ' · TERLAMBAT' : ''}</span>
      </div>
      <p>📅 Jadwal: ${escapeHTML(p.date)}</p>
      <p>👷 Teknisi: ${escapeHTML(p.technician)}</p>
      <p>☑️ Checklist: ${escapeHTML(p.checklist)}</p>
      <p>📝 Catatan: ${escapeHTML(p.notes || '-')}</p>
      <div class="job-actions">
        <button type="button" data-pm-edit="${p.id}">EDIT</button>
        <button type="button" class="delete-btn" data-pm-delete="${p.id}">HAPUS</button>
      </div>
    </article>`
  }).join('')
}

function resetPMForm() {
  editingPMId = null
  $('pmForm').reset()
  $('pmFormTitle').textContent = 'JADWAL PREVENTIVE MAINTENANCE'
  $('savePM').textContent = 'SIMPAN PM'
  $('cancelPMEdit').classList.add('hidden')
  populatePMMachines()
}

$('openPM').addEventListener('click', () => {
  $('dashboard').classList.add('hidden')
  $('pmPage').classList.remove('hidden')
  resetPMForm()
  renderPM()
})

$('backPM').addEventListener('click', () => {
  $('pmPage').classList.add('hidden')
  $('dashboard').classList.remove('hidden')
})

$('pmForm').addEventListener('submit', event => {
  event.preventDefault()
  const data = {
    id: editingPMId || Date.now(),
    machineId: $('pmMachine').value,
    type: $('pmType').value.trim(),
    date: $('pmDate').value,
    technician: $('pmTechnician').value.trim(),
    checklist: $('pmChecklist').value.trim(),
    notes: $('pmNotes').value.trim(),
    status: $('pmStatus').value
  }
  if (editingPMId) {
    preventive = preventive.map(p => p.id === editingPMId ? data : p)
  } else {
    preventive.push(data)
  }
  savePMData()
  resetPMForm()
})

$('cancelPMEdit').addEventListener('click', resetPMForm)

$('pmList').addEventListener('click', event => {
  const edit = event.target.closest('[data-pm-edit]')
  const del = event.target.closest('[data-pm-delete]')
  if (edit) {
    const p = preventive.find(item => String(item.id) === edit.dataset.pmEdit)
    if (!p) return
    editingPMId = p.id
    populatePMMachines()
    $('pmMachine').value = p.machineId
    $('pmType').value = p.type
    $('pmDate').value = p.date
    $('pmTechnician').value = p.technician
    $('pmChecklist').value = p.checklist
    $('pmNotes').value = p.notes || ''
    $('pmStatus').value = p.status
    $('pmFormTitle').textContent = 'EDIT PREVENTIVE MAINTENANCE'
    $('savePM').textContent = 'UPDATE PM'
    $('cancelPMEdit').classList.remove('hidden')
    $('pmForm').scrollIntoView({ behavior: 'smooth' })
  }
  if (del && confirm('Hapus data PM ini?')) {
    preventive = preventive.filter(p => String(p.id) !== del.dataset.pmDelete)
    savePMData()
  }
})

populatePMMachines()
renderPM()
renderDashboardStats()

// ================= SPARE PART MANAGEMENT =================

let spareItems = JSON.parse(localStorage.getItem('line_maintenance_spare') || '[]');
let spareMovements = JSON.parse(localStorage.getItem('line_maintenance_spare_history') || '[]');

function saveSpareData() {
  localStorage.setItem('line_maintenance_spare', JSON.stringify(spareItems));
  localStorage.setItem('line_maintenance_spare_history', JSON.stringify(spareMovements));
  renderSpare();
}

function spareSafe(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;',
    '"': '&quot;', "'": '&#39;'
  })[char]);
}

function populateSpareOptions() {
  $('movementPart').innerHTML = spareItems.length
    ? spareItems.map(item =>
        `<option value="${item.id}">${spareSafe(item.code)} - ${spareSafe(item.name)} (Stok: ${item.stock})</option>`
      ).join('')
    : '<option value="">Belum ada spare part</option>';
}

function renderSpare() {
  $('spareCount').textContent = `${spareItems.length} Item`;
  $('movementCount').textContent = `${spareMovements.length} Transaksi`;

  $('spareList').innerHTML = spareItems.length
    ? spareItems.map(item => `
      <article class="job-card">
        <div>
          <h3>${spareSafe(item.name)}</h3>
          <p>Kode: ${spareSafe(item.code)}</p>
          <p>Lokasi: ${spareSafe(item.location || '-')}</p>
          <p>Stok tersedia: <strong>${item.stock}</strong></p>
          <p>Minimum stok: ${item.minimum}</p>
          <p><strong>${item.stock <= item.minimum ? '⚠️ STOK MENIPIS' : '✅ STOK AMAN'}</strong></p>
        </div>
        <div class="job-actions">
          <button type="button" class="delete-btn" data-spare-delete="${item.id}">HAPUS</button>
        </div>
      </article>
    `).join('')
    : '<p>Belum ada data spare part.</p>';

  $('spareHistory').innerHTML = spareMovements.length
    ? [...spareMovements].reverse().map(move => `
      <article class="job-card">
        <div>
          <h3>${spareSafe(move.name)}</h3>
          <p>${move.type === 'in' ? '📥 STOK MASUK' : '📤 STOK KELUAR'}: ${move.qty}</p>
          <p>Keterangan: ${spareSafe(move.note || '-')}</p>
          <p>Tanggal: ${spareSafe(move.date)}</p>
        </div>
      </article>
    `).join('')
    : '<p>Belum ada riwayat transaksi.</p>';

  populateSpareOptions();
}

$('openSpare').addEventListener('click', () => {
  $('dashboard').classList.add('hidden');
  $('sparePage').classList.remove('hidden');
  renderSpare();
});

$('backSpare').addEventListener('click', () => {
  $('sparePage').classList.add('hidden');
  $('dashboard').classList.remove('hidden');
});

$('spareForm').addEventListener('submit', event => {
  event.preventDefault();

  const code = $('spareCode').value.trim();
  const name = $('spareName').value.trim();
  const initial = Number($('spareInitial').value);
  const minimum = Number($('spareMinimum').value);

  if (spareItems.some(item => item.code.toLowerCase() === code.toLowerCase())) {
    alert('Kode spare part sudah digunakan.');
    return;
  }

  const item = {
    id: Date.now(),
    code,
    name,
    location: $('spareLocation').value.trim(),
    stock: initial,
    minimum
  };

  spareItems.push(item);

  if (initial > 0) {
    spareMovements.push({
      id: Date.now() + 1,
      itemId: item.id,
      name,
      type: 'in',
      qty: initial,
      note: 'Stok awal',
      date: new Date().toLocaleString('id-ID')
    });
  }

  $('spareForm').reset();
  $('spareInitial').value = 0;
  $('spareMinimum').value = 1;
  saveSpareData();
  alert('Spare part berhasil ditambahkan.');
});

$('spareMovementForm').addEventListener('submit', event => {
  event.preventDefault();

  const item = spareItems.find(
    part => String(part.id) === $('movementPart').value
  );

  const type = $('movementType').value;
  const qty = Number($('movementQty').value);

  if (!item || !Number.isInteger(qty) || qty < 1) {
    alert('Pilih spare part dan masukkan jumlah yang valid.');
    return;
  }

  if (type === 'out' && qty > item.stock) {
    alert(`Stok tidak cukup. Stok tersedia: ${item.stock}`);
    return;
  }

  item.stock += type === 'in' ? qty : -qty;

  spareMovements.push({
    id: Date.now(),
    itemId: item.id,
    name: item.name,
    type,
    qty,
    note: $('movementNote').value.trim(),
    date: new Date().toLocaleString('id-ID')
  });

  $('spareMovementForm').reset();
  saveSpareData();
  alert('Transaksi stok berhasil disimpan.');
});

$('spareList').addEventListener('click', event => {
  const del = event.target.closest('[data-spare-delete]');
  if (!del) return;

  const item = spareItems.find(
    part => String(part.id) === del.dataset.spareDelete
  );
  if (!item) return;

  const hasHistory = spareMovements.some(
    move => String(move.itemId) === String(item.id)
  );

  if (hasHistory) {
    alert('Spare part memiliki riwayat transaksi dan tidak bisa dihapus.');
    return;
  }

  if (confirm(`Hapus spare part ${item.name}?`)) {
    spareItems = spareItems.filter(
      part => String(part.id) !== String(item.id)
    );
    saveSpareData();
  }
});

renderSpare();

// ===============================
// LAPORAN MTTR & MTBF
// ===============================

function formatDuration(hours) {
  if (!Number.isFinite(hours) || hours < 0) return '-'
  const totalMinutes = Math.round(hours * 60)
  const days = Math.floor(totalMinutes / 1440)
  const remainingHours = Math.floor((totalMinutes % 1440) / 60)
  const minutes = totalMinutes % 60

  if (days > 0) return `${days} hari ${remainingHours} jam`
  if (remainingHours > 0) return `${remainingHours} jam ${minutes} menit`
  return `${minutes} menit`
}

function calculateMachineReport(machine) {
  const machineBreakdowns = breakdowns
    .filter(item => item.machineId === machine.id)
    .map(item => ({
      ...item,
      timestamp: new Date(item.date).getTime()
    }))
    .filter(item => Number.isFinite(item.timestamp))
    .sort((a, b) => a.timestamp - b.timestamp)

  const machineJobs = jobs.filter(item =>
    item.machineId === machine.id &&
    item.status === 'Closed' &&
    item.start &&
    item.finish
  )

  const validJobs = machineJobs.map(item => ({
    ...item,
    duration: new Date(item.finish).getTime() -
      new Date(item.start).getTime()
  })).filter(item =>
    Number.isFinite(item.duration) && item.duration >= 0
  )

  const totalRepairMs = validJobs.reduce(
    (total, item) => total + item.duration, 0
  )

  const mttrHours = validJobs.length
    ? totalRepairMs / validJobs.length / 3600000
    : null

  let mtbfHours = null
  if (machineBreakdowns.length >= 2) {
    const first = machineBreakdowns[0].timestamp
    const last = machineBreakdowns[machineBreakdowns.length - 1].timestamp
    mtbfHours = (last - first) /
      (machineBreakdowns.length - 1) / 3600000
  }

  return {
    breakdownCount: machineBreakdowns.length,
    closedJobs: validJobs.length,
    mttrHours,
    mtbfHours
  }
}

function renderReports() {
  const closedJobs = jobs.filter(item =>
    item.status === 'Closed' &&
    item.start &&
    item.finish &&
    Number.isFinite(new Date(item.start).getTime()) &&
    Number.isFinite(new Date(item.finish).getTime()) &&
    new Date(item.finish) >= new Date(item.start)
  )

  const totalRepairMs = closedJobs.reduce((total, item) =>
    total + (new Date(item.finish) - new Date(item.start)), 0
  )

  const mttrHours = closedJobs.length
    ? totalRepairMs / closedJobs.length / 3600000
    : null

  const validBreakdowns = breakdowns
    .map(item => new Date(item.date).getTime())
    .filter(Number.isFinite)
    .sort((a, b) => a - b)

  let mtbfHours = null
  if (validBreakdowns.length >= 2) {
    mtbfHours = (validBreakdowns[validBreakdowns.length - 1] -
      validBreakdowns[0]) / (validBreakdowns.length - 1) / 3600000
  }

  $('reportBreakdowns').textContent = breakdowns.length
  $('reportClosedJobs').textContent = closedJobs.length
  $('reportMTTR').textContent = mttrHours === null
    ? 'Belum ada data'
    : formatDuration(mttrHours)
  $('reportMTBF').textContent = mtbfHours === null
    ? 'Belum cukup data'
    : formatDuration(mtbfHours)

  if (!machines.length) {
    $('reportMachineList').innerHTML =
      '<div class="empty-machine">Belum ada data mesin.</div>'
    return
  }

  $('reportMachineList').innerHTML = machines.map(machine => {
    const report = calculateMachineReport(machine)

    return `
      <article class="machine-card">
        <h4>${escapeHTML(machine.code)} - ${escapeHTML(machine.name)}</h4>
        <p>Total Breakdown: ${report.breakdownCount}</p>
        <p>Job Order Closed: ${report.closedJobs}</p>
        <p>MTTR: ${report.mttrHours === null
          ? 'Belum ada data'
          : formatDuration(report.mttrHours)}</p>
        <p>MTBF Estimasi: ${report.mtbfHours === null
          ? 'Belum cukup data'
          : formatDuration(report.mtbfHours)}</p>
      </article>
    `
  }).join('')
}

$('openReports').addEventListener('click', () => {
  $('dashboard').classList.add('hidden')
  $('reportsPage').classList.remove('hidden')
  renderReports()
})

$('backReports').addEventListener('click', () => {
  $('reportsPage').classList.add('hidden')
  $('dashboard').classList.remove('hidden')
})
