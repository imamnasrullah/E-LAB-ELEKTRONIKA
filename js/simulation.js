(() => {
 const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
 const tabs=$$(".sim-tab");
 tabs.forEach(t=>t.addEventListener("click",()=>{tabs.forEach(x=>x.classList.toggle("selected",x===t));$$(".sim-panel").forEach(p=>p.hidden=true);$("#sim-"+t.dataset.sim).hidden=false;}));
 const dist=$("#distanceSlider");
 function updateDistance(){const d=+dist.value;$("#distanceValue").textContent=d+" cm";$("#distanceReadout").innerHTML=d.toFixed(1)+' <small>cm</small>';$("#distanceLineLabel").textContent=d+" cm";$("#targetObject").style.right=(8+Math.min(80,d/400*75))+"%";$("#distanceStatus").textContent=d<=400?"Objek terdeteksi":"Di luar jangkauan";$("#distanceStatus").className="status "+(d>350?"warn":"safe");}
 dist.addEventListener("input",updateDistance);updateDistance();
 const gas=$("#gasSlider");
 function updateGas(){const v=+gas.value;$("#gasValue").textContent=v+"%";$("#gasReadout").textContent=v;const status=$("#gasStatus"),meter=$("#gasMeter");status.textContent=v<35?"AMAN":v<70?"WASPADA":"BAHAYA";status.className="status "+(v<35?"safe":v<70?"warn":"danger");meter.style.width=v+"%";meter.style.background=v<35?"#22b78a":v<70?"#e7a93b":"#ed5b67";const holder=$("#gasParticles");holder.innerHTML="";for(let i=0;i<Math.round(v/5);i++){const p=document.createElement("i");p.style.left=(8+(i*37%85))+"%";p.style.top=(12+(i*29%70))+"%";p.style.animationDelay=(i%5)*.2+"s";holder.appendChild(p);}}
 gas.addEventListener("input",updateGas);updateGas();
 const servo=$("#servoSlider");
 function updateServo(){const a=+servo.value;$("#servoValue").textContent=a+"°";$("#servoReadout").innerHTML=a+'<small>°</small>';$("#servoHorn").style.transform=`rotate(${a-90}deg)`;}
 servo.addEventListener("input",updateServo);updateServo();
 const car=$("#carSlider");
 function updateParking(){const d=+car.value,detected=d<=50,angle=detected?90:0;$("#carDistance").textContent=d+" cm";$("#parkingReadout").innerHTML=d+' <small>cm</small>';$("#parkingStatus").textContent=detected?"Kendaraan terdeteksi":"Menunggu kendaraan";$("#parkingStatus").className="status "+(detected?"safe":"warn");$("#parkingSensor").textContent=detected?"Objek ≤ 50 cm":"Tidak ada objek";$("#parkingAngle").textContent=angle+"° · "+(detected?"Terbuka":"Tertutup");$("#gateArm").style.transform=`rotate(${detected?-85:0}deg)`;$("#parkingCar").style.left=(10+(250-d)/240*70)+"%";$("#parkingLamp").style.color=detected?"#54ddb4":"#e7b85d";$("#parkingLamp").innerHTML="● <span>"+(detected?"PALANG TERBUKA":"SIAGA")+"</span>";}
 car.addEventListener("input",updateParking);updateParking();
})();