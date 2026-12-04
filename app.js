import {mountGallery} from './gallery.js?v=gallery-entrance';

const previousWorks = [
  ['柠檬与蓝格布','Lemons on Gingham','清爽的柠檬和蓝色格纹，把午后的光留在桌上。',129],
  ['金盏花午后','Calendula at Noon','一束金盏花在蓝陶瓶里舒展开，像午后最亮的一段。',149],
  ['无花果切面','Figs in Halves','切开的无花果露出细密的纹理，静静躺在薄荷绿的盘子上。',129],
  ['雏菊来信','Daisy Notes','珊瑚色衬着朴素的白雏菊，是一封颜色写成的便笺。',139],
  ['蓝桌上的番茄','Tomatoes on Blue','饱满的红色穿过蓝底，条纹桌布给画面添了一点节奏。',159],
  ['梨子的影子','Pear Shadows','明黄的梨子把紫色背景照亮，桌面上只剩安静的影子。',139],
  ['双份浓缩','Two Espressos','两只白色的小杯子，留着饭后的片刻闲暇。',119],
  ['洋牡丹','Ranunculus in Blue','粉色的花瓣层层叠叠，从蓝色陶罐里探出来。',159],
  ['一篮甜橙','Basket of Oranges','几只甜橙滚出了篮子，把画面的蓝色衬得更深。',149],
];

const shapesOfLight = [
  ['余晖','Afterglow','一轮烧橙色的光悬在浅色画布上，炭笔划过边缘，像天色将暗前还没有散尽的热。',169],
  ['窗前的人','Figure by the Window','背向观者的身影立在蓝色房间里。窗格把午后切成明暗两半。',189],
  ['潮声','The Sound of the Tide','刀刮出的灰白浪线沿着黑色海崖铺开，近处粗粝，远处一点点隐入雾中。',179],
  ['午后拱廊','Arcade in Sunlight','赭色拱门一层层退入深处，斜切的光影勾出建筑的轮廓。',169],
  ['一线之间','A Single Thread','一道细红线掠过层叠的灰白手工纸。近看可以分辨纸边和纤维。',149],
  ['雾从水上来','Mist over the Reeds','墨绿的芦苇慢慢融进晨雾，水面留住了一点刚升起的光。',179],
  ['赭纸上的姿态','Gesture on Ochre','炭笔以几道轻重不同的线概括身体，留白让未完成的姿态继续延伸。',159],
  ['夜色偏蓝','Blue Hour','钴蓝与紫色层层覆盖，几笔粉色从厚涂的表面透出来。',189],
  ['织物与方体','Fold and Form','一块白布垂过深褐色方体，折痕在窄窄的侧光里显出不同深度。',159],
];

const petWorks = [
  ['蒙娜丽莎猫','Mona Lisa Cat','虎斑猫把前爪交叠放好，身后是藏在蓝雾里的河谷。那一点让人猜不透的神情，来自达·芬奇的《蒙娜丽莎》。',169],
  ['戴珍珠耳环的少女猫','Cat with a Pearl Earring','借维米尔的回眸构图，让戴着蓝色头巾的黑猫从暗处转身。耳畔那滴珍珠，是画里最亮的一点。',189],
  ['梵高小狗','Van Gogh’s Terrier','姜黄色的小梗犬穿着蓝外套认真坐好，周围是旋涡般的蓝绿笔触。灵感来自梵高的自画像。',179],
  ['神奈川冲浪犬','The Great Wave Dog','葛饰北斋笔下的巨浪还没落下，船上的柴犬已经探出头，远处是小小的富士山。',179],
  ['睡莲池边的小狗','Dog by the Water Lilies','一只白狗站在睡莲池边，水上的粉紫倒影借用了莫奈画池塘时的色彩。',159],
  ['金色午睡','The Golden Cuddle','两只猫在金色织物里贴着脸，把克里姆特《吻》里的亲密一刻变成了午睡前的依偎。',189],
  ['尖叫的巴哥','The Pug’s Scream','红橙色的天空在身后翻卷，巴哥犬抬起前爪捂住脸。夸张的姿态呼应蒙克的《呐喊》。',169],
  ['簪花仕女与白猫','Court Lady and White Cat','白猫守在牡丹和衣褶之间。绢本般的底色和细密的线条，取意于唐代仕女画。',169],
  ['排练厅里的小狗','Dog at the Ballet Rehearsal','一只蝴蝶犬戴着薄纱领圈站在排练厅前，身后的舞者融进粉灰色笔触里。灵感来自德加的芭蕾题材。',159],
];

