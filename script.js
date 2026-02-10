AOS.init({once:true,offset:120,duration:900,easing:'ease-out-cubic'});

function openInvitation(){
  document.getElementById('opening').style.display='none';
  document.getElementById('bgm').play();
}

const targetDate=new Date("2026-04-03T08:00:00").getTime();
const timer=document.getElementById("timer");

setInterval(()=>{
  const now=new Date().getTime();
  const diff=targetDate-now;
  if(diff<0){timer.innerHTML="Hari Bahagia Telah Tiba";return;}
  const d=Math.floor(diff/(1000*60*60*24));
  const h=Math.floor((diff/(1000*60*60))%24);
  const m=Math.floor((diff/(1000*60))%60);
  const s=Math.floor((diff/1000)%60);
  timer.innerHTML=`${d} Hari ${h} Jam ${m} Menit ${s} Detik`;
},1000);
