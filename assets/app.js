(function(){
'use strict';
var SMARTLINK='https://asiafilm.org/4/a94b6b0340372cd20a1033f086a19c17';
var THEMES={
 nature:{title:'Nature Scavenger Hunt',items:['A smooth stone','A fallen leaf','Something red in nature','A pine cone or seed','A feather','Animal tracks','A flower with 5 petals','Something that smells nice','A stick shaped like a letter','A spider web','A bird sound','Something rough','Something soft','A cloud shape','A tiny insect (look, do not touch)','A heart-shaped leaf','Bark with a pattern','A puddle reflection','Something yellow','A place where an animal might hide']},
 indoor:{title:'Indoor Scavenger Hunt',items:['Something blue','A book with an animal on it','Something that makes a sound','A soft pillow','Something round','A pair of socks','Something with stripes','A toy smaller than your hand','Something you can see yourself in','A clock','Something that opens and closes','A red object','Something with wheels','A blanket fort spot','Something that smells good','A photo of someone smiling','Something made of wood','A spoon','Something with letters on it','Your favourite cosy corner']},
 birthday:{title:'Birthday Scavenger Hunt',items:['A balloon','Something with the birthday star\u2019s initial','A party hat','Something sparkly','A candle','Something sweet','A gift bow','Music you can dance to','Something shaped like a star','A photo pose spot','Something purple','A party game','Something that pops or fizzes','A cupcake or cake slice','Something with stripes','A friend wearing blue','Something that makes you laugh','A birthday card','Something tiny','The birthday star!']},
 alphabet:{title:'Alphabet Scavenger Hunt',items:['A is for\u2026','B is for\u2026','C is for\u2026','D is for\u2026','E is for\u2026','F is for\u2026','G is for\u2026','H is for\u2026','I is for\u2026','J is for\u2026','K is for\u2026','L is for\u2026','M is for\u2026','N is for\u2026','O is for\u2026','P is for\u2026','Q is for\u2026','R is for\u2026','S is for\u2026','T is for\u2026','U is for\u2026','V is for\u2026','W is for\u2026','X is for\u2026','Y is for\u2026','Z is for\u2026']}
};
function $(id){return document.getElementById(id);}
function parseItems(text){return text.split(/\n+/).map(function(s){return s.trim();}).filter(Boolean).slice(0,30);}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
function currentItems(){
 var theme=$('theme').value;
 if(theme==='custom'){var c=parseItems($('customItems').value);return c.length?c:['Write your first item','Add another item'];}
 var items=THEMES[theme].items.slice();
 if($('shuffle').checked)items=shuffle(items);
 return items.slice(0,parseInt($('count').value,10));
}
function wrap(ctx,text,maxW){
 var words=text.split(/\s+/),lines=[],line='';
 words.forEach(function(w){var t=line?line+' '+w:w;if(ctx.measureText(t).width>maxW&&line){lines.push(line);line=w;}else line=t;});
 if(line)lines.push(line);return lines;
}
function draw(){
 var canvas=$('preview');if(!canvas)return;
 var paper=$('paper').value;
 var W=paper==='a4'?1240:1275,H=paper==='a4'?1754:1650;
 canvas.width=W;canvas.height=H;
 var ctx=canvas.getContext('2d');
 ctx.fillStyle='#fffaf0';ctx.fillRect(0,0,W,H);
 ctx.fillStyle='#14532d';ctx.fillRect(0,0,W,190);
 ctx.fillStyle='#f59e0b';ctx.fillRect(0,190,W,14);
 ctx.fillStyle='#fffaf0';ctx.textAlign='center';
 ctx.font='bold 62px Georgia,serif';
 var title=($('title').value.trim()||THEMES[$('theme').value].title||'Scavenger Hunt');
 ctx.fillText(title,W/2,92,W-120);
 ctx.font='30px Verdana,sans-serif';ctx.fillStyle='#fde68a';
 var who=$('who').value.trim();
 ctx.fillText(who?('Explorer: '+who):'Tick each treasure as you find it!',W/2,148,W-120);
 var items=currentItems(),cols=parseInt($('cols').value,10);
 var margin=80,gap=44,colW=(W-margin*2-gap*(cols-1))/cols;
 var rows=Math.ceil(items.length/cols);
 var top=270,bottom=H-130,rowH=Math.min(118,(bottom-top)/Math.max(rows,1));
 ctx.textAlign='left';
 items.forEach(function(item,i){
  var col=Math.floor(i/rows),row=i%rows;
  var x=margin+col*(colW+gap),y=top+row*rowH;
  ctx.strokeStyle='#14532d';ctx.lineWidth=4;ctx.fillStyle='#ffffff';
  var box=Math.min(46,rowH*0.48);
  ctx.beginPath();ctx.roundRect(x,y,box,box,9);ctx.fill();ctx.stroke();
  ctx.fillStyle='#1f2937';ctx.font='32px Verdana,sans-serif';
  var lines=wrap(ctx,item,colW-box-28).slice(0,2);
  lines.forEach(function(ln,k){ctx.fillText(ln,x+box+24,y+34+k*36);});
  ctx.strokeStyle='#e7dcc3';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x,y+rowH-14);ctx.lineTo(x+colW,y+rowH-14);ctx.stroke();
 });
 ctx.fillStyle='#14532d';ctx.font='bold 30px Georgia,serif';ctx.textAlign='center';
 ctx.fillText('Great exploring!  Found ______ / '+items.length,W/2,H-62);
 $('countOut').textContent=$('count').value;
 $('itemCount').textContent=items.length+' items on this sheet';
 try{localStorage.setItem('trailtally_v1',JSON.stringify({theme:$('theme').value,title:$('title').value,who:$('who').value,custom:$('customItems').value}));}catch(e){}
}
function setTheme(theme){
 $('theme').value=theme;
 $('customWrap').style.display=theme==='custom'?'block':'none';
 $('countWrap').style.display=theme==='custom'?'none':'block';
 if(THEMES[theme])$('title').value=THEMES[theme].title;
 draw();
}
var pending=null;
function gate(kind){
 pending=kind;
 $('gate').classList.add('open');
 $('step2').disabled=true;$('step2').classList.add('disabled');
 $('gateMsg').textContent='Downloads are free. Open the ad in Step 1, come back, then Step 2 will unlock.';
}
function closeGate(){$('gate').classList.remove('open');pending=null;}
function downloadPNG(){
 var a=document.createElement('a');a.download='scavenger-hunt.png';a.href=$('preview').toDataURL('image/png');a.click();
}
function downloadPDF(){
 var paper=$('paper').value;
 function make(){
  var doc=new window.jspdf.jsPDF({orientation:'portrait',unit:'mm',format:paper==='a4'?'a4':'letter'});
  var w=doc.internal.pageSize.getWidth(),h=doc.internal.pageSize.getHeight();
  doc.addImage($('preview').toDataURL('image/png'),'PNG',0,0,w,h);
  doc.save('scavenger-hunt.pdf');
 }
 if(window.jspdf){make();return;}
 var s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';
 s.onload=make;s.onerror=function(){alert('PDF library could not load. Please use Print instead.');};
 document.head.appendChild(s);
}
function printSheet(){
 var w=window.open('','_blank');
 w.document.write('<title>Scavenger Hunt</title><style>@page{margin:0}body{margin:0}img{width:100%}</style><img src="'+$('preview').toDataURL('image/png')+'" onload="window.print()">');
 w.document.close();
}
document.addEventListener('DOMContentLoaded',function(){
 if(!$('preview'))return;
 var q=new URLSearchParams(location.search).get('theme');
 ['theme','title','who','customItems','count','cols','paper','shuffle'].forEach(function(id){
  $(id).addEventListener('input',function(){if(id==='theme')setTheme($('theme').value);else draw();});
  $(id).addEventListener('change',draw);
 });
 document.querySelectorAll('[data-theme]').forEach(function(b){b.addEventListener('click',function(){setTheme(b.dataset.theme);});});
 $('reshuffle').addEventListener('click',function(){$('shuffle').checked=true;draw();});
 $('printBtn').addEventListener('click',printSheet);
 $('pdfBtn').addEventListener('click',function(){gate('pdf');});
 $('pngBtn').addEventListener('click',function(){gate('png');});
 $('step1').addEventListener('click',function(){
  window.open(SMARTLINK,'_blank','noopener');
  $('step2').disabled=false;$('step2').classList.remove('disabled');
  $('gateMsg').textContent='Thanks! Step 2 is unlocked — tap Download Now.';
 });
 $('step2').addEventListener('click',function(){
  if($('step2').disabled)return;
  var kind=pending;closeGate();
  if(kind==='pdf')downloadPDF();else downloadPNG();
 });
 $('gateClose').addEventListener('click',closeGate);
 setTheme(THEMES[q]||q==='custom'?q:'nature');
});
window.TrailTally={themes:THEMES,parseItems:parseItems};
})();
