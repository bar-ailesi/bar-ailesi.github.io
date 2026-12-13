// Bar evreni: yıldızlar ve yörüngeli atom (hafif canvas animasyonu)
(function(){
  var c=document.getElementById('evren'); if(!c||!c.getContext) return;
  var x=c.getContext('2d'), W=0,H=0,dpr=Math.min(window.devicePixelRatio||1,2), yildiz=[], t=0;
  var sakin=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var gezegen=[
    {r:.16,h:.35,b:3.2,renk:'#7cc4ff',e:.42,a:0},
    {r:.24,h:.22,b:4.2,renk:'#b79cff',e:.30,a:2.1},
    {r:.33,h:.15,b:3.6,renk:'#ffd678',e:.36,a:4.0},
    {r:.42,h:.10,b:5.0,renk:'#6fe3a1',e:.26,a:1.2},
    {r:.50,h:.07,b:2.8,renk:'#ff9cc7',e:.33,a:5.3}
  ];
  function boyut(){
    W=c.clientWidth;H=c.clientHeight;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);
    yildiz=[];var n=Math.round(W*H/5200);
    for(var i=0;i<n;i++)yildiz.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.2+.2,p:Math.random()*6.3});
  }
  function ciz(){
    x.clearRect(0,0,W,H);
    for(var i=0;i<yildiz.length;i++){var s=yildiz[i];x.globalAlpha=.35+.35*Math.sin(t*.8+s.p);x.fillStyle='#dfe6ff';x.beginPath();x.arc(s.x,s.y,s.r,0,6.283);x.fill();}
    x.globalAlpha=1;
    var mx=W>760?W*.74:W*.5, my=W>760?H*.5:H*.3, S=Math.min(W>760?W*.5:W,H)*.95;
    // çekirdek parıltısı
    var g=x.createRadialGradient(mx,my,0,mx,my,S*.16);
    g.addColorStop(0,'rgba(180,215,255,.95)');g.addColorStop(.25,'rgba(124,196,255,.45)');g.addColorStop(1,'rgba(124,196,255,0)');
    x.fillStyle=g;x.beginPath();x.arc(mx,my,S*.16,0,6.283);x.fill();
    x.fillStyle='#eef5ff';x.beginPath();x.arc(mx,my,S*.018+1.5*Math.sin(t*2),0,6.283);x.fill();
    for(var k=0;k<gezegen.length;k++){
      var p=gezegen[k],R=S*p.r,ry=R*p.e,egim=.5+k*.35;
      x.save();x.translate(mx,my);x.rotate(egim);
      x.strokeStyle='rgba(124,150,255,.16)';x.lineWidth=1;x.beginPath();x.ellipse(0,0,R,ry,0,0,6.283);x.stroke();
      var a=p.a+t*p.h, px=Math.cos(a)*R, py=Math.sin(a)*ry;
      var gg=x.createRadialGradient(px,py,0,px,py,p.b*4);gg.addColorStop(0,p.renk);gg.addColorStop(1,'rgba(0,0,0,0)');
      x.fillStyle=gg;x.globalAlpha=.55;x.beginPath();x.arc(px,py,p.b*4,0,6.283);x.fill();
      x.globalAlpha=1;x.fillStyle=p.renk;x.beginPath();x.arc(px,py,p.b,0,6.283);x.fill();
      x.restore();
    }
  }
  function dongu(){t+=.016;ciz();if(!sakin)requestAnimationFrame(dongu);}
  window.addEventListener('resize',function(){boyut();if(sakin)ciz();});
  boyut();dongu();
})();