const newPetWorks = [
  ['戴珍珠耳环的白猫','White Cat with a Pearl Earring','一只蓝眼睛的长毛白猫从暗处回眸。蓝头巾、白色长毛和耳边的珍珠，被维米尔式的侧光依次照亮。',189],
  ['贝壳上的维纳斯猫','Venus on the Shell','三花猫站在扇贝壳上，海风吹起长毛。浅青色的波浪和岸边花朵取意于波提切利的《维纳斯的诞生》。',179],
  ['农舍前的猫与狗','American Gothic Pets','灰猫握着干草叉，棕色长耳狗站在旁边，两位一本正经地在尖顶农舍前合影。',169],
  ['雾海边的牧羊犬','Wanderer above the Sea of Fog','一只穿深绿外套的边牧立在岩石上，背对观者，望着弗里德里希画里那样翻涌的雾海。',179],
  ['丛林里的橘猫梦','A Tabby’s Jungle Dream','橘猫卧在红色躺椅上，周围层层叠叠的热带叶片，取意于亨利·卢梭的《梦》。',169],
  ['星期天的贵宾犬','Poodle on a Sunday Afternoon','黑色贵宾犬站在河岸草地上，远处的阳伞和树影被修拉式的小色点织在一起。',159],
  ['创造猫咪','The Creation of Cats','两只猫隔着一小片天空伸出前爪，爪尖几乎碰到一起。构图取意于米开朗琪罗的《创造亚当》。',189],
  ['倒牛奶的猫咪','The Milkmaid Cat','围蓝色围裙的橘白猫从陶罐倒出细细一线牛奶，窗光照过桌上的面包。灵感来自维米尔。',169],
  ['骤雨中的柴犬','Shiba Dogs in the Sudden Shower','两只撑伞的柴犬穿过木桥，斜雨和深蓝的河水取意于歌川广重的《大桥骤雨》。',169],
  ['X 夫人猫','Madame X Cat','灰猫穿着黑色晚礼服侧身站立。单纯的深色轮廓与暖灰背景，回应萨金特的肖像《X 夫人》。',179],
  ['举旗的小梗犬','The Flag-Bearing Terrier','一只白色小梗犬举起三色旗，从烟雾和暖光里走出来。灵感来自德拉克洛瓦。',169],
  ['星夜里的黑猫','Black Cat under the Starry Night','长毛黑猫坐在石墙上看星星，蓝色夜空翻卷成漩涡。灵感来自梵高的《星夜》。',189],
  ['宫娥里的贵宾犬','The Poodle in Las Meninas','戴丝绒蝴蝶结的白贵宾犬站在西班牙宫殿的光里，两侧的小狗从暗处探出头。灵感来自委拉斯开兹。',179],
  ['铁路边的猫与狗','Cat and Dog by the Railway','三花猫捧着一本合上的书，身旁的小狗望向铁栏外的蒸汽。灵感来自马奈的《铁路》。',169],
  ['阿尔诺芬尼猫夫妇','The Arnolfini Cats','一对长毛猫在吊灯与圆镜下牵着前爪，脚边还有一只小狗。构图取意于扬·凡·艾克。',189],
];

const works = [...previousWorks,...shapesOfLight,...petWorks,...newPetWorks].map(([name,english,description,price],id)=>({
  name,english,description,price,id,image:'art/'+(id+1)+'.jpg'
}));
const petStart = previousWorks.length + shapesOfLight.length;
const petEnd = petStart + petWorks.length;
const exhibition = works.slice(petStart,petEnd);
const [whiteCat,...newExhibits] = works.slice(petEnd);
exhibition[1] = whiteCat;
exhibition.push(...newExhibits);
document.getElementById('workCount').textContent = '共 '+exhibition.length+' 件作品';
document.getElementById('entryCount').textContent = exhibition.length+' 幅猫狗名画与一座曲线展厅';

const options = {
  size:{label:'尺寸',choices:[['small','21 × 28 cm',0],['medium','30 × 40 cm',60],['large','45 × 60 cm',150]]},
  paper:{label:'纸张',choices:[['matte','哑光艺术纸',0],['cotton','棉质纹理纸',35]]},
  frame:{label:'画框',choices:[['none','无框',0],['oak','原木框',120],['black','黑色框',120]]},
  signature:{label:'展签',choices:[['none','无展签',0],['signed','带展签',20]]}
};

