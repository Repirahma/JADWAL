let tasks = [];

let calendar;
let chart;

/* OFFLINE */
window.addEventListener(
  "offline",
  function(){

    document.getElementById(
      "offline-banner"
    ).style.display = "block";

  }
);

/* ONLINE */
window.addEventListener(
  "online",
  function(){

    document.getElementById(
      "offline-banner"
    ).style.display = "none";

  }
);

/* TAMBAH */
function tambahTugas(){

  const nama =
  document.getElementById(
    "namaTugas"
  ).value;

  const tanggal =
  document.getElementById(
    "tanggalTugas"
  ).value;

  const status =
  document.getElementById(
    "statusTugas"
  ).value;

  /* VALIDASI */
  if(
    nama.trim() === ""
    ||
    tanggal === ""
  ){

    alert("Isi semua data!");
    return;

  }

  /* PUSH */
  tasks.push({

    nama:nama,
    tanggal:tanggal,
    status:status

  });

  render();

  updateCalendar();

  updateChart();

  /* RESET */
  document.getElementById(
    "namaTugas"
  ).value = "";

  document.getElementById(
    "tanggalTugas"
  ).value = "";

  document.getElementById(
    "statusTugas"
  ).value = "Belum";

}

/* EDIT */
function editTugas(i){

  let t = tasks[i];

  /* NAMA */
  let nama =
  prompt(
    "Edit Nama",
    t.nama
  );

  /* BATAL */
  if(nama === null){

    render();
    return;

  }

  /* TANGGAL */
  let tanggal =
  prompt(
    "Edit Tanggal",
    t.tanggal
  );

  /* BATAL */
  if(tanggal === null){

    render();
    return;

  }

  /* STATUS */
  let pilih =
  confirm(
    "OK = Selesai\nCancel = Belum"
  );

  let status =
  pilih
  ? "Selesai"
  : "Belum";

  /* KOSONG */
  if(nama.trim() === ""){
    nama = t.nama;
  }

  if(tanggal.trim() === ""){
    tanggal = t.tanggal;
  }

  /* UPDATE */
  tasks[i] = {

    nama:nama,
    tanggal:tanggal,
    status:status

  };

  render();

  updateCalendar();

  updateChart();

}

/* HAPUS */
function hapusTugas(i){

  tasks.splice(i,1);

  render();

  updateCalendar();

  updateChart();

}

/* RENDER */
function render(){

  const list =
  document.getElementById(
    "listTugas"
  );

  list.innerHTML = "";

  /* KOSONG */
  if(tasks.length === 0){

    list.innerHTML = `
      <li>
        Belum ada tugas
      </li>
    `;

    return;

  }

  tasks.forEach((t,i)=>{

    list.innerHTML += `

      <li>

        <b>${t.nama}</b><br>

        📅 ${t.tanggal}<br>

        <span class="${
          t.status === "Selesai"
          ? "selesai"
          : "belum"
        }">

          ${t.status}

        </span>

        <div class="aksi">

          <button
            onclick="editTugas(${i})">

            Edit

          </button>

          <button
            class="btn-hapus"
            onclick="hapusTugas(${i})">

            Hapus

          </button>

        </div>

      </li>

    `;

  });

}

/* UPDATE KALENDER */
function updateCalendar(){

  calendar.removeAllEvents();

  /* KOSONG */
  if(tasks.length === 0){
    return;
  }

  let events =
  tasks.map(t => ({

    title:t.nama,

    start:t.tanggal,

    color:
    t.status === "Selesai"
    ? "#3b82f6"
    : "#ef4444"

  }));

  calendar.addEventSource(events);

}

/* UPDATE GRAFIK */
function updateChart(){

  /* RESET */
  let selesai =
  [0,0,0,0,0];

  let belum =
  [0,0,0,0,0];

  tasks.forEach(t=>{

    let tanggal =
    new Date(t.tanggal);

    let hari =
    tanggal.getDate();

    let minggu = 0;

    /*
      SESUAI KALENDER

      1-2   = M1
      3-9   = M2
      10-16 = M3
      17-23 = M4
      24-31 = M5
    */

    if(hari >= 1 && hari <= 2){

      minggu = 0;

    }else if(hari >= 3 && hari <= 9){

      minggu = 1;

    }else if(hari >= 10 && hari <= 16){

      minggu = 2;

    }else if(hari >= 17 && hari <= 23){

      minggu = 3;

    }else{

      minggu = 4;

    }

    /* STATUS */
    if(
      t.status.toLowerCase()
      ===
      "selesai"
    ){

      selesai[minggu]++;

    }else{

      belum[minggu]++;

    }

  });

  /* UPDATE DATA */
  chart.data.datasets[0].data =
  selesai;

  chart.data.datasets[1].data =
  belum;

  chart.update();

}

/* INIT */
window.onload = function(){

  /* BUTTON */
  document.getElementById(
    "btnTambah"
  ).onclick =
  tambahTugas;

  /* CALENDAR */
  calendar =
  new FullCalendar.Calendar(

    document.getElementById(
      "calendar"
    ),

    {
      initialView:"dayGridMonth"
    }

  );

  calendar.render();

  /* CHART */
  chart =
  new Chart(

    document.getElementById(
      "grafik"
    ),

    {

      type:"bar",

      data:{

        labels:[
          "M1",
          "M2",
          "M3",
          "M4",
          "M5"
        ],

        datasets:[

          {
            label:"Selesai",
            backgroundColor:"#3b82f6",
            data:[0,0,0,0,0]
          },

          {
            label:"Belum",
            backgroundColor:"#ef4444",
            data:[0,0,0,0,0]
          }

        ]

      },

      options:{

        responsive:true,

        scales:{

          y:{

            min:0,

            max:10,

            ticks:{
              stepSize:1
            }

          }

        }

      }

    }

  );

};