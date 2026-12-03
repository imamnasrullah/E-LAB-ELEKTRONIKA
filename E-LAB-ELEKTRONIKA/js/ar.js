(() => {
 const $=s=>document.querySelector(s);
 const data={
  hc:{title:"Sensor ultrasonik HC-SR04",desc:"Dua transduser bundar berfungsi sebagai pemancar dan penerima gelombang ultrasonik. Pin TRIG memicu pengukuran, sedangkan ECHO menghasilkan pulsa durasi pantulan.",view:"modelHc",scale:"0.8 0.8 0.8",model:"hc"},
  mq:{title:"Sensor gas MQ-2",desc:"Elemen sensor berbentuk tabung berjaring mendeteksi perubahan resistansi saat terpapar gas. Modul dapat menyediakan keluaran analog dan digital.",view:"modelMq",scale:"0.8 0.8 0.8",model:"mq"},
  sg:{title:"Motor servo SG90",desc:"Motor servo mikro memiliki rumah gearbox, poros dan horn, rangkaian kontrol, serta kabel daya dan sinyal. Perintah pulsa mengatur posisi poros.",view:"modelSg",scale:"0.8 0.8 0.8",model:"sg"}
 };
 let current="hc",rot=0,arScene=null;
 function choose(key){current=key;const d=data[key];$("#arTitle").textContent=d.title;$("#arDescription").textContent=d.desc;["modelHc","modelMq","modelSg"].forEach(id=>$("#"+id).hidden=id!==d.view);document.querySelectorAll(".ar-choice").forEach(b=>b.classList.toggle("active",b.dataset.ar===key));rot=0;applyRotation();}
 document.querySelectorAll(".ar-choice").forEach(b=>b.addEventListener("click",()=>choose(b.dataset.ar)));
 function applyRotation(){const el=$("#"+data[current].view).firstElementChild;el.style.transform=`rotateY(${rot}deg) ${current==="hc"?"rotateX(55deg) rotateZ(-15deg)":""}`;}
 $("#rotateModel").addEventListener("click",()=>{rot+=45;applyRotation();});
 $("#resetModel").addEventListener("click",()=>{rot=0;applyRotation();});
 function buildScene(){const d=data[current];const mount=$("#cameraMount");mount.innerHTML="";
 const scene=document.createElement("a-scene");scene.setAttribute("embedded","");scene.setAttribute("vr-mode-ui","enabled: false");scene.setAttribute("renderer","logarithmicDepthBuffer: true; precision: medium");scene.setAttribute("arjs","sourceType: webcam; debugUIEnabled: false; trackingMethod: best;");
 const assets=document.createElement("a-assets");
 const marker=document.createElement("a-marker");marker.setAttribute("preset","hiro");marker.setAttribute("smooth","true");marker.setAttribute("smoothCount","5");
 const group=document.createElement("a-entity");group.setAttribute("position","0 0.5 0");group.setAttribute("rotation","-90 0 0");
 if(current==="hc"){
   const board=document.createElement("a-box");board.setAttribute("width","1.8");board.setAttribute("height","0.12");board.setAttribute("depth","1");board.setAttribute("color","#19718e");group.appendChild(board);
   [-.48,.48].forEach(x=>{const c=document.createElement("a-cylinder");c.setAttribute("position",`${x} .12 .0`);c.setAttribute("rotation","90 0 0");c.setAttribute("radius",".34");c.setAttribute("height",".18");c.setAttribute("color","#c6d1d1");group.appendChild(c);const inner=document.createElement("a-cylinder");inner.setAttribute("position",`${x} .22 .0`);inner.setAttribute("rotation","90 0 0");inner.setAttribute("radius",".22");inner.setAttribute("height",".02");inner.setAttribute("color","#34596a");group.appendChild(inner);});
 }else if(current==="mq"){
   const can=document.createElement("a-cylinder");can.setAttribute("radius",".48");can.setAttribute("height","1.3");can.setAttribute("color","#c2c9c1");group.appendChild(can);
   const mesh=document.createElement("a-torus");mesh.setAttribute("radius",".34");mesh.setAttribute("radius-tubular",".08");mesh.setAttribute("position","0 .45 0");mesh.setAttribute("color","#788c89");group.appendChild(mesh);
   for(let i=0;i<5;i++){const pin=document.createElement("a-cylinder");pin.setAttribute("radius",".025");pin.setAttribute("height",".45");pin.setAttribute("position",`${-.25+i*.12} -.8 0`);pin.setAttribute("color","#d5b66a");group.appendChild(pin);}
 }else{
   const box=document.createElement("a-box");box.setAttribute("width","1.1");box.setAttribute("height","1.25");box.setAttribute("depth",".65");box.setAttribute("color","#2878b3");group.appendChild(box);
   const shaft=document.createElement("a-cylinder");shaft.setAttribute("radius",".13");shaft.setAttribute("height",".25");shaft.setAttribute("position","0 .7 0");shaft.setAttribute("color","#dce5e8");group.appendChild(shaft);
   const horn=document.createElement("a-box");horn.setAttribute("width","1.3");horn.setAttribute("height",".08");horn.setAttribute("depth",".12");horn.setAttribute("position","0 .85 0");horn.setAttribute("color","#f0f3f3");group.appendChild(horn);
 }
 const label=document.createElement("a-text");label.setAttribute("value",d.model==="hc"?"HC-SR04":d.model==="mq"?"MQ-2":"SG90");label.setAttribute("color","#ffffff");label.setAttribute("align","center");label.setAttribute("position","0 1.25 0");label.setAttribute("scale","1.4 1.4 1.4");group.appendChild(label);
 marker.appendChild(group);scene.appendChild(assets);scene.appendChild(marker);
 const camera=document.createElement("a-entity");camera.setAttribute("camera","");scene.appendChild(camera);mount.appendChild(scene);arScene=scene;
 }
 $("#startAR").addEventListener("click",()=>{if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){alert("Kamera tidak didukung. Gunakan model 3D biasa.");return;}$("#arCamera").hidden=false;try{buildScene();$("#arCamera").scrollIntoView({behavior:"smooth",block:"center"});}catch(e){console.error(e);alert("AR tidak dapat dimulai. Gunakan model 3D biasa.");}});
 $("#closeAR").addEventListener("click",()=>{if(arScene){const videos=arScene.querySelectorAll("video");videos.forEach(v=>{v.pause();v.srcObject=null;});arScene.parentNode.removeChild(arScene);arScene=null;}$("#cameraMount").innerHTML="";$("#arCamera").hidden=true;});
 choose("hc");
})();