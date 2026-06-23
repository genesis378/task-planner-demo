
setTimeout(()=>{splash.style.display='none';app.classList.remove('hidden')},1500);
let tasks=JSON.parse(localStorage.getItem('tasksv2')||'[]');
function save(){localStorage.setItem('tasksv2',JSON.stringify(tasks));render();}
function addTask(){tasks.push({title:title.value,desc:desc.value,status:'К выполнению'});save();show('tasksPage');}
function changeStatus(i,s){tasks[i].status=s;save();}
function render(){
let q=(search?.value||'').toLowerCase();
let f=tasks.filter(x=>x.title.toLowerCase().includes(q));
taskList.innerHTML=f.map((t,i)=>`<div class='card'><h3>${t.title}</h3><p>${t.desc}</p>
<select onchange="changeStatus(${i},this.value)">
<option ${t.status=='К выполнению'?'selected':''}>К выполнению</option>
<option ${t.status=='В работе'?'selected':''}>В работе</option>
<option ${t.status=='Завершено'?'selected':''}>Завершено</option>
</select></div>`).join('');
let todo=tasks.filter(x=>x.status=='К выполнению').length;
let work=tasks.filter(x=>x.status=='В работе').length;
let done=tasks.filter(x=>x.status=='Завершено').length;
stats.innerHTML=`К выполнению: ${todo} | В работе: ${work} | Завершено: ${done}`;
let p=tasks.length?Math.round(done/tasks.length*100):0;
bar.style.width=p+'%';
}
function show(id){document.querySelectorAll('.page').forEach(x=>x.classList.add('hidden'));document.getElementById(id).classList.remove('hidden');}
render();
