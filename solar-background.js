/* Sfondo: campo di pannelli fotovoltaici in prospettiva, disegnato in canvas (nessuna immagine esterna) */
(function(){
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const state = [...document.querySelectorAll('canvas[data-pixels]')].map(c => ({c, ctx:c.getContext('2d'), off:document.createElement('canvas'), visible:true}));

  function build(s){
    const dpr = Math.min(devicePixelRatio||1, 2);
    const w = s.c.clientWidth, h = s.c.clientHeight;
    if(!w || !h) return;
    s.c.width = s.off.width = Math.round(w*dpr);
    s.c.height = s.off.height = Math.round(h*dpr);
    const g = s.off.getContext('2d');
    g.setTransform(dpr,0,0,dpr,0,0);
    g.clearRect(0,0,w,h);

    const cx = w*.5;
    const cw = Math.max(.07, 52/w);          // larghezza cella (frazione di w a z=1)
    const PW = cw*6, GX = cw*.35;            // pannello = 6 colonne, spazio tra pannelli
    const PD = .9,   GZ = .1;                // pannello = 10 righe in profondità
    const P = (X,z) => [cx + X*w/z, h/z];
    const quad = (X0,X1,z0,z1) => { const a=P(X0,z0), b=P(X1,z0), c=P(X1,z1), d=P(X0,z1);
      g.beginPath(); g.moveTo(a[0],a[1]); g.lineTo(b[0],b[1]); g.lineTo(c[0],c[1]); g.lineTo(d[0],d[1]); g.closePath(); };
    const line = (A,B) => { g.beginPath(); g.moveTo(A[0],A[1]); g.lineTo(B[0],B[1]); g.stroke(); };

    const nCols = Math.ceil(.5*5.6/(PW+GX)) + 1;
    let seed = 7; const rnd = () => (seed = (seed*16807) % 2147483647) / 2147483647;

    for(let r=0, z0=1.0; z0 < 5.6; r++, z0 += PD + GZ){
      const z1 = z0 + PD;
      for(let i=-nCols; i<=nCols; i++){
        const X0 = i*(PW+GX) - PW/2, X1 = X0 + PW;
        // vetro scuro del pannello (leggere differenze di tono tra pannelli)
        const l = 18 + Math.round(rnd()*5);
        const top = P(X0,z1), bot = P(X0,z0);
        const gr = g.createLinearGradient(0,top[1],0,bot[1]);
        gr.addColorStop(0,'rgb('+(l-4)+','+(l-4)+','+(l-3)+')'); gr.addColorStop(1,'rgb('+(l+5)+','+(l+5)+','+(l+6)+')');
        g.fillStyle = gr; quad(X0,X1,z0,z1); g.fill();
        // celle 6 x 10
        g.strokeStyle = 'rgba(255,255,255,.08)'; g.lineWidth = 1;
        for(let c=1; c<6; c++){ const X = X0 + c*PW/6; line(P(X,z0), P(X,z1)); }
        for(let k=1; k<10; k++){ const z = z0 + k*PD/10; line(P(X0,z), P(X1,z)); }
        // busbar sottili dentro ogni cella
        g.strokeStyle = 'rgba(255,255,255,.05)'; g.lineWidth = .8;
        for(let c=0; c<6; c++) for(const f of [1/3,2/3]){ const X = X0 + (c+f)*PW/6; line(P(X,z0), P(X,z1)); }
        // cornice in alluminio
        g.strokeStyle = 'rgba(255,255,255,.24)'; g.lineWidth = 1.5; quad(X0,X1,z0,z1); g.stroke();
      }
    }
  }

  function draw(s, t){
    const {ctx,c} = s;
    ctx.setTransform(1,0,0,1,0,0);
    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0,0,c.width,c.height);
    ctx.drawImage(s.off,0,0);
    if(reduce) return;
    // riflesso lento e discreto che scorre sulle celle (niente alone)
    const W = c.width, H = c.height, x = -W*.4 + ((t/12000)%1)*W*1.8;
    const gr = ctx.createLinearGradient(x,0,x+W*.35,H*.6);
    gr.addColorStop(0,'rgba(255,255,255,0)'); gr.addColorStop(.5,'rgba(255,255,255,.06)'); gr.addColorStop(1,'rgba(255,255,255,0)');
    ctx.globalCompositeOperation = 'source-atop';
    ctx.fillStyle = gr; ctx.fillRect(0,0,W,H);
    ctx.globalCompositeOperation = 'source-over';
  }

  state.forEach(build);
  state.forEach(s => draw(s,0));
  let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => state.forEach(s => { build(s); draw(s,0); }), 150); });
  if('IntersectionObserver' in window){
    const io = new IntersectionObserver(es => es.forEach(e => { const s = state.find(x => x.c === e.target); if(s) s.visible = e.isIntersecting; }));
    state.forEach(s => io.observe(s.c));
  }
  function loop(t){ state.forEach(s => s.visible && draw(s, t)); requestAnimationFrame(loop); }
  if(!reduce) requestAnimationFrame(loop);
})();
