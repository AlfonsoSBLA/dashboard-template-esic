// dashboard-template · MUDM0024 ESIC
// Edita data.json con tus datos. Esto pinta los 4 KPIs + 2 gráficas + filtro.

const $ = sel => document.querySelector(sel);

async function loadData(){
  try{
    const r = await fetch('data.json');
    return await r.json();
  }catch(e){
    console.error('No se pudo cargar data.json', e);
    return null;
  }
}

function fillKPIs(data){
  if(data.titulo) $('#titulo').textContent = data.titulo;
  if(data.subtitulo) $('#subtitulo').textContent = data.subtitulo;
  data.kpis.forEach((k,i) => {
    const el = $('#kpi-'+(i+1));
    if(!el) return;
    el.querySelector('.value').textContent = k.value;
    el.querySelector('.label').textContent = k.label;
  });
}

function paintTimeseries(data){
  const ctx = $('#chart-timeseries').getContext('2d');
  new Chart(ctx, {
    type:'line',
    data:{
      labels: data.timeseries.labels,
      datasets:[{
        label: data.timeseries.label,
        data: data.timeseries.values,
        borderColor:'#1A4ECA',
        backgroundColor:'rgba(26,78,202,.08)',
        tension:.3,
        fill:true,
        borderWidth:3,
        pointRadius:5,
        pointBackgroundColor:'#FF6B00',
      }]
    },
    options:{
      responsive:true,
      maintainAspectRatio:false,
      plugins:{legend:{display:false}},
      scales:{
        x:{grid:{display:false}},
        y:{beginAtZero:true,grid:{color:'rgba(10,46,128,.08)'}}
      }
    }
  });
}

function paintChannels(data){
  const ctx = $('#chart-channels').getContext('2d');
  new Chart(ctx, {
    type:'bar',
    data:{
      labels: data.channels.labels,
      datasets:[{
        label: data.channels.label,
        data: data.channels.values,
        backgroundColor:'#FF6B00',
        borderRadius:8,
      }]
    },
    options:{
      responsive:true,
      maintainAspectRatio:false,
      indexAxis:'y',
      plugins:{legend:{display:false}},
      scales:{
        x:{grid:{color:'rgba(10,46,128,.08)'},beginAtZero:true},
        y:{grid:{display:false}}
      }
    }
  });
}

function fillFilter(data){
  const sel = $('#filter-fecha');
  data.timeseries.labels.forEach(l => {
    const opt = document.createElement('option');
    opt.value = l; opt.textContent = l;
    sel.appendChild(opt);
  });
  // TODO grupo: implementar filtrado real cuando cambien el select
}

(async function init(){
  const data = await loadData();
  if(!data){
    document.querySelector('main').innerHTML = '<p style="padding:48px;color:#FF6B00;font-weight:700">Error cargando data.json. Verifica que exista y sea JSON válido.</p>';
    return;
  }
  fillKPIs(data);
  paintTimeseries(data);
  paintChannels(data);
  fillFilter(data);
})();
