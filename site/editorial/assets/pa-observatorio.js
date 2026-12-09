/* TRAMA | Puente Alto: monthly series transcribed from Cuenta Pública 2024, tables 25,27–29.
   This visualization uses administrative descriptive values, not TRAMA fieldwork. */
(() => {
 const data={"months":["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"],"disposed":[21617.85,19348.5,20718.02,20303.18,18593.47,17251.73,19618.08,19230.55,17938.22,20456.76,19931.93,21705.45],"invoiced":[1412592454,1358933642,1427404187,1412703044,1371762455,1363243354,1400785885,1392566220,1132194322,1105137135,1091591319,1137365711],"rsd":[19116.73,16466.85,17847.15,17043.46,15958.57,14447.58,16305.24,16181.95,16624.97,18417.84,18282.57,20012.73],"bulky":[1441.31,1267.95,1269.45,1465.04,1408.6,1463.94,2094.16,1918.06,1618.46,1684.12,2013.06,1889.74],"fairs":[1061.74,1627.65,1550.4,1669.84,1433.83,1581.9,1700.87,1341.64,538.83,946.72,820.6,975.54]};
 const configuration={
  disposed:{name:'Disposición general, toneladas',source:'TABLA 25 · CUENTA PÚBLICA 2024',unit:'t',annual:'236.713,74 t',note:'La variación mensual dentro de un solo año no demuestra por sí misma una estacionalidad estable.'},
  rsd:{name:'Recolección RSD, toneladas',source:'TABLA 27 · SERVICIO ESPECÍFICO',unit:'t',annual:'206.705,64 t',note:'Corresponde al servicio específico de recolección: su cobertura difiere del registro general de disposición.'},
  bulky:{name:'Residuos voluminosos, toneladas',source:'TABLA 28 · RETIRO DE VOLUMINOSOS',unit:'t',annual:'19.533,89 t',note:'Esta categoría de servicio puede tener relación con otros registros; no asumir que es un subconjunto disjunto.'},
  fairs:{name:'Residuos de ferias, toneladas',source:'TABLA 29 · FERIAS LIBRES Y PERSAS',unit:'t',annual:'15.249,56 t',note:'La serie refleja un servicio específico. La suma con otras modalidades requiere auditoría de cobertura.'},
  invoiced:{name:'Facturación vinculada a disposición, millones CLP',source:'TABLA 25 · FACTURACIÓN MUNICIPAL',unit:'MM CLP',annual:'$15.606,28 millones',note:'Los montos facturados no representan un precio marginal por tonelada ni un ahorro ambiental.'}
 };
 const chart=document.getElementById('pa-monthly-chart');if(!chart)return;
 const short=['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'];
 const money=new Intl.NumberFormat('es-CL',{minimumFractionDigits:2,maximumFractionDigits:2});
 const tons=new Intl.NumberFormat('es-CL',{minimumFractionDigits:2,maximumFractionDigits:2});
 const compact=new Intl.NumberFormat('es-CL',{maximumFractionDigits:1});
 const escapeText=t=>String(t);
 function render(metric) {
  const values=data[metric],cfg=configuration[metric],max=Math.max(...values),min=Math.min(...values);
  const ceiling=max*1.1;
  chart.replaceChildren();
  const axisTitle=metric==='invoiced'?'millones de pesos chilenos':'toneladas';
  chart.setAttribute('aria-label',cfg.name+': '+data.months.map((m,i)=>m+' '+(metric==='invoiced'?money.format(values[i]/1e6):tons.format(values[i]))).join('; ')+'.');
  values.forEach((v,i)=>{
   const col=document.createElement('div');col.className='pa-month'+(v===max?' bar-high':'');
   const label=document.createElement('span');label.className='pa-month-value';label.textContent=metric==='invoiced'?compact.format(v/1e6):compact.format(v/1000)+'k';
   const track=document.createElement('div');track.className='pa-month-track';const bar=document.createElement('span');bar.className='pa-month-bar';bar.style.height=(100*v/ceiling).toFixed(1)+'%';
   bar.title=data.months[i]+': '+(metric==='invoiced'?money.format(v/1e6)+' millones CLP':tons.format(v)+' toneladas');
   track.appendChild(bar);
   const name=document.createElement('span');name.className='pa-month-label';name.textContent=short[i];
   col.append(label,track,name);chart.appendChild(col);
  });
  const hi=values.indexOf(max),lo=values.indexOf(min);
  const formatVal=n=>metric==='invoiced'?money.format(n/1e6)+' MM CLP':tons.format(n)+' t';
  document.getElementById('pa-metric-heading').textContent=cfg.name;
  document.getElementById('pa-metric-source').textContent=cfg.source;
  document.getElementById('pa-metric-total').textContent=cfg.annual;
  document.getElementById('pa-metric-high').textContent=data.months[hi]+' · '+formatVal(max);
  document.getElementById('pa-metric-low').textContent=data.months[lo]+' · '+formatVal(min);
  document.getElementById('pa-metric-note').textContent=cfg.note;
  document.querySelectorAll('[data-pa-metric]').forEach(btn=>{
   const active=btn.dataset.paMetric===metric;btn.classList.toggle('selected',active);btn.setAttribute('aria-pressed',String(active));
  });
 }
 document.querySelectorAll('[data-pa-metric]').forEach(btn=>btn.addEventListener('click',()=>render(btn.dataset.paMetric)));
 render('disposed');
})();