const el=id=>document.getElementById(id);
const currency=amount=>'¥'+amount.toLocaleString('zh-CN');
const storageKey='sunroom.bag.v1';
const product=el('product');
const basket=el('basket');
let bag=[];
try{
  const saved=JSON.parse(localStorage.getItem(storageKey)||'[]');
  if(Array.isArray(saved))bag=saved.filter(item=>item&&works[item.id]&&Number.isInteger(item.qty)&&item.qty>0&&Object.entries(options).every(([key,{choices}])=>choices.some(choice=>choice[0]===item[key])));
}catch{}
let progress=0, gallery, toastTimer;

function setTab(catalog) {
  el('catalog').hidden=!catalog;
  el('walk').hidden=catalog;
  el('walkTab').setAttribute('aria-pressed',!catalog);
  el('listTab').setAttribute('aria-pressed',catalog);
  window.scrollTo(0,0);
}
function showProgress(percent){
  progress=percent;
  el('route').value=percent;
  el('where').textContent=percent===0?'展厅入口':percent+'% · 环廊漫游';

}
function advance(delta){gallery?.move(progress+delta);}
const entrancePanel=document.querySelector('.intro');
const tourControls=document.querySelector('.tour');
function showEntrance(){
  setTab(false);
  if(!gallery)return;
  gallery.returnToDoor();
  el('walk').classList.remove('insidemode','entering');
  entrancePanel.hidden=false;
  el('enter').disabled=false;
  tourControls.hidden=true;
  el('reset').hidden=true;
}
function startEntry(){
  el('walk').classList.add('entering');
  el('enter').disabled=true;
}
function finishEntry(){
  el('walk').classList.remove('entering');
  el('walk').classList.add('insidemode');
  entrancePanel.hidden=true;
  tourControls.hidden=false;
  el('reset').hidden=false;
  if(!el('walk').hidden&&!basket.open)el('route').focus({preventScroll:true});
}
el('home').onclick=showEntrance;
el('walkTab').onclick=()=>setTab(false);
el('listTab').onclick=()=>setTab(true);
el('fallback').onclick=()=>setTab(true);
el('enter').onclick=()=>gallery?.enter();
el('route').oninput=event=>gallery?.move(Number(event.target.value));
el('reset').onclick=showEntrance;
el('prev').onclick=()=>advance(-5);
el('next').onclick=()=>advance(5);
document.addEventListener('keydown',event=>{
  if(event.target!==document.body||el('walk').hidden||product.open||basket.open)return;
  if(!['ArrowDown','ArrowUp','w','s','W','S'].includes(event.key))return;
  event.preventDefault();
  advance(['ArrowUp','w','W'].includes(event.key)?3:-3);
});
for(const dialog of [product,basket]){
  dialog.querySelector('[data-close]').onclick=()=>dialog.close();
  dialog.addEventListener('click',event=>{
    if(event.target!==dialog)return;
    const box=dialog.getBoundingClientRect();
    if(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom)dialog.close();
  });
}

el('grid').innerHTML=exhibition.map(w=>`<button class="card" data-art="${w.id}"><span class="card-preview"><img src="${w.image}" alt="" loading="lazy"></span><span class="card-meta"><strong>${w.name}</strong><span>${currency(w.price)} 起</span></span><small>${w.english}</small></button>`).join('');
el('grid').addEventListener('click',event=>{
  const card=event.target.closest('[data-art]');
  if(card)openProduct(Number(card.dataset.art));
});

