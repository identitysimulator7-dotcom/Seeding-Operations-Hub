const projects=[
  {name:'示例项目 A',client:'示例品牌 A',stage:'达人确认与下单',progress:62,due:'12月18日',risk:'利润预警',tone:'red'},
  {name:'示例项目 B',client:'示例品牌 B',stage:'内容执行与投流',progress:74,due:'12月25日',risk:'投流预警',tone:'amber'},
  {name:'示例项目 C',client:'示例品牌 C',stage:'达人筛选',progress:38,due:'01月12日',risk:'正常',tone:'blue'},
  {name:'示例项目 D',client:'示例品牌 D',stage:'Brief 准备',progress:18,due:'01月25日',risk:'正常',tone:'blue'},
  {name:'示例项目 E',client:'示例品牌 E',stage:'项目初始化',progress:8,due:'02月06日',risk:'待开始',tone:'amber'},
  {name:'示例项目 F',client:'示例品牌 F',stage:'Report 整理',progress:93,due:'12月06日',risk:'正常',tone:'blue'}
];
const kols=[
 {type:'示例类型',name:'示例达人 01',fans:'—',likes:'—',price:0,rebate:0,cpm:'—',cpe:'—',cpc:'—',organic:'—',commercial:'—',color:'#a26d4e'},
 {type:'示例类型',name:'示例达人 02',fans:'—',likes:'—',price:0,rebate:0,cpm:'—',cpe:'—',cpc:'—',organic:'—',commercial:'—',color:'#596fb3'},
 {type:'示例类型',name:'示例达人 03',fans:'—',likes:'—',price:0,rebate:0,cpm:'—',cpe:'—',cpc:'—',organic:'—',commercial:'—',color:'#c66a79'},
 {type:'示例类型',name:'示例达人 04',fans:'—',likes:'—',price:0,rebate:0,cpm:'—',cpe:'—',cpc:'—',organic:'—',commercial:'—',color:'#3d8376'}
];

const titles={dashboard:['工作台 / Dashboard','执行总览'],projects:['工作台 / Projects','项目中心'],library:['执行 / KOL Library','公共达人库'],'kol-sheet':['执行 / KOL 表','示例项目 A'],traffic:['数据 / 投流与 KPI','投流监测'],reports:['知识 / Reports','报告中心']};
document.querySelectorAll('[data-view]').forEach(btn=>btn.addEventListener('click',()=>showView(btn.dataset.view)));
document.querySelectorAll('[data-nav]').forEach(btn=>btn.addEventListener('click',()=>showView(btn.dataset.nav)));
function showView(id){document.querySelectorAll('.view').forEach(v=>v.classList.toggle('active',v.id===id));document.querySelectorAll('.nav-item').forEach(n=>n.classList.toggle('active',n.dataset.view===id));document.querySelector('#breadcrumb').textContent=titles[id][0];document.querySelector('#page-title').textContent=titles[id][1];window.scrollTo({top:0,behavior:'smooth'});}

document.querySelector('#project-list').innerHTML=projects.slice(0,4).map(p=>`<div class="project-row"><div><strong>${p.name}</strong><small>${p.client} · 截止 ${p.due}</small></div><div><span class="pill ${p.tone}">${p.risk}</span></div><div><span class="stage">${p.stage} · ${p.progress}%</span><div class="progress-track"><i style="width:${p.progress}%"></i></div></div><button class="text-btn" data-nav="projects">查看</button></div>`).join('');
document.querySelector('#project-cards').innerHTML=projects.map(p=>`<article class="project-card"><div class="project-card-top"><span class="pill ${p.tone}">${p.risk}</span><span class="eyebrow">${p.progress}%</span></div><h3>${p.name}</h3><p>${p.client} · 当前阶段：${p.stage}</p><div class="progress-track"><i style="width:${p.progress}%"></i></div><div class="meta"><span>负责人：示例成员</span><span>截止 ${p.due}</span></div></article>`).join('');
document.querySelector('#library-rows').innerHTML=kols.map(k=>`<tr><td><div class="kol-cell"><span class="kol-face" style="background:${k.color}">${k.name[0]}</span><span><strong>${k.name}</strong><small>${k.type} · 小红书</small></span></div></td><td>${k.fans}</td><td>${k.likes}</td><td>¥${k.price.toLocaleString()}</td><td><span class="pill">${k.rebate}%</span></td><td class="metric"><strong>CPM ${k.cpm}</strong><small>CPE ${k.cpe} · CPC ${k.cpc}</small></td><td class="metric"><strong>${k.organic}</strong><small>曝光 / 阅读 / 互动中位数</small></td><td class="metric"><strong>${k.commercial}</strong><small>曝光 / 阅读 / 互动中位数</small></td><td><button class="text-btn">详情</button></td></tr>`).join('');

const selected=kols.slice(0,3);
document.querySelector('#execution-rows').innerHTML=selected.map((k,i)=>`<tr data-exec-row><td><input type="checkbox" ${i<2?'checked':''}></td><td>${i===0?'示例产品 A':'示例产品 B'}</td><td><strong>${k.name}</strong><br><small>${k.type}</small></td><td>${k.fans} / ${k.likes}</td><td>${i===1?'图文报备':'报备视频'}</td><td>¥<input class="price-input" type="number" value="${k.price}"></td><td class="calc client"></td><td><input class="rate-input" type="number" value="${k.rebate}">%</td><td class="calc person"></td><td class="calc order"></td><td class="calc remain"></td><td><button class="ghost">上传</button></td></tr>`).join('');
const money=n=>'¥'+Math.round(n).toLocaleString('zh-CN');
function recalc(){let client=0,order=0,remain=0;document.querySelectorAll('[data-exec-row]').forEach(row=>{const p=Number(row.querySelector('.price-input').value)||0;const r=Number(row.querySelector('.rate-input').value)||0;const vals={client:p*.94,person:p*r/100,order:p*.8,remain:p*(r-20)/100};Object.entries(vals).forEach(([key,val])=>row.querySelector('.'+key).textContent=money(val));client+=vals.client;order+=vals.order;remain+=vals.remain;});document.querySelector('#total-client').textContent=money(client);document.querySelector('#total-order').textContent=money(order);document.querySelector('#total-rebate').textContent=money(remain);document.querySelector('#margin-rate').textContent=(client?remain/client*100:0).toFixed(1)+'%';}
document.querySelectorAll('.price-input,.rate-input').forEach(i=>i.addEventListener('input',recalc));recalc();

const chart=[0,0,0,0,0,0,0,0,0,0,0,0];document.querySelector('#trend-chart').innerHTML=chart.map((h,i)=>`<div class="bar-group"><i class="bar" style="height:${h*.42}%"></i><i class="bar paid" style="height:${h}%"></i><small>${i+1}日</small></div>`).join('');
const dialog=document.querySelector('#project-dialog');document.querySelectorAll('[data-open-project]').forEach(b=>b.addEventListener('click',()=>dialog.showModal()));
