const medical=true, headers='id,day,department,shift,no_show,wait_min'
const $=id=>document.getElementById(id)
const labels=medical?['Bookings','Missed visits','Missed rate','Avg wait']:['Orders','Net sales','Gross profit','Return rate','Gross margin']
const months=['Jan','Feb','Mar','Apr','May','Jun']
const number=n=>n.toLocaleString('en-IN')
const sum=(rows,fn)=>rows.reduce((s,r)=>s+fn(r),0)
function measure(rows){
 const n=rows.length
 if(medical){
  const missed=sum(rows,r=>r[4])
  return [n,missed,100*missed/n,sum(rows,r=>r[5]??0)/(n-missed)]
 }
 const sales=sum(rows,r=>r[4]*(1-r[6]))
 const profit=sum(rows,r=>(r[4]-r[5])*(1-r[6]))
 return [n,sales,profit,100*sum(rows,r=>r[6])/n,100*profit/sales]
}
function fmt(x,k){
 if(!Number.isFinite(x))return '—'
 if(k===0||medical&&k===1)return number(x)
 if(!medical&&k<3)return '₹'+number(x)
 return x.toFixed(1)+(medical&&k===3?' min':'%')
}
const options=(id,list)=>list.forEach((v,i)=>$(id).add(new Option(v,id==='metric'?i:v)))
options('segment',[...new Set(records.map(r=>r[3]))].sort())
options('metric',labels)
$('metric').value=medical?3:2
function render(){
 const base=records.filter(r=>!$('segment').value||r[3]===$('segment').value)
 const month=r=>Number(r[1].slice(5,7))
 const rows=base.filter(r=>!+$('period').value||Math.ceil(month(r)/3)===+$('period').value)
 const k=+$('metric').value
 const groups=[...new Set(rows.map(r=>r[2]))].map(name=>[name,measure(rows.filter(r=>r[2]===name))]).sort((a,b)=>b[1][k]-a[1][k])
 const trend=months.map((m,i)=>[m,rows.filter(r=>month(r)===i+1)]).filter(g=>g[1].length).map(([m,r])=>[m,measure(r)[k]])
 $('cards').innerHTML=measure(rows).map((x,i)=>'<button aria-pressed="'+(i===k)+'" data-key="'+i+'">'+labels[i]+'<strong>'+fmt(x,i)+'</strong></button>').join('')
 const top=groups[0],low=groups.at(-1)
 $('headline').textContent=labels[k]+' by '+(medical?'department':'category')
 $('rank').innerHTML=groups.map(([name,a])=>'<div class="row">'+name+'<b>'+fmt(a[k],k)+'</b></div><i style="width:'+100*a[k]/top[1][k]+'%"></i>').join('')
 $('trend').innerHTML=trend.map(([m,x])=>'<div><b>'+fmt(x,k)+'</b><i style="height:'+145*x/Math.max(...trend.map(a=>a[1]))+'px"></i>'+m+'</div>').join('')
 $('insight').textContent=top[0]+' has the highest '+labels[k].toLowerCase()+' ('+fmt(top[1][k],k)+'), compared with '+fmt(low[1][k],k)+' for '+low[0]+'. '+(medical?['Check the staffing schedule against booking volume.','Compare missed rates before prioritising reminders.','Test reminders in a small trial and track attendance.','Check arrival patterns before changing staffing.']:['Compare order volume with gross profit.','Compare margins before adding inventory.','Check whether profit comes from volume or margin.','Investigate return reasons before changing the product range.','Compare total profit before shifting stock.'])[k]
 $('table').innerHTML='<tr><th>'+(medical?'Department':'Category')+'</th>'+labels.map(l=>'<th>'+l+'</th>').join('')+'</tr>'+groups.map(([n,a])=>'<tr><td>'+n+'</td>'+a.map((x,i)=>'<td>'+fmt(x,i)+'</td>').join('')+'</tr>').join('')
 $('export').onclick=()=>{
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([[headers,...rows.map(r=>r.join(','))].join('\r\n')],{type:'text/csv'}))
 a.download=document.title.split(' ')[0]+'-filtered.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500)
 }
}
$('cards').onclick=e=>{const b=e.target.closest('button');if(b){$('metric').value=b.dataset.key;render()}}
document.querySelectorAll('select').forEach(el=>el.onchange=render)
render()
