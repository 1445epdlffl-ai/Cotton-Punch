/* Original vector sprites, shared by map and round guide; no external assets. */
(function(root){'use strict';
const names=['생쥐','햄스터','기니피그','카멜레온','토끼','거북이','고슴도치','스컹크','여우','너구리','강아지','다람쥐','도마뱀','아르마딜로','늑대','쥐 대왕','황금 토끼','거대 거북이','그림자 여우','스컹크 대장','강아지 왕','치즈고양이'];
const stroke='#644b42';
const el=(x,y,rx,ry,fill,edge=stroke)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${edge}" stroke-width="2.5"/>`;
const path=(d,fill,edge=stroke,w=2.5)=>`<path d="${d}" fill="${fill}" stroke="${edge}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const eye=(x,y)=>el(x,y,3,4,'#493b37','none');
const face=(y=55)=>eye(37,y)+eye(63,y)+el(28,y+9,5,3,'#e7a29a','none')+el(72,y+9,5,3,'#e7a29a','none')+el(50,y+6,3.5,2.5,'#79534d','none')+path(`M44 ${y+12} Q50 ${y+18} 56 ${y+12}`,'none',stroke,2);
const crown=(fill='#f4cd68')=>path('M30 31 L25 12 L41 22 L50 7 L60 22 L76 12 L70 31Z',fill,'#9b713a',2.8)+el(50,24,4,4,'#ca7770','#9b713a');
function svg(name){let a='',fur='#c2b9c7';
 const normal={햄스터:['#d9ac73','#fff0d6','round'],기니피그:['#b78562','#f6e1be','round'],카멜레온:['#91bd83','#d7e8aa','lizard'],토끼:['#d6d2df','#f8eef0','rabbit'],거북이:['#98b57c','#c7d9a1','shell'],고슴도치:['#b18a70','#f5e0c4','spike'],스컹크:['#777181','#eee7e3','skunk'],여우:['#e0a06d','#fff0d8','fox'],너구리:['#aaa6a4','#e9dfd3','mask'],강아지:['#dfb784','#fff0d7','dog'],다람쥐:['#c79364','#f7e3c9','squirrel'],도마뱀:['#76a6a2','#d4e9cc','lizard'],아르마딜로:['#b3a08b','#efdfc6','armor'],늑대:['#929ba9','#e9e6e4','wolf']};
 if(normal[name]){const [c,b,k]=normal[name];
 const tail=k==='squirrel'?path('M70 82 Q102 73 91 32 Q82 10 68 22 Q57 32 73 51 Q84 59 64 68Z',c):k==='skunk'?path('M71 80 Q104 66 90 25 Q74 16 72 35 Q92 55 64 65Z',c)+path('M81 64 Q94 45 83 30','none',b,8):['fox','wolf'].includes(k)?path('M68 80 Q96 85 96 49 Q82 63 62 65Z',c)+path('M86 72 L96 49 Q96 63 91 68Z',b,'none'):k==='lizard'?path('M73 74 Q100 74 91 49 Q78 38 80 57','none',c,10):'';
 a+=tail+el(50,76,29,17,c);
 if(k==='rabbit')a+=el(35,26,9,23,c)+el(65,26,9,23,c)+el(35,25,4,15,'#e9abb2','none')+el(65,25,4,15,'#e9abb2','none');
 else if(['fox','wolf'].includes(k))a+=path('M20 45 L16 13 L42 33 M58 33 L84 13 L80 45',c)+path('M22 24 L25 38 L35 33 M78 24 L75 38 L65 33',b,'none');
 else if(k==='dog')a+=el(23,48,12,23,'#ad805e')+el(77,48,12,23,'#ad805e');
 else if(!['shell','lizard','armor','spike'].includes(k))a+=el(25,34,12,12,c)+el(75,34,12,12,c)+el(25,34,6,6,'#e6b0a7','none')+el(75,34,6,6,'#e6b0a7','none');
 if(k==='spike')a+=path('M15 62 L9 43 L22 37 L20 20 L36 26 L45 11 L54 24 L70 15 L72 32 L89 31 L84 48 L93 59 L82 76 L23 77Z',c);
 if(k==='shell'||k==='armor'){a+=el(39,56,33,28,c)+path(k==='shell'?'M12 55 L27 34 L48 33 L66 53 L49 76 L29 75Z M27 34 L29 75 M48 33 L49 76 M12 55 L66 53':'M23 34 Q12 57 26 76 M36 29 Q24 57 39 82 M49 32 Q38 57 53 79','none','#756e58',2.6)+el(70,60,21,19,b)+eye(65,55)+eye(78,55)+el(74,64,3,2,'#aa8275','none');}
 else {a+=el(50,55,k==='lizard'?34:32,26,c)+el(50,68,20,12,b,'none');if(k==='mask')a+=el(37,54,12,8,'#66646a','none')+el(63,54,12,8,'#66646a','none');if(k==='skunk')a+=path('M44 30 L56 30 L60 55 Q50 64 40 55Z',b,'none');if(k==='lizard')a+=el(34,47,10,10,b)+el(66,47,10,10,b);a+=face(54);if(name==='햄스터')a+=el(25,67,9,8,b,'none')+el(75,67,9,8,b,'none');if(name==='기니피그')a+=path('M39 31 Q50 26 62 32 L54 48 L43 46Z',b,'none');}
 }else
 if(name==='생쥐'||name==='달리기 생쥐'||name==='쥐 대왕'){
  const fast=name==='달리기 생쥐',king=name==='쥐 대왕';fur=fast?'#caa583':king?'#b6a5c9':'#c2b9c7';
  a+=path('M74 78 Q96 82 91 64 Q88 58 94 54','none','#b77f82',5);
  a+=el(50,75,28,18,fur)+el(25,35,15,15,fur)+el(75,35,15,15,fur)+el(25,35,9,9,'#efb8b7','none')+el(75,35,9,9,'#efb8b7','none')+el(50,56,32,27,fur)+el(50,68,18,11,'#f8e6d4','none');
  if(king)a+=path('M23 78 Q50 92 77 78 L68 92 H31Z','#b86b79')+crown();
  if(fast)a+=path('M20 48 Q49 38 80 48 L77 55 Q48 45 23 55Z','#73a4a6')+path('M24 50 L7 45 L13 58 L24 56Z','#73a4a6');
  a+=face(57)+path('M47 70 H53 V76 H47Z','#fff9ee',stroke,1.3);
 }else if(name==='황금 토끼'){
  a+=el(50,76,26,17,'#eac778')+el(36,25,10,23,'#eac778')+el(64,25,10,23,'#eac778')+el(36,25,5,16,'#f6b5a3','none')+el(64,25,5,16,'#f6b5a3','none')+el(50,58,30,26,'#f2d590')+el(50,70,18,11,'#fff0cc','none')+face(56)+path('M47 68 H53 V74 H47Z','#fff9ee',stroke,1.3)+path('M16 19 L19 10 L22 19 L31 22 L22 25 L19 34 L16 25 L7 22Z','#ffe9a2','#bd9144',1.5)+el(50,87,6,5,'#f5b952','#a97a34');
 }else if(name==='거대 거북이'){
  a+=el(28,79,12,9,'#a8ba82')+el(70,79,12,9,'#a8ba82')+path('M16 65 Q8 62 8 71 L21 75Z','#9fb37d')+el(44,54,34,30,'#879d6d')+path('M17 53 L32 31 L53 30 L71 50 L56 74 L33 76Z','#9db77c','#5f7652')+path('M32 31 L33 76 M53 30 L56 74 M17 53 L71 50','none','#5f7652',2)+el(70,59,22,20,'#c2d5a0')+eye(66,55)+eye(80,55)+el(74,64,4,3,'#d39787','none')+path('M69 67 Q74 72 79 67','none',stroke,2)+path('M31 23 L40 12 L50 22 L60 12 L67 25Z','#d7b36c','#886939');
 }else if(name==='그림자 여우'){
  a+=path('M72 79 Q100 78 94 48 Q84 62 68 63Z','#756b94')+path('M86 69 Q96 60 94 48 Q89 55 82 58Z','#e9e1e7','none')+el(50,76,28,18,'#777093')+path('M20 49 L14 12 L43 31 L57 31 L86 12 L80 49 Q86 71 50 83 Q14 71 20 49Z','#8a7fa8')+path('M19 22 L24 40 L35 32Z M81 22 L76 40 L65 32Z','#dab9c9','none')+path('M19 58 Q37 57 50 69 Q63 57 81 58 Q74 77 50 83 Q26 77 19 58Z','#eae2ed','none')+face(53)+path('M34 35 Q50 25 66 35','none','#e2c9eb',4)+el(50,34,4,5,'#e9d0a1','#8c738f');
 }else if(name==='스컹크 대장'){
  a+=path('M65 78 Q104 72 93 23 Q73 10 67 34 Q87 51 59 60Z','#61596b')+path('M77 65 Q91 45 82 24','none','#eee4db',9)+el(50,76,27,18,'#6a6175')+el(25,35,12,12,'#6a6175')+el(75,35,12,12,'#6a6175')+el(25,35,6,6,'#d3a8b0','none')+el(75,35,6,6,'#d3a8b0','none')+el(50,56,32,27,'#6a6175')+path('M44 30 Q50 39 56 30 L60 54 Q50 67 40 54Z','#f0e7de','none')+el(50,68,19,11,'#f0e7de','none')+face(56)+path('M24 80 Q50 90 76 80','none','#b68caa',6)+el(50,86,6,5,'#e6bc6e');
 }else{
  a+=el(50,76,28,18,'#d9aa79')+path('M23 34 Q5 30 9 56 Q11 75 23 67 L32 43Z','#ac7957')+path('M77 34 Q95 30 91 56 Q89 75 77 67 L68 43Z','#ac7957')+el(50,55,31,27,'#e8be8b')+el(50,67,20,13,'#fff0d8','none')+face(55)+el(50,63,5,3,'#634b41','none')+el(50,78,5,4,'#e49a9b','none')+path('M24 80 Q50 94 76 80','none','#c36b61',8)+el(50,88,7,5,'#f4cc64','#9c733b')+crown();
 }
 if(name==='치즈고양이')a=path('M50 1 L59 10 L77 5 L82 20 L96 25 L91 42 L99 55 L87 69 L89 87 L70 91 L50 99 L30 91 L11 87 L13 69 L1 55 L9 42 L4 25 L18 20 L23 5 L41 10Z','#bda5da','#694284',2)+path('M68 84 Q100 85 92 61 Q85 49 79 64','none','#e9ae43',9)+path('M32 62 L8 91 Q50 99 92 91 L68 62Z','#493153','#694284',2.5)+path('M19 48 L22 17 L42 34 L58 34 L78 17 L81 48 Q94 76 50 82 Q6 76 19 48Z','#fff0d8','#644b42',3)+path('M23 20 L40 35 L23 43Z M77 20 L60 35 L77 43Z','#e9a79b','none')+path('M28 33 Q53 25 78 47 L68 53 Q50 40 28 41Z','#f5bd53','none')+path('M26 51 L44 57 Q39 68 29 61Z M56 57 L74 51 Q71 65 61 64Z','#f6cd60','#644b42',2.5)+el(38,59,3,4,'#493153','none')+el(62,59,3,4,'#493153','none')+path('M44 69 Q50 76 56 67','none','#644b42',2.5)+path('M30 30 L24 9 L42 17 L66 4 L79 28Z','#f4c650','#a16b26',2.5)+el(48,19,4,4,'#b67c27','none')+el(65,15,3,3,'#b67c27','none')+el(50,83,6,6,'#f4c650','#a16b26')+path('M46 83 L50 78 L54 83 L50 88Z','#9b5ac5','none');
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><ellipse cx="50" cy="94" rx="33" ry="4" fill="#644a3225"/>${a}</svg>`;
}
const api={names,svg};if(typeof module!=='undefined')module.exports=api;else root.EnemyArt=api;
})(typeof globalThis!=='undefined'?globalThis:this);
