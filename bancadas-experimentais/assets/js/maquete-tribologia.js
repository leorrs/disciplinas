/* Peças de oficina compartilhadas pelas três vistas em corte. Tudo é geometria local. */
(function () {
  "use strict";
  function montar(op) {
    const figura=document.querySelector(".modelo3d");
    const botoes=Array.from(figura.querySelectorAll("[data-marca]"));
    const leitura=figura.querySelector("[data-leitura]");
    const inicial=leitura.textContent;
    const estado=()=>window.PBTribologia.estados[op.controle]||{};
    const visual=Modelo3D.montar(figura,{
      alvo:op.alvo,distancia:op.distancia,rotulo:figura.getAttribute("aria-label"),
      vistas:{obliqua:op.vista,frente:[0,.13],perfil:[Math.PI/2,.22],superior:[0,1.42]},
      textoReserva:figura.querySelector("[data-reserva-texto]").textContent,
      criar:T=>op.criar(T,oficina(T,op.coresSRGB),estado),
      aoSelecionar:id=>{const b=botoes.find(b=>b.dataset.marca===id);leitura.textContent=b?b.dataset.texto:inicial;}
    });
    if(op.vincular) op.vincular(figura,visual);
    if(op.controle){
      const origem=document.querySelector("#sim-"+op.controle+" input");
      const espelho=figura.querySelector("input[data-acoplado]");
      espelho.value=origem.value;
      espelho.addEventListener("input",()=>{origem.value=espelho.value;origem.dispatchEvent(new Event("input",{bubbles:true}));});
      function atualizar(){
        espelho.value=origem.value;
        figura.querySelector('output[for="'+espelho.id+'"]').textContent=Number(origem.value).toLocaleString("pt-BR");
        if(op.reserva) op.reserva(figura,estado());
        visual.atualizar();
      }
      document.addEventListener("tribologia:ajuste",e=>{if(e.detail===op.controle) atualizar();});
      atualizar();
    }
  }
  function oficina(T,coresSRGB) {
    const grupo=new T.Group();
    function mat(color,metalness=.55,roughness=.36){
      const tinta=new T.Color(color);
      if(coresSRGB && T.ColorManagement.legacyMode) tinta.convertSRGBToLinear();
      return new T.MeshStandardMaterial({color:tinta,metalness,roughness});
    }
    const aco=mat(0x9aaab6,.8,.26),base=mat(0x315269,.42,.45),bronze=mat(0xbb823c,.64,.36),
      escuro=mat(0x33424c,.62,.38),claro=mat(0xd9e3e9,.78,.24),oleo=mat(0x159caa,.2,.27);
    function mesh(geom,m,x,y,z,pai=grupo){
      const obj=new T.Mesh(geom,m);obj.position.set(x,y,z);pai.add(obj);return obj;
    }
    function bloco(x,y,z,dx,dy,dz,m=base){return mesh(new T.BoxGeometry(dx,dy,dz),m,x,y,z);}
    function cilindro(x,y,z,r,h,m=aco,eixo="y",lados=64){
      const p=mesh(new T.CylinderGeometry(r,r,h,lados),m,x,y,z);
      if(eixo==="z")p.rotation.x=Math.PI/2;
      if(eixo==="x")p.rotation.z=Math.PI/2;
      return p;
    }
    function anel(x,y,z,r,t,m=aco,eixo="z"){
      const a=mesh(new T.TorusGeometry(r,t,10,72),m,x,y,z);
      if(eixo==="y")a.rotation.x=Math.PI/2;
      if(eixo==="x")a.rotation.y=Math.PI/2;
      return a;
    }
    function parafuso(x,y,z,r=.055){
      cilindro(x,y,z,r,.045,claro,"y",6);
      cilindro(x,y+.025,z,r*.42,.008,escuro,"y",6);
    }
    function placa(x,z,dx,dz,y=-.12){
      bloco(x,y,z,dx,.22,dz,base);
      for(const sx of [-1,1])for(const sz of [-1,1]){
        parafuso(x+sx*(dx/2-.14),y+.13,z+sz*(dz/2-.14));
        cilindro(x+sx*(dx/2-.19),y-.16,z+sz*(dz/2-.19),.12,.13,escuro);
      }
    }
    const ponto=(x,y,z,dx,dy,n=[0,.55,.85])=>({posicao:new T.Vector3(x,y,z),normal:new T.Vector3(...n).normalize(),desvio:[dx,dy]});
    function tubo(coords,raio,material){
      const caminho=new T.CurvePath();
      const pontos=coords.map(p=>new T.Vector3(...p));
      for(let i=1;i<pontos.length;i++) caminho.add(new T.LineCurve3(pontos[i-1],pontos[i]));
      return mesh(new T.TubeGeometry(caminho,Math.max(32,coords.length*3),raio,8,false),material,0,0,0);
    }
    function etiqueta(x,y,z,largura,altura,linhas,fundo="#243b4a",tinta="#edf5f4"){
      const tela=document.createElement("canvas");
      tela.width=512;tela.height=Math.max(72,Math.round(512*altura/largura));
      const ctx=tela.getContext("2d");
      ctx.fillStyle=fundo;ctx.fillRect(0,0,tela.width,tela.height);
      ctx.fillStyle=tinta;ctx.textAlign="center";ctx.textBaseline="middle";
      const passo=tela.height/(linhas.length+.35);
      ctx.font="bold "+Math.round(passo*.76)+"px sans-serif";
      linhas.forEach((linha,i)=>ctx.fillText(linha,256,passo*(i+.67),478));
      const mapa=new T.CanvasTexture(tela);mapa.encoding=T.sRGBEncoding;
      const face=new T.MeshStandardMaterial({map:mapa,roughness:.86,metalness:0});
      return mesh(new T.PlaneGeometry(largura,altura),face,x,y,z);
    }
    return {grupo,mat,mesh,bloco,cilindro,anel,parafuso,placa,ponto,tubo,etiqueta,aco,base,bronze,escuro,claro,oleo};
  }
  window.PBMaquete={montar};
  const figura=document.querySelector(".modelo3d[data-cena]");
  function carregarCena(){
    const script=document.createElement("script");
    script.src=figura.dataset.cena;
    document.head.appendChild(script);
  }
  if ("IntersectionObserver" in window) {
    const entrada=new IntersectionObserver(itens=>{
      if(itens.some(item=>item.isIntersecting)){entrada.disconnect();carregarCena();}
    });
    entrada.observe(figura.querySelector("[data-palco]"));
  } else {
    function conferir(){
      const r=figura.getBoundingClientRect();
      if(r.top<innerHeight && r.bottom>0){
        window.removeEventListener("scroll",conferir);window.removeEventListener("resize",conferir);carregarCena();
      }
    }
    window.addEventListener("scroll",conferir,{passive:true});window.addEventListener("resize",conferir);conferir();
  }
})();