function choice(key,value){return options[key].choices.find(entry=>entry[0]===value);}
function price(item){return Object.keys(options).reduce((sum,key)=>sum+choice(key,item[key])[2],works[item.id].price);}
function optionsMarkup(){
  return Object.entries(options).map(([key,{label,choices}])=>`<fieldset><legend>${label}</legend><div class="options">${choices.map(([value,name,extra],i)=>`<label><input type="radio" name="${key}" value="${value}" ${i===0?'checked':''}><span>${name}${extra?' +'+currency(extra):''}</span></label>`).join('')}</div></fieldset>`).join('');
}
function openProduct(id){
  const work=works[id];
  el('productBody').innerHTML=`<div class="preview"><img id="print" src="${work.image}" alt="${work.name}"></div><form class="details" id="configure"><p class="kicker">${work.english}</p><h2 id="title">${work.name}</h2><p class="description">${work.description}</p>${optionsMarkup()}<div class="buy-row"><strong id="price" aria-live="polite">${currency(work.price)}</strong><button class="primary" type="submit">加入购物袋</button></div></form>`;
  const form=el('configure');
  const selection=()=>({id,...Object.fromEntries(new FormData(form))});
  form.onchange=()=>{
    const item=selection();
    el('print').dataset.frame=item.frame;
    el('price').textContent=currency(price(item));
  };
  form.onsubmit=event=>{
    event.preventDefault();
    const item=selection();
    const existing=bag.find(row=>row.id===id&&Object.keys(options).every(key=>row[key]===item[key]));
    if(existing)existing.qty++;
    else bag.push({...item,qty:1});
    persist();
    product.close();
    openBasket();
    notify('已加入购物袋');
  };
  product.showModal();
}
function persist(){
  try{localStorage.setItem(storageKey,JSON.stringify(bag));}catch{}
  el('count').textContent=bag.reduce((n,item)=>n+item.qty,0);
}
function total(){return bag.reduce((sum,item)=>sum+price(item)*item.qty,0);}
function renderBasket(){
  el('basketTitle').textContent='购物袋';
  el('basketBody').innerHTML=bag.length?`<ul class="basket-list">${bag.map((item,index)=>{
    const work=works[item.id];
    const config=Object.keys(options).map(key=>choice(key,item[key])[1]).join(' · ');
    return `<li><img src="${work.image}" alt=""><div><strong>${work.name}</strong><small>${config}</small><div class="qty"><button data-step="-1" data-row="${index}" aria-label="减少${work.name}数量">−</button><span>${item.qty}</span><button data-step="1" data-row="${index}" aria-label="增加${work.name}数量">+</button><button data-remove="${index}" aria-label="移除${work.name}">移除</button></div></div><strong>${currency(price(item)*item.qty)}</strong></li>`;
  }).join('')}</ul><p class="total"><span>小计</span><span>${currency(total())}</span></p><button class="primary checkout" data-checkout>查看演示订单</button><p class="note">演示结算，无需填写地址或支付信息。</p>`:'<p class="note">购物袋还是空的。</p><button class="text-button" data-continue>继续逛展</button>';
}
function openBasket(){renderBasket();basket.showModal();}
el('bag').onclick=openBasket;
el('basketBody').addEventListener('click',event=>{
  const button=event.target.closest('button');
  if(!button)return;
  const {row,step,remove}=button.dataset;
  if(row!==undefined){
    const index=Number(row);
    bag[index].qty+=Number(step);
    if(bag[index].qty===0)bag.splice(index,1);
    persist();
    renderBasket();
    el('basketBody').querySelector(`[data-row="${index}"][data-step="${step}"]`)?.focus();
  }else if(remove!==undefined){
    bag.splice(Number(remove),1);
    persist();
    renderBasket();
  }else if('checkout' in button.dataset&&bag.length){
    el('basketTitle').textContent='演示订单';
    el('basketBody').innerHTML=`<div class="order"><strong>${bag.reduce((sum,item)=>sum+item.qty,0)} 件艺术微喷</strong><p>${currency(total())}</p><p class="note">确认后生成演示订单，购物袋将清空。</p></div><button class="primary checkout" data-confirm>确认演示订单</button><button class="text-button" data-back>返回购物袋</button>`;
    el('basketBody').querySelector('[data-confirm]').focus();
  }else if('confirm' in button.dataset&&bag.length){
    const amount=total();
    bag=[];
    persist();
    el('basketTitle').textContent='演示订单已完成';
    el('basketBody').innerHTML=`<div class="order"><strong>订单金额 ${currency(amount)}</strong><p class="note">这是一次模拟下单，未产生扣款。</p></div><button class="text-button" data-continue>继续逛展</button>`;
    el('basketBody').querySelector('[data-continue]').focus();
  }else if('back' in button.dataset)renderBasket();
  else if('continue' in button.dataset)basket.close();
});
function notify(message){
  clearTimeout(toastTimer);
  el('toast').textContent=message;
  toastTimer=setTimeout(()=>{el('toast').textContent='';},1900);
}
persist();
showProgress(0);
try{
  gallery=mountGallery(el('scene'),exhibition,openProduct,showProgress,startEntry,finishEntry);
}catch{
  el('sceneError').hidden=false;
  document.querySelector('.intro').hidden=true;
  document.querySelector('.tour').hidden=true;
  el('reset').hidden=true;
}
