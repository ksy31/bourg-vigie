// v4.3.3 : coiffures. h.coif : 0 = coiffure des planches de base, 1 à 4 = rectangle de tête pris dans perso_g_tetes.png / perso_f_tetes.png
// (cases PG_T.w x PG_T.h, 18 colonnes ; par coiffure : marche, zones, actions, zones). PG_T.f[coif-1][image 0-35] = [x,y] dans la case.
// v4.3.2 : Guerrière (perso_f_*.png) ; images à la racine. Elle reprend les images d'épées et de boucliers du Guerrier, positions décalées (PG_FM, PG_FA).
// v4.3.1 : combat, victoire, construction, fouille (perso_g_act*.png, cases 160x160) et cavalier.
// v4.3.0 : nouveau personnage (Guerrier homme, 3D). Planches pré-calculées (perso_g_*.png), composées ici :
// corps (ligne 0 images, ligne 1 zones à recolorer : 40 métal, 80 cape, 120 cheveux, 200 bottes ; ligne 2 poing de profil),
// puis épée, bouclier, épaulières (une ligne par variante : 0 simple, 1-10 paliers, 11-20 thèmes légendaires).
const PG_M={"cw":112,"ch":128,"l":[{"w":53,"h":58,"f":[[0,67,53],[0,67,52],[0,67,53],[0,67,53],[0,67,52],[0,67,53],[1,74,50],[1,74,49],[1,74,50],[1,74,50],[1,74,49],[1,74,50],[2,55,58],[3,59,60],[2,56,57],[4,35,47],[5,20,53],[4,34,47]]},{"w":32,"h":46,"f":[[0,17,79],[0,17,78],[0,17,79],[0,17,79],[0,17,78],[0,17,79],[0,10,70],[0,10,69],[0,10,70],[0,10,70],[0,10,69],[0,10,70],[1,68,68],[1,67,68],[1,67,68],[1,67,69],[1,67,69],[1,67,69]]},{"w":65,"h":30,"f":[[0,26,59],[0,26,58],[0,26,59],[0,26,59],[0,26,58],[0,26,59],[1,24,59],[1,24,58],[1,24,59],[1,24,59],[1,24,58],[1,24,59],[2,51,56],[2,50,56],[2,50,56],[2,50,57],[2,50,57],[2,50,57]]}]};
// poses de profil : 0-1 garde, 2 arme levée, 3-5 coup, 6-7 estoc, 8-9 spécial, 10-14 marteau, 15-16 accroupi, 17 repos (cavalier)
const PG_A={"w":160,"n":18,"l":[{"w":62,"h":60,"c":14,"r":1,"f":[[0,28,61],[1,28,62],[2,44,16],[3,75,80],[4,72,97],[5,69,99],[6,80,86],[6,82,86],[7,49,13],[7,49,14],[8,53,33],[9,51,33],[10,82,72],[11,78,99],[12,51,36],null,null,[13,60,76]]},{"w":19,"h":46,"c":4,"r":1,"f":[[0,103,80],[1,103,81],[0,103,80],[0,103,80],[0,103,80],[0,103,80],[0,108,80],[0,110,80],[0,103,80],[1,103,81],null,null,null,null,null,[2,106,92],[3,106,93],[0,81,84]]},{"w":28,"h":28,"c":15,"r":1,"f":[[0,60,76],[0,60,77],[1,57,74],[2,52,78],[3,53,76],[4,53,75],[5,57,78],[5,59,78],[6,57,74],[6,57,75],[7,57,74],[8,56,73],[9,51,79],[10,53,76],[11,57,75],[12,56,88],[13,57,88],[14,62,79]]}]};
const PG_FM={"cw":112,"ch":128,"l":[{"w":53,"h":58,"f":[[0,64,53],[0,64,52],[0,64,53],[0,64,53],[0,64,52],[0,64,53],[1,69,50],[1,69,49],[1,69,50],[1,69,50],[1,69,49],[1,69,50],[2,53,58],[3,55,60],[2,53,57],[4,34,47],[5,19,53],[4,33,47]]},{"w":32,"h":46,"f":[[0,20,79],[0,20,78],[0,20,79],[0,20,79],[0,20,78],[0,20,79],[0,16,70],[0,16,69],[0,16,70],[0,16,70],[0,16,69],[0,16,70],[1,63,68],[1,62,68],[1,62,68],[1,63,69],[1,63,69],[1,63,69]]},{"w":57,"h":24,"f":[[0,30,59],[0,30,58],[0,30,59],[0,30,59],[0,30,58],[0,30,59],[1,28,59],[1,28,58],[1,28,59],[1,28,59],[1,28,58],[1,28,59],[2,51,56],[2,50,56],[2,50,56],[2,50,57],[2,50,57],[2,50,57]]}]};
const PG_FA={"w":160,"n":18,"l":[{"w":62,"h":60,"c":14,"r":1,"f":[[0,31,61],[1,31,62],[2,44,16],[3,73,80],[4,70,97],[5,67,99],[6,78,86],[6,80,86],[7,49,13],[7,49,14],[8,53,33],[9,51,33],[10,80,72],[11,76,99],[12,51,36],null,null,[13,62,76]]},{"w":19,"h":46,"c":4,"r":1,"f":[[0,101,80],[1,101,81],[0,101,80],[0,101,80],[0,101,80],[0,101,80],[0,106,80],[0,108,80],[0,101,80],[1,101,81],null,null,null,null,null,[2,105,92],[3,105,93],[0,79,84]]},{"w":24,"h":25,"c":15,"r":1,"f":[[0,62,78],[0,62,79],[1,59,76],[2,54,79],[3,55,77],[4,55,76],[5,59,79],[5,61,79],[6,59,76],[6,59,77],[7,58,76],[8,57,75],[9,54,80],[10,55,77],[11,59,77],[12,58,89],[13,59,90],[14,63,81]]}]};
const PG_T={"g":{"w":59,"h":60,"f":[[[27,8],[27,7],[27,8],[27,8],[27,7],[27,8],[25,8],[25,7],[25,8],[25,8],[25,7],[25,8],[28,16],[28,18],[27,17],[28,17],[28,17],[29,17],[53,31],[53,32],[53,31],[53,31],[52,29],[52,29],[57,29],[59,29],[52,29],[52,30],[53,31],[53,31],[53,31],[53,31],[53,31],[56,43],[56,44],[48,25]],[[27,8],[27,7],[27,8],[27,8],[27,7],[27,8],[25,8],[25,7],[25,8],[25,8],[25,7],[25,8],[32,17],[32,18],[31,17],[32,17],[32,17],[33,17],[55,31],[55,32],[55,31],[55,31],[54,29],[54,29],[59,29],[61,29],[54,29],[54,30],[55,31],[55,31],[55,31],[55,31],[55,31],[58,43],[58,44],[49,25]],[[27,8],[27,7],[27,8],[27,8],[27,7],[27,8],[25,8],[25,7],[25,8],[25,8],[25,7],[25,8],[32,17],[32,18],[31,17],[32,17],[32,17],[33,17],[55,31],[55,32],[55,31],[55,31],[54,29],[54,29],[59,29],[61,29],[54,29],[54,30],[55,31],[55,31],[55,31],[55,31],[55,31],[58,43],[58,44],[49,25]],[[27,8],[27,7],[27,8],[27,8],[27,7],[27,8],[25,8],[25,7],[25,8],[25,8],[25,7],[25,8],[31,17],[31,18],[30,17],[31,17],[31,17],[32,17],[55,31],[55,32],[55,31],[55,31],[54,29],[54,29],[59,29],[61,29],[54,29],[54,30],[55,31],[55,31],[55,31],[55,31],[55,31],[58,43],[58,44],[49,25]]]},"f":{"w":61,"h":60,"f":[[[30,8],[30,7],[30,8],[30,8],[30,7],[30,8],[31,8],[31,7],[31,8],[31,8],[31,7],[31,8],[29,17],[29,21],[28,18],[29,18],[29,19],[30,19],[54,35],[54,36],[54,35],[54,35],[53,32],[53,32],[58,32],[60,32],[53,32],[53,33],[54,35],[54,35],[54,35],[54,35],[54,35],[57,47],[57,48],[49,27]],[[25,8],[25,7],[25,8],[25,8],[25,7],[25,8],[25,8],[25,7],[25,8],[25,8],[25,7],[25,8],[29,15],[29,19],[28,16],[29,16],[29,17],[30,17],[54,35],[54,36],[54,35],[54,35],[53,32],[53,32],[58,32],[60,32],[53,32],[53,33],[54,35],[54,35],[54,35],[54,35],[54,35],[57,47],[57,48],[49,27]],[[30,8],[30,7],[30,8],[30,8],[30,7],[30,8],[29,8],[29,7],[29,8],[29,8],[29,7],[29,8],[29,16],[29,20],[28,17],[29,17],[29,18],[30,18],[54,35],[54,36],[54,35],[54,35],[53,32],[53,32],[58,32],[60,32],[53,32],[53,33],[54,35],[54,35],[54,35],[54,35],[54,35],[57,47],[57,48],[49,27]],[[32,8],[32,7],[32,8],[32,8],[32,7],[32,8],[31,8],[31,7],[31,8],[31,8],[31,7],[31,8],[29,15],[29,19],[28,16],[29,16],[29,17],[30,17],[54,34],[54,35],[54,34],[54,34],[53,31],[53,31],[58,31],[60,31],[53,31],[53,32],[54,34],[54,34],[54,34],[54,34],[54,34],[57,46],[57,47],[49,26]]]}};
// v4.4.0 : Paladin homme. perso_pa_corps.png : ligne 0 images (ailes comprises), ligne 1 zones, ligne 2 poing de profil.
// perso_pa_tetes.png : 5 coiffures (h.coif 0-4), auréole comprise ; par coiffure : ligne d'images, ligne de zones.
// Épées, boucliers et marteau du Guerrier (positions PG_PA, PG_PAA) ; le Paladin garde ses propres épaulières.
// v4.4.1 : perso_pa_act.png, 18 poses 160x160 (ligne 0 images sans tête, ligne 1 zones, ligne 2 poing devant l'arme).
// PG_PAA : e = arme [orientation,x,y], b = bouclier [orientation,x,y], t = place de la tête (image de profil de perso_pa_tetes.png).
const PG_PAA={"e":[[3,65,90],[3,59,87],[0,16,17],[7,24,22],[4,93,111],[6,92,105],[6,92,105],[6,61,94],[0,19,22],[7,21,17],[8,31,44],[9,20,37],[10,97,95],[11,96,112],[12,67,81],null,null,null],"b":[[0,96,82],[0,94,82],[0,91,82],[0,91,82],[0,110,90],[0,108,89],[0,108,89],[0,94,82],[0,91,82],[0,91,82],null,null,null,null,null,[2,96,88],[3,96,89],[0,96,82]],"t":[[26,16],[24,16],[21,16],[21,16],[40,24],[38,23],[38,23],[24,16],[21,16],[21,16],[21,16],[21,16],[40,24],[38,23],[24,16],[26,31],[26,32],[26,16]]};
// v4.4.3 : actions de la Paladine (perso_pa_f_act.png) ; mêmes places de tête que le Paladin, armes et bouclier décalés.
const PG_PAAF={"e":[[3,66,90],[3,61,87],[0,16,17],[7,24,22],[4,92,111],[6,91,105],[6,91,105],[6,63,94],[0,19,22],[7,21,17],[8,31,44],[9,20,37],[10,96,95],[11,95,112],[12,69,81],null,null,null],"b":[[0,92,82],[0,90,82],[0,87,82],[0,87,82],[0,106,90],[0,104,89],[0,104,89],[0,90,82],[0,87,82],[0,87,82],null,null,null,null,null,[2,92,88],[3,92,89],[0,92,82]]};
function paActSheet(id,eq,coif,fem,col){const{w,n,l}=PG_A,{cw,ch}=PG_PA,P=fem?PG_PAAF:PG_PAA,D=fem?PG.pfx:PG.px,B=PG.img[fem?'pa_f_act':'pa_act'],hair=pgHairOf(id,col),av=pgVar(eq.a,id),bv=pgVar(eq.b,id),rows=[pgVar(eq.w,id),pgVar(eq.s,id)],names=['act_epee','act_bouclier'],cv=pgCv(w*n,w),cx=cv.getContext('2d'),cf=Math.max(0,Math.min(4,coif|0)),
  head=pgPaint(fem?PG.pft:PG.pt,12*cw,cf*2*ch,12*cw,(cf*2+1)*ch,cw,ch,null,null,hair);
 for(let k=0;k<n;k++){const piece=(p,f)=>{if(!f)return;const q=l[p],[u,dx,dy]=f;cx.drawImage(PG.img[names[p]],(u%q.c)*q.w,(rows[p]*q.r+(u/q.c|0))*q.h,q.w,q.h,k*w+dx,dy,q.w,q.h)},[tx,ty]=PG_PAA.t[k];
  piece(1,P.b[k]);cx.drawImage(pgPaint(D,k*w,0,k*w,w,w,w,av,bv,null),k*w,0);cx.drawImage(head,k*w+tx,ty);piece(0,P.e[k]);cx.drawImage(B,k*w,2*w,w,w,k*w,0,w,w)}
 return cv}
const PG_PA={"cw":112,"ch":128,"l":[{"w":53,"h":58,"f":[[0,66,53],[0,66,52],[0,66,53],[0,66,53],[0,66,52],[0,66,53],[1,74,50],[1,74,49],[1,74,50],[1,74,50],[1,74,49],[1,74,50],[2,49,57],[3,56,58],[2,52,56],[4,33,47],[5,18,54],[4,29,47]]},{"w":32,"h":46,"f":[[0,19,78],[0,19,77],[0,19,78],[0,19,78],[0,19,77],[0,19,78],[0,10,70],[0,10,69],[0,10,70],[0,10,70],[0,10,69],[0,10,70],[1,65,68],[1,64,68],[1,64,68],[1,64,69],[1,64,69],[1,64,69]]}]};
// v4.4.2 : Paladine (perso_pa_f_*.png, mêmes lignes que le Paladin ; têtes de la Guerrière + auréole). PG_PAF : armes décalées (silhouette affinée).
const PG_PAF={"cw":112,"ch":128,"l":[{"w":53,"h":58,"f":[[0,63,53],[0,63,52],[0,63,53],[0,63,53],[0,63,52],[0,63,53],[1,69,50],[1,69,49],[1,69,50],[1,69,50],[1,69,49],[1,69,50],[2,48,57],[3,53,58],[2,50,56],[4,34,47],[5,20,54],[4,31,47]]},{"w":32,"h":46,"f":[[0,22,78],[0,22,77],[0,22,78],[0,22,78],[0,22,77],[0,22,78],[0,16,70],[0,16,69],[0,16,70],[0,16,70],[0,16,69],[0,16,70],[1,60,68],[1,59,68],[1,59,68],[1,60,69],[1,59,69],[1,59,69]]}]};
function paSheet(id,eq,coif,fem,col){const{cw,ch,l}=fem?PG_PAF:PG_PA,D=fem?PG.pfd:PG.pd,T=fem?PG.pft:PG.pt,B=PG.img[fem?'pa_f_corps':'pa_corps'],hair=pgHairOf(id,col),av=pgVar(eq.a,id),bv=pgVar(eq.b,id),rows=[pgVar(eq.w,id),pgVar(eq.s,id)],names=['epee','bouclier'],cv=pgCv(cw*PG_SLOT.length,ch),cx=cv.getContext('2d'),done={},cf=Math.max(0,Math.min(4,coif|0));
 const frame=k=>{if(done[k])return done[k];const c=pgCv(cw,ch),x=c.getContext('2d'),view=k/6|0,body=pgPaint(D,k*cw,0,k*cw,ch,cw,ch,av,bv,null),head=pgPaint(T,k*cw,cf*2*ch,k*cw,(cf*2+1)*ch,cw,ch,null,null,hair);
  const piece=n=>{const q=l[n],[u,dx,dy]=q.f[k];x.drawImage(PG.img[names[n]],u*q.w,rows[n]*q.h,q.w,q.h,dx,dy,q.w,q.h)},corps=()=>{x.drawImage(body,0,0);x.drawImage(head,0,0)};
  if(view===0){corps();piece(1);piece(0)}else if(view===1){piece(1);piece(0);corps()}else{piece(1);corps();piece(0);x.drawImage(B,k*cw,2*ch,cw,ch,0,0,cw,ch)}
  return done[k]=c};
 PG_SLOT.forEach((k,i)=>cx.drawImage(frame(k),i*cw,0));return cv}
// cavalier : buste d'attente coupé à la taille, jambes en armure du Guerrier ; la cape et les ailes descendent sur la croupe
function paRideSheet(walk,eq,id,fem){const{cw,ch}=PG_PA,Y=PG_A.w*4,av=pgVar(eq.a,id),bv=pgVar(eq.b,id),cv=pgCv(cw*PG_SLOT.length,ch),cx=cv.getContext('2d');
 // 0 face, 1 profil, 2 dos : emplacement de l'image d'attente, décalage vertical
 const views=[[0,-1],[23,-1],[3,-1]].map(([slot,dy],v)=>{const top=pgCv(cw,ch),t=top.getContext('2d');t.drawImage(walk,slot*cw,0,cw,ch,0,dy,cw,ch);
  const im=t.getImageData(0,0,cw,ch),P=im.data;
  for(let y=93;y<ch;y++)for(let x=0;x<cw;x++){const j=(y*cw+x)*4,r=P[j],g=P[j+1],b=P[j+2],cape=r>g*2.2&&r>b*1.15&&g<60,aile=r>130&&g>130&&b>140&&Math.abs(x-56)>(v===1?4:14)&&(v!==1||x<56);
   const fin=104+Math.round(2.6*Math.sin(x*.52));if(y>fin||!(cape||aile||(v===2&&P[j+3])))P[j+3]=0}
  t.putImageData(im,0,0);
  const ix=v*cw,lg=pgPaint(fem?PG.fa:PG.a,ix,Y,ix,Y+128,cw,ch,av,bv,null),o=pgCv(cw,ch),x=o.getContext('2d');(v===1?[top,lg]:[lg,top]).forEach(c=>x.drawImage(c,0,0));if(fem)paRideFin(x,v,PG_SLOT[slot],dy,eq,id);else pgRideBouc(x,v,PG_SLOT[slot],dy,eq,id,PG_PA.l);return o});
 PG_SLOT.forEach((k,i)=>cx.drawImage(views[i>=23?1:[3,4,5,8,19,20,21,22].includes(i)?2:0],i*cw,0));return cv}
// v4.4.3 : retouches de la cavalière : pixels isolés sous la taille effacés, bouclier et épée redessinés entiers (la coupe à la taille les tronquait)
function paRideFin(x,v,k,dy,eq,id){const{cw,ch}=PG_PA,im=x.getImageData(0,0,cw,ch),P=im.data,vu=new Uint8Array(cw*ch);
 for(let s=90*cw;s<cw*ch;s++){if(vu[s]||!P[s*4+3])continue;const g=[s];vu[s]=1;for(let i=0;i<g.length;i++){const n=g[i],a=n%cw,b=n/cw|0;for(let u=-1;u<=1;u++)for(let w=-1;w<=1;w++){const c=a+w,d=b+u,m=d*cw+c;if(c>=0&&c<cw&&d>=0&&d<ch&&!vu[m]&&P[m*4+3]){vu[m]=1;g.push(m)}}}if(g.length<8)for(const n of g)P[n*4+3]=0}
 x.putImageData(im,0,0);
 const piece=n=>{const q=PG_PAF.l[n],[u,dx,y]=q.f[k];x.drawImage(PG.img[n?'bouclier':'epee'],u*q.w,pgVar(n?eq.s:eq.w,id)*q.h,q.w,q.h,dx,y+dy,q.w,q.h)},derriere=f=>{x.globalCompositeOperation='destination-over';f();x.globalCompositeOperation='source-over'};
 if(v===0){piece(1);piece(0)}else if(v===2)derriere(()=>{piece(0);piece(1)});else{derriere(()=>piece(1));piece(0);x.drawImage(PG.img.pa_f_corps,k*cw,2*ch,cw,ch,0,dy,cw,ch);pgRideBouc(x,1,k,dy,eq,id,PG_PAF.l)}}
// v4.7.8 : Paladin, Guerrier, Guerrière à cheval : pixels isolés sous la taille effacés, bouclier redessiné entier (face devant, dos derrière ; profil : bouclier côté caché)
function pgRideBouc(x,v,k,dy,eq,id,l,fem){const{cw,ch}=PG_M,im=x.getImageData(0,0,cw,ch),P=im.data,vu=new Uint8Array(cw*ch),LS=!fem&&PG.img.bouclier_leg&&pgVar(eq.s,id)>10,sd=(c,u,X,Y)=>{const q=PG_PAF.l[1];if(LS)c.drawImage(PG.img.bouclier_leg,u*32,(pgVar(eq.s,id)-11)*46,32,46,X,Y,32,46);else c.drawImage(PG.img.bouclier,u*q.w,pgVar(eq.s,id)*q.h,q.w,q.h,X,Y,q.w,q.h)};
 if(v===0){const m=(u,X,Y)=>{const c=pgCv(cw,ch),t=c.getContext('2d');sd(t,u,X,Y);return t.getImageData(0,0,cw,ch).data},o=l[1],[u0,x0,y0]=o.f[k],A=m(u0,x0,y0+dy),B=m(0,22,77); // ancien bouclier coupé : ce qui dépasse du nouveau est effacé (côté gauche, hors du corps)
  for(let y=0;y<ch;y++)for(let X=0;X<30;X++){const j=(y*cw+X)*4;if(A[j+3]&&!B[j+3])P[j+3]=0}}
 for(let s=90*cw;s<cw*ch;s++){if(vu[s]||!P[s*4+3])continue;const g=[s];vu[s]=1;for(let i=0;i<g.length;i++){const n=g[i],a=n%cw,b=n/cw|0;for(let u=-1;u<=1;u++)for(let w=-1;w<=1;w++){const c=a+w,d=b+u,m=d*cw+c;if(c>=0&&c<cw&&d>=0&&d<ch&&!vu[m]&&P[m*4+3]){vu[m]=1;g.push(m)}}}if(g.length<8)for(const n of g)P[n*4+3]=0}
 x.putImageData(im,0,0);if(v===1){ // profil : fesses (le dessin coupé à la taille les laisse vides), derrière tout le reste
  let r=0,g=0,b=0,c=0;for(let y=97;y<105;y++)for(let X=53;X<63;X++){const j=(y*cw+X)*4;if(P[j+3]>200&&P[j]+P[j+1]+P[j+2]>150){r+=P[j];g+=P[j+1];b+=P[j+2];c++}}
  if(c){const f=(k,m)=>'rgb('+Math.round(r/c*k)+','+Math.round(g/c*k)+','+Math.round(b/c*k)+')';x.globalCompositeOperation='destination-over';
   [[6,1],[3,.8],[0,.62]].forEach(([d,k],i)=>{x.fillStyle=f(k);x.beginPath();x.ellipse(51+d*.4,93+d*.15,8-d*.3,9.5-d*.2,0,0,7);x.fill()});
   x.fillStyle='rgb(24,10,30)';x.beginPath();x.ellipse(50.5,93,9.4,10.9,0,0,7);x.fill();x.globalCompositeOperation='source-over'}
  if(!pgRideBouc.fin){x.globalCompositeOperation='destination-over';sd(x,1,60,67);x.globalCompositeOperation='source-over'}
  return}
 const q=PG_PAF.l[1],[u1,x1,y1]=l[1].f[k];if(v===2)x.globalCompositeOperation='destination-over';v===2?sd(x,u1,x1,y1+dy):sd(x,0,22,77);x.globalCompositeOperation='source-over'}
// v4.4.4 : Voleur homme. perso_v_corps.png (cases 112x128) : lignes 2c image et 2c+1 zones (coiffure c 0-4), lignes 10-11 poings et leurs zones.
// perso_v_dague.png : 21 dagues (lignes), lame en bas ; colonnes face, face miroir, dos, dos miroir, profil lointain, profil proche.
// perso_v_epaul.png : thèmes 1-10 (lignes), cases 32x32 : face gauche/droite, dos gauche/droite, profil.
// PG_V : d = dagues par image [colonne,x,y] ; o = décalage des effets ; pt = particules [x,phase] ; sym, part = motifs. Actions (v4.4.5) : voir PG_VA plus bas.
const PG_V={"dw":32,"dh":33,"d":[[[1,18,93],[0,67,93]],[[1,18,92],[0,67,92]],[[1,18,93],[0,67,93]],[[1,18,93],[0,67,93]],[[1,18,92],[0,67,92]],[[1,18,93],[0,67,93]],[[3,16,86],[2,72,86]],[[3,16,85],[2,72,85]],[[3,16,86],[2,72,86]],[[3,16,86],[2,72,86]],[[3,16,85],[2,72,85]],[[3,16,86],[2,72,86]],[[4,48,85],[5,48,90]],[[4,38,92],[5,32,91]],[[4,37,90],[5,35,89]],[[4,37,85],[4,45,88]],[[4,38,77],[4,62,86]],[[4,34,78],[4,56,87]]],"e":[[[-4,4],[3,4]],[[-4,4],[3,4]],[[-4,4],[3,4]],[[-4,4],[3,4]],[[-4,4],[3,4]],[[-4,4],[3,4]],[[1,4],[-3,4]],[[1,4],[-3,4]],[[1,4],[-3,4]],[[1,4],[-3,4]],[[1,4],[-3,4]],[[1,4],[-3,4]],[[3,4],[3,4]],[[-3,4],[-3,4]],[[1,4],[1,4]],[[3,4],[3,4]],[[0,4],[0,4]],[[0,4],[0,4]]],"o":[[0,0],[0,-1],[0,0],[0,0],[0,-1],[0,0],[0,0],[0,-1],[0,0],[0,0],[0,-1],[0,0],[-2,2],[-2,2],[-4,2],[-2,1],[-2,1],[-2,1]],"pt":[[[84,5],[24,0],[29,1],[77,2],[22,2],[63,3],[78,4],[75,3],[29,4],[29,1],[83,0],[46,2],[80,1],[23,4],[19,2],[29,5],[28,4],[40,3]],[[29,1],[48,4],[24,3],[74,4],[80,0],[57,1],[21,3],[38,0],[83,4],[82,2],[85,5],[77,4],[23,1],[43,2],[84,5],[78,4],[81,5],[36,2]],[[29,1],[33,4],[30,0],[43,2],[27,0],[66,4],[19,2],[78,3],[83,3],[33,4],[89,1],[42,3],[86,1],[82,0],[89,1],[30,1],[88,3],[37,2]],[[89,3],[82,5],[31,3],[40,2],[87,1],[65,5],[21,5],[25,2],[30,4],[83,5],[82,5],[58,5],[26,3],[41,4],[24,3],[27,0],[25,2],[76,3]],[[27,4],[52,3],[81,0],[39,2],[26,0],[22,0],[20,3],[70,1],[22,5],[33,5],[29,2],[62,2],[86,0],[83,3],[30,5],[33,0],[23,5],[43,1]],[[84,2],[82,2],[27,5],[33,3],[86,1],[65,4],[79,0],[78,5],[78,5],[59,4],[28,0],[38,1],[88,2],[56,3],[79,1],[58,2],[30,3],[25,0]],[[85,5],[59,4],[29,1],[40,5],[30,4],[30,4],[83,1],[43,1],[81,2],[52,3],[84,5],[73,4],[28,5],[51,1],[79,3],[29,0],[24,3],[84,2]],[[28,5],[33,1],[87,5],[25,2],[26,2],[24,0],[83,1],[76,1],[20,1],[79,4],[29,1],[50,3],[24,3],[23,5],[79,2],[78,1],[30,1],[49,2]],[[88,1],[29,3],[87,4],[80,5],[88,5],[22,0],[83,2],[79,0],[27,4],[40,5],[87,1],[84,4],[81,4],[83,1],[87,5],[35,5],[88,5],[77,4]],[[29,1],[72,4],[79,3],[31,0],[24,5],[22,2],[25,4],[26,2],[84,4],[80,4],[89,0],[84,4],[23,5],[72,1],[88,1],[29,5],[84,1],[55,1]]],"sym":[[".....#.....","..#..#..#..","...#.#.#...","....###....",".#...#...#.","###########",".#...#...#.","....###....","...#.#.#...","..#..#..#..",".....#....."],["......###..",".....###...","....###....","...###.....","..#######..",".....###...","....###....","...##......","..##.......","..#........","..........."],[".....#.....","....##.....","....###....","..#.####...","..#####.#..",".######.##.",".###.#####.",".##...####.",".##....###.","..##..###..","...#####..."],[".....#.....","....###....","...##.##...","..##...##..",".##..#..##.","##..###..##",".##..#..##.","..##...##..","...##.##...","....###....",".....#....."],["...#####...","..#######..",".#########.",".#..###..#.",".#..###..#.",".####.####.","..###.###..","...#####...","...#.#.#...","...#.#.#...","..........."],[".....#.....",".##..#..##.",".###.#.###.","..###.###..","....###....",".##..#..##.",".###.#.###.","..###.###..","....###....",".....#.....",".....#....."],[".....#.....",".....#.....","....###....","....###....","###########","..#######..","...#####...","..###.###..","..##...##..",".##.....##.","..........."],[".....#.....","....###....","...#####...","..##.#.##..",".##..#..##.","..##.#.##..","...#####...","....###....",".....#.....","...........","..........."],["#.........#","##.......##",".##.....##.",".#########.",".#########.",".#..###..#.",".##.###.##.","..#######..","...#.#.#...","....###....","..........."],[".....#.....",".#...#...#.","..#.....#..","....###....","...#####...","##.#####.##","...#####...","....###....","..#.....#..",".#...#...#.",".....#....."]],"part":[[".#.","###",".#."],["..#",".#.","###",".#.","#.."],[".#.",".##","###",".#."],[".#.","###","###",".#."],["##","##",".#"],[".##","###","##."],["..#..","..#..","#####","..#..","..#.."],[".#.","###","###",".#."],["#..","##.",".##","..#"],[".#.","###",".#."]]};
// emblème, gemme et particules : pixels posés un à un, cernés si bord
function pgStamp(P,motif,x,y,col,bord,w,h){const cw=w||PG_M.cw,ch=h||PG_M.ch,pts=[],S=new Set();motif.forEach((l,j)=>{for(let i=0;i<l.length;i++)if(l[i]==='#'){pts.push([x+i,y+j]);S.add(x+i+','+(y+j))}});
 const put=(X,Y,c)=>{if(X>=0&&X<cw&&Y>=0&&Y<ch){const n=(Y*cw+X)*4;P[n]=c[0];P[n+1]=c[1];P[n+2]=c[2];P[n+3]=255}};
 if(bord)for(const[X,Y]of pts)for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])if(!S.has(X+a+','+(Y+b)))put(X+a,Y+b,bord);
 for(const[X,Y]of pts)put(X,Y,col)}
const pgLight=(c,t)=>c.map((v,n)=>Math.floor(v+(255-v)*t));
// liseré lumineux au bas et sur les côtés de la cape (zone 2 de la planche D, image en sx,my)
function vHem(P,D,sx,my,cw,ch,g,ys,off,skip){const al=new Uint8Array(cw*ch),Z=D.data,W=D.width,hi=g[0]===70?[130,20,28]:pgLight(g,.55);for(let n=0;n<cw*ch;n++)al[n]=P[n*4+3]>0?1:0;
 const cape=(X,Y)=>{if(X<0||X>=cw||Y<0||Y>=ch)return false;const n=((my+Y)*W+sx+X)*4;return Z[n+3]>127&&Math.round(Z[n]/40)===2};
 for(let y=1;y<ch-1;y++)for(let X=1;X<cw-1;X++){const n=y*cw+X;if(!al[n]||!al[n-1]||!al[n+1]||!al[n-cw]||!al[n+cw]||!cape(X,y))continue;
  const bas=!cape(X,y+3),cote=y>=ys&&(!cape(X-2,y)||!cape(X+2,y));if(!bas&&!cote)continue;if(skip&&skip(X,y))continue;
  const q=(X+off+y)%4===0?hi:g;P[n*4]=q[0];P[n*4+1]=q[1];P[n*4+2]=q[2]}}
// image k (0-17) : corps recoloré, dagues et poings ; armure légendaire : épaulières, liseré de cape, emblème au dos, gemme au col
// v4.4.6 : Voleuse (perso_v_f_corps.png, mêmes lignes que perso_v_corps.png) ; position de ses dagues. Dagues, épaulières et effets : ceux du Voleur.
const PG_VF={d:[[[1,25,82],[0,62,82]],[[1,26,81],[0,62,81]],[[1,25,82],[0,62,82]],[[1,25,82],[0,62,82]],[[1,26,81],[0,62,81]],[[1,25,82],[0,62,82]],[[3,24,75],[2,66,75]],[[3,24,74],[2,65,74]],[[3,24,75],[2,66,75]],[[3,24,75],[2,66,75]],[[3,24,74],[2,65,74]],[[3,24,75],[2,66,75]],[[4,52,74],[5,53,79]],[[4,52,74],[5,57,73]],[[4,52,74],[5,54,73]],[[4,52,74],[4,46,77]],[[4,60,68],[4,40,77]],[[4,60,68],[4,42,77]]]};
// v4.4.8 : Assassin homme (perso_as_corps.png, mêmes lignes que perso_v_corps.png ; zone 4 = masque, à la couleur du palier). Sans cape.
// Réutilise les fonctions du Voleur (paramètre as) : dagues, épaulières et aura.
// v4.5.0 : Assassine (perso_as_f_corps.png, mêmes lignes) ; position de ses dagues. v4.5.1 : actions (perso_as_f_act.png, perso_as_f_actp.png ; PG_ASFA, mêmes numéros que PG_ASA).
const PG_ASF={d:[[[1,21,90],[0,65,90]],[[1,22,89],[0,65,89]],[[1,21,90],[0,65,90]],[[1,21,90],[0,65,90]],[[1,22,89],[0,65,89]],[[1,21,90],[0,65,90]],[[3,22,80],[2,66,80]],[[3,22,81],[2,67,81]],[[3,22,80],[2,66,80]],[[3,22,80],[2,66,80]],[[3,22,81],[2,67,81]],[[3,22,80],[2,66,80]],[[4,37,84],[5,58,87]],[[4,48,83],[5,52,87]],[[4,67,81],[5,36,87]],[[4,69,82],[5,33,88]],[[4,63,83],[5,40,88]],[[4,40,84],[5,56,86]]]};
// v4.4.9 : actions. perso_as_act.png (10 corps) et perso_as_actp.png, même format que le Voleur ; PG_ASA = ses 24 poses (mêmes numéros).
// 0-1 garde, 3-4-5 fente (4) puis coup droit, 7-6 coup remontant, 8-9 rafale, 10-14 marteau, 15-16 fouille, 2 et 17-23 victoire.
const PG_ASA=[{"b":0,"f":0,"dx":19,"dy":32,"d":[[0,76,97,0],[1,103,97,0]]},{"b":1,"f":1,"dx":19,"dy":32,"d":[[0,76,97,0],[1,103,97,0]]},{"b":2,"f":2,"dx":22,"dy":27,"d":[[1,79,112,0]],"s":[2,118,95]},{"b":1,"f":1,"dx":19,"dy":32,"d":[[0,76,97,0],[1,103,97,0]]},{"b":4,"f":4,"dx":29,"dy":32,"d":[[3,74,96,1],[7,127,97,0]]},{"b":5,"f":5,"dx":18,"dy":32,"d":[[0,70,102,0],[7,124,96,0]]},{"b":6,"f":6,"dx":18,"dy":32,"d":[[0,71,102,0],[8,116,78,0]]},{"b":3,"f":3,"dx":20,"dy":33,"d":[[0,73,103,0],[9,119,112,0]]},{"b":5,"f":5,"dx":18,"dy":32,"d":[[0,70,102,0],[7,124,96,0]]},{"b":7,"f":7,"dx":18,"dy":32,"d":[[0,70,102,0],[6,122,86,0]]},{"b":7,"f":7,"dx":18,"dy":32,"d":[],"h":[12,115,60,0]},{"b":6,"f":6,"dx":18,"dy":32,"d":[],"h":[8,103,52,0]},{"b":5,"f":5,"dx":18,"dy":32,"d":[],"h":[10,118,74,0]},{"b":3,"f":3,"dx":20,"dy":33,"d":[],"h":[11,113,106,0]},{"b":2,"f":2,"dx":22,"dy":27,"d":[],"h":[10,73,90,0]},{"b":8,"f":8,"dx":19,"dy":42,"d":[[0,76,108,0],[1,103,108,0]]},{"b":9,"f":9,"dx":19,"dy":43,"d":[[0,76,109,0],[1,103,109,0]]},{"b":2,"f":2,"dx":22,"dy":27,"d":[[1,79,112,0]],"s":[10,118,86]},{"b":2,"f":2,"dx":22,"dy":27,"d":[[1,79,112,0]],"s":[11,118,79]},{"b":2,"f":2,"dx":22,"dy":27,"d":[[1,79,112,0]],"s":[12,118,75]},{"b":2,"f":2,"dx":22,"dy":27,"d":[[1,79,112,0]],"s":[13,118,75]},{"b":2,"f":2,"dx":22,"dy":27,"d":[[1,79,112,0]],"s":[14,118,79]},{"b":2,"f":2,"dx":22,"dy":27,"d":[[1,79,112,0]],"s":[15,118,86]},{"b":2,"f":2,"dx":22,"dy":27,"d":[[1,79,112,0]],"s":[16,118,93]}];
const PG_AS={d:[[[1,19,90],[0,67,90]],[[1,20,89],[0,67,89]],[[1,19,90],[0,67,90]],[[1,19,90],[0,67,90]],[[1,20,89],[0,67,89]],[[1,19,90],[0,67,90]],[[3,20,80],[2,68,80]],[[3,20,81],[2,69,81]],[[3,20,80],[2,68,80]],[[3,20,80],[2,68,80]],[[3,20,81],[2,69,81]],[[3,20,80],[2,68,80]],[[4,36,84],[5,59,87]],[[4,48,83],[5,52,87]],[[4,69,81],[5,35,87]],[[4,69,82],[5,33,88]],[[4,65,83],[5,39,88]],[[4,39,84],[5,57,86]]]};
function vFrame(k,eq,id,coif,hair,fem,as){const{cw,ch}=PG_M,view=k/6|0,cf=Math.max(0,Math.min(4,coif|0)),av=pgVar(eq.a,id),bv=pgVar(eq.b,id),wv=pgVar(eq.w,id),D=as?(fem?PG.asfd:PG.asd):fem?PG.vfd:PG.vd,V=as?(fem?PG_ASF.d:PG_AS.d):PG_V.d,sx=k*cw,[dx0,dy0]=PG_V.o[k],ML=PG.img.m_leg,E=!as&&PG_V.e?PG_V.e[k]:null,mx=E?Math.round((E[0][0]+E[1][0])/2):0,my=E?Math.round((E[0][1]+E[1][1])/2):0,dx=dx0+mx,dy=dy0+my,
  c=pgCv(cw,ch),x=c.getContext('2d'),mg=av>10&&!as&&ML,body=pgPaint(D,sx,cf*2*ch,sx,(cf*2+1)*ch,cw,ch,av,bv,hair,1.5,as),
  dag=i=>{const[col,px,py]=V[k][i];x.drawImage(PG.img.v_dague,col*PG_V.dw,wv*PG_V.dh,PG_V.dw,PG_V.dh,px,py,PG_V.dw,PG_V.dh)},
  fist=()=>x.drawImage(pgPaint(D,sx,10*ch,sx,11*ch,cw,ch,av,bv,hair,1.5),0,0);
 if(mg){if(av===19){const t=pgCv(cw,ch),u=t.getContext('2d');mCell(u,ML,k,24);const i0=u.getImageData(0,0,cw,ch),Q=i0.data;for(let n=0;n<Q.length;n+=4){if(!Q[n+3])continue;if(Q[n]>140&&Q[n+1]>100){Q[n]=255;Q[n+1]=60;Q[n+2]=30}}u.putImageData(i0,0,0);x.drawImage(t,0,0)}else mCell(x,ML,k,3*(av-11))}
 if(view===0){x.drawImage(body,0,0);dag(0);dag(1);fist()}else if(view===1){dag(0);dag(1);x.drawImage(body,0,0)}else{dag(0);x.drawImage(body,0,0);dag(1);fist()}
 if(av<11)return c;
 const th=av-10,g=av===19?[70,8,14]:PG.dep.THP[th-1].g,ep=(j,X,Y)=>{const q=E?E[j===4?0:j&1]:null;x.drawImage(PG.img.v_epaul,j*32,(th-1)*32,32,32,X-24+dx+(q?q[0]-mx:0),Y-16+dy+(q?q[1]-my:0),32,32)};
 if(mg){if(av===19){const t=pgCv(cw,ch),u=t.getContext('2d');mCell(u,ML,k,3*(av-11)+2);const i0=u.getImageData(0,0,cw,ch),Q=i0.data;for(let n=0;n<Q.length;n+=4){if(!Q[n+3])continue;Q[n]*=.3;Q[n+1]*=.26;Q[n+2]*=.28}u.putImageData(i0,0,0);x.drawImage(t,0,0)}else mCell(x,ML,k,3*(av-11)+2)}else if(view===2)ep(4,62,as?74:63);else{ep(view*2,as?(fem?49:47):45,as?73:62);ep(view*2+1,as?(fem?79:81):83,as?73:62)}
 // Assassin : pas de cape, donc ni liseré ni emblème
 if(as)return c;
 const im=x.getImageData(0,0,cw,ch),P=im.data;
 vHem(P,D,sx,(cf*2+1)*ch,cw,ch,g,60+dy,8,view===0?(X,y)=>X>=42+dx&&X<71+dx&&y>=64+dy:null);
 if(view===1)pgStamp(P,PG_V.sym[th-1],51+dx,76+dy,pgLight(g,.25),[40,16,56]);
 else if(view===0)pgStamp(P,['.#.','###','.#.'],55+dx,57+dy+(E?7:0),pgLight(g,.3),[40,16,56]);
 x.putImageData(im,0,0);return c}
// aura en pointillés et particules (opaques : le jeu coupe la transparence)
function vAura(c,k,eq,id,act,st){const av=pgVar(eq.a,id);if(av<11)return c;const cw=c.width,ch=c.height,off=act?0:8,ox=act?24:0,oy=act?130:114,th=av-10,g=PG.dep.THP[th-1].g,x=c.getContext('2d'),im=x.getImageData(0,0,cw,ch),P=im.data,al=new Uint8Array(cw*ch),ph=k%6,hi=th===9?[255,110,70]:pgLight(g,.55);
 for(let n=0;n<cw*ch;n++)al[n]=P[n*4+3]>0?1:0;
 const on=(X,Y)=>X>=0&&X<cw&&Y>=0&&Y<ch&&al[Y*cw+X],R1=[[1,0],[-1,0],[0,1],[0,-1]],R2=[[2,0],[-2,0],[0,2],[0,-2],[1,1],[1,-1],[-1,1],[-1,-1]];
const nz=(X,y,p)=>{X+=Math.sin(y*.22+p*1.5)*3;const a=Math.sin(X*.42+p*1.4)*.5+.5,b=Math.sin(X*.23-p*1.0)*.5+.5,c=Math.sin(y*.3+p*1.6)*.5+.5;return Math.min(1,a*b*1.4+c*.2)};
 if(st&&th===9){const dv=new Int16Array(cw*ch).fill(99),dh=new Int16Array(cw*ch).fill(99);for(let X=0;X<cw;X++){let last=-99;for(let y=ch-1;y>=0;y--){if(al[y*cw+X])last=y;else if(last>=0)dv[y*cw+X]=last-y}}
  for(let y=0;y<ch;y++){let l=-99,r=99;const L=new Int16Array(cw);for(let X=0;X<cw;X++){if(al[y*cw+X])l=X;L[X]=l>=0?X-l:99}for(let X=cw-1;X>=0;X--){if(al[y*cw+X])r=X;dh[y*cw+X]=Math.min(L[X],r<99?r-X:99)}}
  for(let y=0;y<ch;y++)for(let X=0;X<cw;X++){const n0=y*cw+X;if(al[n0])continue;const v=nz(X,y,ph),lv=2+9*v*v+2*v,lh=1+4*v,tv=dv[n0]/lv,th2=dh[n0]/lh,t=Math.min(tv,th2);if(t>1)continue;const c=t<.5?[16,2,8]:t<.8?[105,8,16]:[225,36,26];P[n0*4]=c[0];P[n0*4+1]=c[1];P[n0*4+2]=c[2];P[n0*4+3]=255}}
 for(let y=0;y<ch;y++)for(let X=0;X<cw;X++){if(al[y*cw+X]||(st&&th!==10))continue;let q=null;if(R1.some(([a,b])=>on(X+a,y+b)))q=g;else if(st&&R2.some(([a,b])=>on(X+a,y+b)))q=((X+y+ph)%3===0)?hi:g;else if((X+off+y*2+ph)%4===0&&R2.some(([a,b])=>on(X+a,y+b)))q=hi;
  if(q){const n=(y*cw+X)*4;P[n]=q[0];P[n+1]=q[1];P[n+2]=q[2];P[n+3]=255}}
 PG_V.pt[th-1].concat(st?PG_V.pt[th-1].map(([q,y0])=>[(q*7+23)%90+8,y0+5]):[]).forEach(([q,y0],n)=>{const px=q+ox,py=oy-((n*11+(ph+y0)*14)%96);for(let y=Math.max(0,py-1);y<Math.min(ch,py+6);y++)for(let X=Math.max(0,px-1);X<px+6;X++)if(P[(y*cw+X)*4+3])return;
  pgStamp(P,PG_V.part[th-1],px,py,pgLight(g,n%3?.2:.7),null,cw,ch)});
 x.putImageData(im,0,0);return c}
function vSheet(id,eq,coif,hair,fem,as){const{cw,ch}=PG_M,cv=pgCv(cw*PG_SLOT.length,ch),cx=cv.getContext('2d'),done={};
 PG_SLOT.forEach((k,i)=>cx.drawImage(done[k]||(done[k]=vAura(vFrame(k,eq,id,coif,hair,fem,as),k,eq,id,0,!as)),i*cw,0));return cv}
// cavalier provisoire : buste d'attente coupé à la taille (la cape continue sur la croupe), jambes en armure du Guerrier, dagues entières
function vRideSheet(eq,id,coif,hair,fem,as){const{cw,ch}=PG_M,Y=PG_A.w*4,av=pgVar(eq.a,id),bv=pgVar(eq.b,id),cf=Math.max(0,Math.min(4,coif|0)),S=as?(fem?PG.asfd:PG.asd):fem?PG.vfd:PG.vd,Z=S.data,W=S.width,cv=pgCv(cw*PG_SLOT.length,ch),cx=cv.getContext('2d');
 // 0 face, 1 profil, 2 dos : image d'attente, décalage vertical
 const views=[[2,-1],[12,-1],[8,-1]].map(([k,dy],v)=>{const top=vFrame(k,eq,id,cf,hair,fem,as),t=top.getContext('2d'),im=t.getImageData(0,0,cw,ch),P=im.data;
  for(let y=93;y<ch;y++)for(let x=0;x<cw;x++){const n=(((cf*2+1)*ch+y)*W+k*cw+x)*4,fin=104+Math.round(2.6*Math.sin(x*.52));const zc=Z[n+3]>127?Math.round(Z[n]/40):-1;if(as?y>=99:fem?zc!==3&&(y>fin||zc!==2):(y>fin||zc!==2))P[(y*cw+x)*4+3]=0}
  t.putImageData(im,0,0);
  const wv=pgVar(eq.w,id),dag=i=>{const[col,px,py]=(as?(fem?PG_ASF.d:PG_AS.d):PG_V.d)[k][i];t.drawImage(PG.img.v_dague,col*PG_V.dw,wv*PG_V.dh,PG_V.dw,PG_V.dh,px,py,PG_V.dw,PG_V.dh)};
  if(v===0){dag(0);dag(1)}else if(v===2){t.globalCompositeOperation='destination-over';dag(0);dag(1);t.globalCompositeOperation='source-over'}else dag(1);
  const ix=v*cw,lg=pgPaint(fem?PG.fa:PG.a,ix,Y,ix,Y+128,cw,ch,av,bv,null),o=pgCv(cw,ch),x=o.getContext('2d');if(!av){const g=lg.getContext('2d'),L=g.getImageData(0,0,cw,ch),Q=L.data;for(let n=0;n<Q.length;n+=4){Q[n]*=.42;Q[n+1]*=.36;Q[n+2]*=.44}g.putImageData(L,0,0)}(v===1?[top,lg]:[lg,top]).forEach(c=>x.drawImage(c,0,c===top?dy:0));return vAura(o,k,eq,id,0,!as)});
 PG_SLOT.forEach((k,i)=>cx.drawImage(views[i>=23?1:[3,4,5,8,19,20,21,22].includes(i)?2:0],i*cw,0));return cv}
// v4.4.5 : actions du Voleur. perso_v_act.png (cases 160x160, 11 corps) : lignes 2c image et 2c+1 zones (coiffure c 0-4).
// perso_v_actp.png : poings (ligne 0 images, ligne 1 zones). perso_v_actd.png : dagues tournées, une ligne par variante.
// PG_VA : w,h = case de dague ; k = décalage par colonne ; p = poses [b corps, f poings, dx,dy tête, d dagues [colonne,x,y,derrière],
// h marteau du Guerrier [colonne,x,y,derrière], s dague lancée]. Poses 0-16 comme le Guerrier ; 2 et 17-23 : victoire (dague qui tournoie).
const PG_VA={"w":38,"h":38,"k":[[-19,-9],[-10,-8],[-19,-13],[-25,-14],[-11,-14],[-24,-14],[-11,-14],[-11,-12],[-9,-20],[-9,-9],[-16,-15],[-13,-19],[-14,-16],[-19,-13],[-14,-14],[-13,-19],[-15,-14]],"p":[{"b":0,"f":0,"e":[87,68],"dx":26,"dy":21,"d":[[11,77,122,0],[10,100,116,0]]},{"b":1,"f":1,"e":[83,69],"dx":24,"dy":21,"d":[[12,57,110,0],[10,99,110,0]]},{"b":2,"f":2,"e":[93,64],"dx":26,"dy":21,"d":[[11,85,104,0]],"s":[2,122,66]},{"b":3,"f":3,"e":[95,66],"dx":33,"dy":21,"d":[[12,82,118,1],[4,127,90,0]]},{"b":4,"f":4,"e":[91,65],"dx":26,"dy":21,"d":[[8,98,106,0]]},{"b":5,"f":5,"e":[90,64],"dx":28,"dy":23,"d":[[12,77,115,0],[10,118,117,0]]},{"b":5,"f":5,"e":[90,64],"dx":28,"dy":23,"d":[[12,77,115,0],[2,123,106,0]]},{"b":8,"f":6,"e":[87,73],"dx":26,"dy":26,"d":[[11,77,127,0],[10,100,121,0]]},{"b":5,"f":5,"e":[90,64],"dx":28,"dy":23,"d":[[11,88,120,0],[4,115,104,0]]},{"b":5,"f":5,"e":[90,64],"dx":28,"dy":23,"d":[[14,78,93,0],[10,118,117,0]]},{"b":2,"f":7,"e":[93,64],"dx":26,"dy":21,"d":[],"h":[8,92,49,1]},{"b":2,"f":7,"e":[93,64],"dx":26,"dy":21,"d":[],"h":[9,84,49,1]},{"b":3,"f":8,"e":[95,66],"dx":33,"dy":21,"d":[],"h":[10,111,68,0]},{"b":3,"f":8,"e":[95,66],"dx":33,"dy":21,"d":[],"h":[11,112,87,0]},{"b":2,"f":7,"e":[93,64],"dx":26,"dy":21,"d":[],"h":[12,97,50,0]},{"b":8,"f":6,"e":[87,73],"dx":26,"dy":26,"d":[[11,77,127,0],[10,100,121,0]]},{"b":8,"f":6,"e":[87,73],"dx":26,"dy":26,"d":[[12,66,122,0],[9,95,114,0]]},{"b":2,"f":2,"e":[93,64],"dx":26,"dy":21,"d":[[11,85,104,0]],"s":[10,122,57]},{"b":2,"f":2,"e":[93,64],"dx":26,"dy":21,"d":[[11,85,104,0]],"s":[11,122,50]},{"b":2,"f":2,"e":[93,64],"dx":26,"dy":21,"d":[[11,85,104,0]],"s":[12,122,46]},{"b":2,"f":2,"e":[93,64],"dx":26,"dy":21,"d":[[11,85,104,0]],"s":[13,122,46]},{"b":2,"f":2,"e":[93,64],"dx":26,"dy":21,"d":[[11,85,104,0]],"s":[14,122,50]},{"b":2,"f":2,"e":[93,64],"dx":26,"dy":21,"d":[[11,85,104,0]],"s":[15,122,57]},{"b":2,"f":2,"e":[93,64],"dx":26,"dy":21,"d":[[11,85,104,0]],"s":[16,122,64]}]};
// v4.4.7 : Voleuse. perso_v_f_act.png et perso_v_f_actp.png (mêmes lignes et colonnes) ; mêmes poses et mêmes dagues que le Voleur, positions propres.
const PG_VFA=[{"b":0,"f":0,"dx":15,"dy":33,"d":[[0,64,92,0],[1,93,90,0]]},{"b":1,"f":1,"dx":12,"dy":33,"d":[[0,60,92,0],[1,89,91,0]]},{"b":2,"f":2,"dx":18,"dy":20,"d":[[1,82,95,0]],"s":[2,122,87]},{"b":3,"f":3,"dx":6,"dy":33,"d":[[3,40,77,0],[4,92,90,0]]},{"b":4,"f":4,"dx":25,"dy":30,"d":[[5,66,79,1],[6,127,85,0]]},{"b":5,"f":5,"dx":23,"dy":30,"d":[[5,65,79,0],[7,125,85,0]]},{"b":5,"f":5,"dx":23,"dy":30,"d":[[5,65,79,0],[8,125,85,0]]},{"b":6,"f":6,"dx":15,"dy":42,"d":[[0,64,101,0],[9,93,99,0]]},{"b":5,"f":5,"dx":23,"dy":30,"d":[[5,65,79,0],[7,125,85,0]]},{"b":5,"f":5,"dx":23,"dy":30,"d":[[5,65,79,0],[8,125,85,0]]},{"b":7,"f":7,"dx":2,"dy":29,"d":[],"h":[8,28,55,1]},{"b":3,"f":8,"dx":6,"dy":33,"d":[],"h":[9,20,49,1]},{"b":5,"f":9,"dx":23,"dy":30,"d":[],"h":[10,119,62,0]},{"b":8,"f":10,"dx":13,"dy":28,"d":[],"h":[11,106,80,0]},{"b":2,"f":11,"dx":18,"dy":20,"d":[],"h":[12,95,66,0]},{"b":9,"f":12,"dx":15,"dy":44,"d":[[0,64,103,0],[9,94,100,0]]},{"b":10,"f":13,"dx":15,"dy":45,"d":[[0,64,104,0],[9,94,102,0]]},{"b":2,"f":2,"dx":18,"dy":20,"d":[[1,82,95,0]],"s":[10,122,78]},{"b":2,"f":2,"dx":18,"dy":20,"d":[[1,82,95,0]],"s":[11,122,71]},{"b":2,"f":2,"dx":18,"dy":20,"d":[[1,82,95,0]],"s":[12,122,67]},{"b":2,"f":2,"dx":18,"dy":20,"d":[[1,82,95,0]],"s":[13,122,67]},{"b":2,"f":2,"dx":18,"dy":20,"d":[[1,82,95,0]],"s":[14,122,71]},{"b":2,"f":2,"dx":18,"dy":20,"d":[[1,82,95,0]],"s":[15,122,78]},{"b":2,"f":2,"dx":18,"dy":20,"d":[[1,82,95,0]],"s":[16,122,85]}];
// texture d'actions en 2 rangées de 12 cases (1920x320) pour rester loin de la taille maximale des téléphones
const PG_VCOLS=12;
const PG_VSPIN=[2,17,18,19,20,21,22,23];
const PG_ASFA=[{"b":0,"f":0,"dx":19,"dy":32,"d":[[0,76,97,0],[1,102,97,0]]},{"b":1,"f":1,"dx":19,"dy":32,"d":[[0,76,97,0],[1,102,97,0]]},{"b":2,"f":2,"dx":22,"dy":27,"d":[[1,79,112,0]],"s":[2,118,95]},{"b":1,"f":1,"dx":19,"dy":32,"d":[[0,76,97,0],[1,102,97,0]]},{"b":4,"f":4,"dx":29,"dy":32,"d":[[3,74,96,1],[7,127,97,0]]},{"b":5,"f":5,"dx":18,"dy":32,"d":[[0,70,102,0],[7,124,96,0]]},{"b":6,"f":6,"dx":18,"dy":32,"d":[[0,71,102,0],[8,116,78,0]]},{"b":3,"f":3,"dx":20,"dy":33,"d":[[0,73,103,0],[9,119,112,0]]},{"b":5,"f":5,"dx":18,"dy":32,"d":[[0,70,102,0],[7,124,96,0]]},{"b":7,"f":7,"dx":18,"dy":32,"d":[[0,70,102,0],[6,122,86,0]]},{"b":7,"f":7,"dx":18,"dy":32,"d":[],"h":[12,115,60,0]},{"b":6,"f":6,"dx":18,"dy":32,"d":[],"h":[8,103,52,0]},{"b":5,"f":5,"dx":18,"dy":32,"d":[],"h":[10,118,74,0]},{"b":3,"f":3,"dx":20,"dy":33,"d":[],"h":[11,113,106,0]},{"b":2,"f":2,"dx":22,"dy":27,"d":[],"h":[10,73,90,0]},{"b":8,"f":8,"dx":19,"dy":42,"d":[[0,76,108,0],[1,102,108,0]]},{"b":9,"f":9,"dx":19,"dy":43,"d":[[0,76,109,0],[1,102,109,0]]},{"b":2,"f":2,"dx":22,"dy":27,"d":[[1,79,112,0]],"s":[10,118,86]},{"b":2,"f":2,"dx":22,"dy":27,"d":[[1,79,112,0]],"s":[11,118,79]},{"b":2,"f":2,"dx":22,"dy":27,"d":[[1,79,112,0]],"s":[12,118,75]},{"b":2,"f":2,"dx":22,"dy":27,"d":[[1,79,112,0]],"s":[13,118,75]},{"b":2,"f":2,"dx":22,"dy":27,"d":[[1,79,112,0]],"s":[14,118,79]},{"b":2,"f":2,"dx":22,"dy":27,"d":[[1,79,112,0]],"s":[15,118,86]},{"b":2,"f":2,"dx":22,"dy":27,"d":[[1,79,112,0]],"s":[16,118,93]}];
function vLegA(x,av,row,ox,oy,pc){const I=PG.img.m_leg;if(av!==19){x.drawImage(I,12*112,row*128,112,128,ox,oy,112,128);return}
 const t=pgCv(160,160),u=t.getContext('2d');u.drawImage(I,12*112,row*128,112,128,ox,oy,112,128);const im=u.getImageData(0,0,160,160),Q=im.data;
 for(let n=0;n<Q.length;n+=4){if(!Q[n+3])continue;if(pc){Q[n]*=.3;Q[n+1]*=.26;Q[n+2]*=.28}else if(Q[n]>140&&Q[n+1]>100){Q[n]=255;Q[n+1]=60;Q[n+2]=30}}
 u.putImageData(im,0,0);x.drawImage(t,0,0)}
function vActSheet(eq,id,coif,hair,fem,as){const A=160,cf=Math.max(0,Math.min(4,coif|0)),av=pgVar(eq.a,id),bv=pgVar(eq.b,id),wv=pgVar(eq.w,id),L=as?(fem?PG_ASFA:PG_ASA):PG_VA.p,cv=pgCv(A*PG_VCOLS,A*Math.ceil(L.length/PG_VCOLS)),cx=cv.getContext('2d'),B=as?(fem?PG.asfac:PG.asac):fem?PG.vfac:PG.vac,F=as?(fem?PG.asfap:PG.asap):PG.vap,body={},fist={};
 L.forEach((q,k)=>{const c=pgCv(A,A),x=c.getContext('2d'),sx=q.b*A,my=(cf*2+1)*A,
  dag=([col,px,py])=>{const[ox,oy]=PG_VA.k[col];x.drawImage(PG.img.v_actd,col*PG_VA.w,wv*PG_VA.h,PG_VA.w,PG_VA.h,px+ox,py+oy,PG_VA.w,PG_VA.h)},
  ham=()=>{const[u,px,py]=q.h,e=PG_A.l[0];x.drawImage(PG.img.act_epee,(u%e.c)*e.w,(u/e.c|0)*e.h,e.w,e.h,px,py,e.w,e.h)},der=q.d.filter(d=>d[3]),dev=q.d.filter(d=>!d[3]);
  const mv=av>10&&!as&&PG.img.m_leg&&q.e;if(mv)vLegA(x,av,3*(av-11),q.e[0]-65,q.e[1]-49,0);
  der.forEach(dag);if(q.h&&q.h[3])ham();
  x.drawImage(body[q.b]||(body[q.b]=pgPaint(B,sx,cf*2*A,sx,my,A,A,av,bv,hair,1.5,as)),0,0);
  dev.forEach(dag);if(q.h&&!q.h[3])ham();
  x.drawImage(fist[q.f]||(fist[q.f]=pgPaint(F,q.f*A,0,q.f*A,A,A,A,av,bv,hair,1.5)),0,0);
  if(mv)vLegA(x,av,3*(av-11)+2,q.e[0]-65,q.e[1]-49,1);
  if(q.s)dag(q.s);
  if(av>10){const th=av-10,g=av===19&&mv?[70,8,14]:PG.dep.THP[th-1].g;if(!mv)x.drawImage(PG.img.v_epaul,4*32,(th-1)*32,32,32,62+q.dx-16,63+q.dy-16,32,32);
   if(!as){const im=x.getImageData(0,0,A,A);vHem(im.data,B,sx,my,A,A,g,60+q.dy,0,null);x.putImageData(im,0,0)}}
  cx.drawImage(vAura(c,k,eq,id,1,!as),k%PG_VCOLS*A,(k/PG_VCOLS|0)*A)});
 return cv}
// gl.js (portée privée) fournit PG.dep={WPM,PXHR,thFor,THP}
// thèmes dans l'ordre de THP : [métal sombre, métal clair, cape sombre, cape claire] (null : cape démoniaque)
const PG_TH=[[[52,96,142],[232,250,255],[30,70,120],[96,160,214]],[[14,16,44],[104,108,170],[14,16,50],[48,52,116]],[[28,12,8],[142,92,70],[72,22,8],[190,72,18]],[[40,14,72],[214,164,252],[46,12,70],[140,66,190]],[[84,70,56],[246,236,208],[14,50,62],[50,140,156]],[[18,34,18],[142,184,122],[28,50,18],[78,118,44]],[[10,14,40],[100,118,176],[12,18,56],[42,58,128]],[[60,112,150],[240,255,255],[30,118,140],[130,218,230]],[[12,8,16],[118,100,116],null,null],[[96,52,8],[255,236,150],[110,66,18],[214,158,56]]];
// v4.4.1 : bvperso = liste des nouveaux designs cochés (classe + 0 homme / 1 femme) ; ancien réglage '1' = tous les prêts, '0' = aucun
const PG_PRETS=['Ch0','Ch1','G0','G1','Pa0','Pa1','V0','V1','As0','As1','M0','M1','R0','R1','Ne0','Ne1'];
const PG={sel:(()=>{try{const v=localStorage.getItem('bvperso');if(v==='1')return PG_PRETS.slice();const l=JSON.parse(v||'[]');return Array.isArray(l)?PG_PRETS.filter(k=>l.includes(k)):[]}catch(e){return[]}})(),ready:false,img:{},d:null};
PG.on=PG.sel.length>0;
// fichier d'une image : perso_g_<nom>.png, ou perso_f_<nom>.png pour les 4 planches propres à la Guerrière
const pgFile=k=>'perso_'+(/^(f|pa|v|as|m|ne|r|ch)_/.test(k)?k:'g_'+k)+'.png';
// pied à y=120 dans une case 112x128 ; 112 px du nouveau personnage = 66 px de l'ancien
const PG_FEET=120,PG_AX=56,PG_S=66/112;
// emplacement de PXF -> image source (0-5 face, 6-11 dos, 12-17 profil ; face 2 et dos 8 = pose d'attente)
const PG_SLOT=(()=>{const a=new Array(29).fill(2);[[0,1,2,3,4,5],[6,7,8,9,10,11],[12,13,14,15,16,17]].forEach((l,v)=>l.forEach((k,i)=>{a[[[1,2,15,16,17,18],[4,5,19,20,21,22],[23,24,25,26,27,28]][v][i]]=k}));a[3]=a[8]=8;return a})();
function pgLoad(){if(!PG.on||typeof document==='undefined'||typeof Image==='undefined')return;const N=[...(PG.sel.includes('G0')?['leg','epee_leg','bouclier_leg','ride17','ride_epee']:[]),'corps','epee','bouclier','epaul','act','act_epee','act_bouclier','act_epaul','f_corps','f_epaul','f_act','f_act_epaul','tetes','f_tetes','pa_corps','pa_tetes','pa_act','pa_f_corps','pa_f_tetes','pa_f_act','v_corps','v_f_corps','v_dague','v_epaul','v_act','v_actp','v_actd','v_f_act','v_f_actp','as_corps','as_act','as_actp','as_f_corps','as_f_act','as_f_actp',...(PG.sel.includes('M0')?['m_corps','m_leg','m_act','m_actleg']:[]),...((PG.sel.includes('V0')||PG.sel.includes('V1'))&&!PG.sel.includes('M0')?['m_leg']:[]),...(PG.sel.includes('M1')?['m_f_corps','m_f_leg','m_f_act','m_f_actleg']:[]),...(PG.sel.some(k=>k[0]==='M')?['m_baton','m_selle','m_actbaton']:[]),...(PG.sel.includes('Ne0')?['ne_corps','ne_leg','ne_act','ne_actleg']:[]),...(PG.sel.includes('Ne1')?['ne_f_corps','ne_f_leg','ne_f_act','ne_f_actleg']:[]),...(PG.sel.some(k=>k.startsWith('Ne'))?['ne_baton','ne_selle','ne_actbaton']:[]),...(PG.sel.includes('R0')?['r_corps','r_tetes','r_epaul','r_arc','r_mat','r_act','r_actarc','r_actmat']:[]),...(PG.sel.includes('R1')?['r_f_corps','r_f_tetes','r_f_epaul','r_f_arc','r_f_mat','r_f_act','r_f_actarc','r_f_actmat']:[]),...(PG.sel.includes('Ch1')?['ch_f_corps','ch_f_tetes','ch_f_masques','ch_f_actcorps','ch_f_actdevant','ch_f_actpoing','ch_f_actarc','ch_f_actoutil','ch_f_actfx','ch_f_acttetes',...(PG.sel.includes('Ch0')?[]:['ch_fx','ch_louve']),...(PG.sel.includes('Ch0')||PG.sel.includes('R0')?[]:['r_arc'])]:[]),...(PG.sel.includes('Ch0')?['ch_corps','ch_tetes','ch_masques','ch_fx','ch_louve','ch_actcorps','ch_actdevant','ch_actpoing','ch_actarc','ch_actoutil','ch_actfx','ch_acttetes',...(PG.sel.includes('R0')?[]:['r_arc'])]:[])]; /* planches du Mage et de la Mage : seulement s'ils sont cochés */ let n=0;
 for(const k of N){const im=new Image();im.onload=()=>{PG.img[k]=im;if(++n===N.length){try{const px=m=>{const c=pgCv(m.width,m.height),x=c.getContext('2d');x.drawImage(m,0,0);return x.getImageData(0,0,c.width,c.height)};PG.d=px(PG.img.corps);PG.a=px(PG.img.act);PG.fd=px(PG.img.f_corps);PG.fa=px(PG.img.f_act);PG.tg=px(PG.img.tetes);if(PG.img.r_tetes)PG.rt=px(PG.img.r_tetes);if(PG.img.ch_tetes)PG.cht=px(PG.img.ch_tetes);if(PG.img.ch_acttetes)PG.cha=px(PG.img.ch_acttetes);if(PG.img.ch_f_tetes)PG.chft=px(PG.img.ch_f_tetes);if(PG.img.ch_f_acttetes)PG.chaf=px(PG.img.ch_f_acttetes);if(PG.img.r_f_tetes)PG.rft=px(PG.img.r_f_tetes);PG.tf=px(PG.img.f_tetes);PG.pd=px(PG.img.pa_corps);PG.pt=px(PG.img.pa_tetes);PG.px=px(PG.img.pa_act);PG.pfd=px(PG.img.pa_f_corps);PG.pft=px(PG.img.pa_f_tetes);PG.pfx=px(PG.img.pa_f_act);PG.vd=px(PG.img.v_corps);PG.vfd=px(PG.img.v_f_corps);PG.vac=px(PG.img.v_act);PG.vap=px(PG.img.v_actp);PG.vfac=px(PG.img.v_f_act);PG.vfap=px(PG.img.v_f_actp);PG.asfd=px(PG.img.as_f_corps);PG.asfac=px(PG.img.as_f_act);PG.asfap=px(PG.img.as_f_actp);PG.asd=px(PG.img.as_corps);PG.asac=px(PG.img.as_act);PG.asap=px(PG.img.as_actp);if(PG.img.m_corps){PG.md=px(PG.img.m_corps);PG.mad=px(PG.img.m_act)}if(PG.img.ne_corps){PG.ned=px(PG.img.ne_corps);PG.nead=px(PG.img.ne_act)}if(PG.img.ne_f_corps){PG.nfd=px(PG.img.ne_f_corps);PG.nfad=px(PG.img.ne_f_act)}if(PG.img.m_f_corps){PG.mfd=px(PG.img.m_f_corps);PG.mfad=px(PG.img.m_f_act)}PG.ready=true}catch(e){}}};im.src=pgFile(k)}}
const pgCv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const pgUse=(cls,fem)=>PG.ready&&!!PG.dep&&PG.sel.includes(cls+(fem?1:0));
// variante d'une pièce selon son palier (0-14) ; à partir de 11, thème légendaire du jeu
const pgVar=(t,id)=>{t=Math.max(0,Math.min(14,t|0));return t<11?t:10+PG.dep.thFor(t,id)};
// v4.7.9 : palettes du Guerrier légendaire (lave rouge feu, laser noir et néon, démon noir), actives quand PG.gp=1
const PG_GTH={2:[[34,4,4],[205,48,28],[88,8,6],[225,42,20]],7:[[6,8,16],[40,48,68],[0,0,6],[14,22,40]],8:[[4,3,6],[46,40,56],[0,0,0],[34,6,10]]};
function pgPal(v){if(v>10){const q=(PG.gp&&PG_GTH[v-11])||PG_TH[v-11];return{lo:q[0],hi:q[1],c0:q[2],c1:q[3]}}const p=PG.dep.WPM[v-1],k=(c,f)=>c.map(a=>Math.floor(a*f));return{lo:k(p.d,.5),hi:p.l,c0:k(p.d,.6),c1:k(p.d,.9)}}
function pgHair(T,L){const R=85;if(L<R){const t=Math.max(0,L/R);return[36+(T[0]-36)*t,16+(T[1]-16)*t,44+(T[2]-44)*t]}const t=Math.min(.85,(L-R)/(255-R)*1.2);return[T[0]+(255-T[0])*t,T[1]+(248-T[1])*t,T[2]+(225-T[2])*t]}
// recolore un bloc d'une planche : image en (sx,sy), zones en (mx,my)
function pgPaint(D,sx,sy,mx,my,w,h,av,bv,hair,gn,mk){const S=D.data,W=D.width,out=new ImageData(w,h),O=out.data,A=av?pgPal(av):null,B=bv?pgPal(bv):null;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=((sy+y)*W+sx+x)*4,j=(y*w+x)*4,a=S[i+3];if(a<128)continue;let r=S[i],g=S[i+1],b=S[i+2];const m=Math.round(S[((my+y)*W+mx+x)*4]/40),L=.3*r+.59*g+.11*b,q=m===1?A:m===5?B:null;
  if(q){[r,g,b]=q.lo.map((v,n)=>v+(q.hi[n]-v)*Math.min(255,L*(gn||1))/255)}
  else if(m===2&&A){if(A.c0){const t=Math.max(0,Math.min(1,(r-55)/175));[r,g,b]=A.c0.map((v,n)=>v+(A.c1[n]-v)*t)}else{r*=.5;g*=.22;b*=.36}}
  else if(m===3&&hair){[r,g,b]=pgHair(hair,L)}
  else if(m===4&&mk&&A){const lo=A.c0||A.lo,hi=A.c1||A.hi,u=Math.max(0,Math.min(1,(L-30)/60)),f=.55+.75*u;[r,g,b]=lo.map((v,n)=>Math.min(255,(v+(hi[n]-v)*u)*f))}
  O[j]=r;O[j+1]=g;O[j+2]=b;O[j+3]=255}
 const c=pgCv(w,h);c.getContext('2d').putImageData(out,0,0);return c}
// cheveux à la couleur de l'aventurier (col) ; sans couleur : ancienne teinte tirée de l'id
const pgHairOf=(id,col)=>{const H=PG.dep.PXHR,hx=/^#[0-9a-f]{6}$/i.test(col||'')?col:H[(id*5+3)%H.length];return[1,3,5].map(i=>parseInt(hx.slice(i,i+2),16))};
// remplace la tête d'une image (f : 0-17 marche, 18-35 actions) par celle de la coiffure
function pgHead(c,f,coif,av,bv,hair,fem){if(!coif)return c;const T=fem?PG_T.f:PG_T.g,q=T.f[coif-1];if(!q)return c;const[x,y]=q[f],sx=(f%18)*T.w,sy=((coif-1)*2+(f/18|0))*2*T.h,cx=c.getContext('2d');
 cx.clearRect(x,y,T.w,T.h);cx.drawImage(pgPaint(fem?PG.tf:PG.tg,sx,sy,sx,sy+T.h,T.w,T.h,av,bv,hair),x,y);return c}
const pgBody=(k,av,bv,hair,fem,coif)=>{const{cw,ch}=PG_M;return pgHead(pgPaint(fem?PG.fd:PG.d,k*cw,0,k*cw,ch,cw,ch,av,bv,hair),k,coif,av,bv,hair,fem)};
// texture des poses de profil : bouclier, corps, arme, bras, épaulière
function pgActSheet(id,eq,fem,coif,col){const{w,n,l}=fem?PG_FA:PG_A,D=fem?PG.fa:PG.a,hair=pgHairOf(id,col),av=pgVar(eq.a,id),bv=pgVar(eq.b,id),rows=[pgVar(eq.w,id),pgVar(eq.s,id),av],names=['act_epee','act_bouclier',fem?'f_act_epaul':'act_epaul'],cv=pgCv(w*n,w),cx=cv.getContext('2d');
 for(let k=0;k<n;k++){const piece=p=>{const q=l[p],f=q.f[k];if(!f)return;const[u,dx,dy]=f;cx.drawImage(PG.img[names[p]],(u%q.c)*q.w,(rows[p]*q.r+(u/q.c|0))*q.h,q.w,q.h,k*w+dx,dy,q.w,q.h)};
  const body=j=>{const c=pgPaint(D,k*w,j*w,k*w,(j+1)*w,w,w,av,bv,j?null:hair);cx.drawImage(j?c:pgHead(c,18+k,coif,av,bv,hair,fem),k*w,0)};
  piece(1);body(0);piece(0);body(2);piece(2)}
 return cv}
// cavalier : buste équipé coupé aux hanches (la cape continue sur la croupe) et jambes en armure pliées
// v4.7.9 : cavalier de profil du Guerrier légendaire. perso_g_ride17.png : par thème, derrière puis pièces (112x128, image d'action 17 posée en -21,-17) ; perso_g_ride_epee.png : épées 78x80 posées en (31,43).
function pgGRideTop(eq,id,o){const{cw,ch}=PG_M,w=PG_A.w,k=17,av=pgVar(eq.a,id),bv=pgVar(eq.b,id),wv=pgVar(eq.w,id),th=av-11,D=PG.a,c=pgCv(cw,ch),x=c.getContext('2d'),hair=o.hair,coif=o.coif;
 const body=j=>{const b=pgPaint(D,k*w,j*w,k*w,(j+1)*w,w,w,av,bv,j?null:hair);return j?b:pgHead(b,18+k,coif,av,bv,hair,false)};
 x.drawImage(PG.img.ride17,0,th*256,cw,ch,0,0,cw,ch);x.drawImage(body(0),-21,-17);
 if(wv>10)x.drawImage(PG.img.ride_epee,0,(wv-11)*80,78,80,31,43,78,80);else{const q=PG_A.l[0],[u,dx,dy]=q.f[k];x.drawImage(PG.img.act_epee,(u%q.c)*q.w,(wv*q.r+(u/q.c|0))*q.h,q.w,q.h,dx-21,dy-17,q.w,q.h)}
 x.drawImage(body(2),-21,-17);
 const pre=x.getImageData(0,0,cw,ch),im=x.getImageData(0,0,cw,ch),P=im.data,fr=pgCv(cw,ch).getContext('2d');fr.drawImage(PG.img.ride17,0,th*256+128,cw,ch,0,0,cw,ch);const F=fr.getImageData(0,0,cw,ch).data,M=D.data,W=D.width;
 for(let n=0;n<cw*ch;n++){const j=n*4;if(!F[j+3])continue;if(F[j]===255&&F[j+1]===0&&F[j+2]===255)P[j+3]=0;else{P[j]=F[j];P[j+1]=F[j+1];P[j+2]=F[j+2];P[j+3]=255}}
 for(let y=0;y<=62;y++)for(let X=0;X<cw;X++){if(X+21>=w)continue;const i=((y+17)*W+k*w+X+21)*4;if(M[i+3]<128)continue;const m=Math.round(M[((y+17+w)*W+k*w+X+21)*4]/40);if(m===0||m===3){const j=(y*cw+X)*4;P[j]=pre.data[j];P[j+1]=pre.data[j+1];P[j+2]=pre.data[j+2];P[j+3]=pre.data[j+3]}}
 x.putImageData(im,0,0);return c}
function pgRideSheet(walk,act,id,eq,fem){const g0=PG.gp;PG.gp=pgGOn(fem,eq,id)?1:0;try{return pgRideSheet0(walk,act,id,eq,fem)}finally{PG.gp=g0}}
function pgRideSheet0(walk,act,id,eq,fem){const{cw,ch}=PG_M,D=fem?PG.fa:PG.a,Y=PG_A.w*4,av=pgVar(eq.a,id),bv=pgVar(eq.b,id),cv=pgCv(cw*PG_SLOT.length,ch),cx=cv.getContext('2d');
 const views=[0,1,2].map(i=>{ // 0 face, 1 profil, 2 dos
  const v=[0,1,2][i],ix=[0,1,2][i]*cw,top=pgCv(cw,ch),t=top.getContext('2d');
  if(v===1)pgGOn(fem,eq,id)&&walk.pgo?t.drawImage(pgGRideTop(eq,id,walk.pgo),0,0):t.drawImage(act,17*PG_A.w,0,PG_A.w,PG_A.w,-21,-17,PG_A.w,PG_A.w);else t.drawImage(walk,(v?3:0)*cw,0,cw,ch,0,v?-4:-2,cw,ch);
  const im=t.getImageData(0,0,cw,ch),P=im.data,S=D.data,W=D.width,K=(x,y)=>y<ch?Math.round(S[((Y+256+y)*W+ix+x)*4]/40):0;
  for(let y=0;y<ch;y++)for(let x=0;x<cw;x++){const j=(y*cw+x)*4,m=K(x,y);if(!m)P[j+3]=0;else if(m===2&&P[j+3]&&!K(x,y+1)){P[j]=30;P[j+1]=8;P[j+2]=34}}
  t.putImageData(im,0,0);
  // jambes : recolorées, éclaircies puis cernées pour se détacher du cheval
  const lg=pgPaint(D,ix,Y,ix,Y+128,cw,ch,av,bv,null),g=lg.getContext('2d'),L=g.getImageData(0,0,cw,ch),Q=L.data,al=new Uint8Array(cw*ch);
  for(let n=0;n<cw*ch;n++){al[n]=Q[n*4+3]>127?1:0;if(al[n])for(let c=0;c<3;c++)Q[n*4+c]=Math.min(255,Q[n*4+c]*1.38+6)}
  for(let y=1;y<ch-1;y++)for(let x=1;x<cw-1;x++){const n=y*cw+x;if(al[n])continue;let d=0;for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)d|=al[n+a*cw+b];if(d){Q[n*4]=24;Q[n*4+1]=10;Q[n*4+2]=30;Q[n*4+3]=255}}
  g.putImageData(L,0,0);
  const o=pgCv(cw,ch),x=o.getContext('2d');(v===1?[top,lg]:[lg,top]).forEach(c=>x.drawImage(c,0,0));pgRideBouc(x,v,PG_SLOT[[0,23,3][v]],v===2?-4:-2,eq,id,fem?PG_FM.l:PG_M.l,fem);return o});
 PG_SLOT.forEach((k,i)=>cx.drawImage(views[i>=23?1:[3,4,5,8,19,20,21,22].includes(i)?2:0],i*cw,0));return cv}
// image d'action à afficher (null : marche ou attente). o.af et o.fs viennent de heroFx
// v4.7.0 : Chasseur (perso_ch_*.png), arc du Rôdeur (perso_r_arc). Cases 128 posées en (8,16) dans une image 144x160, pieds à y=136.
// Colonnes : 0-17 marche (face, dos, profil), 18-20 cavalier (face, profil, dos). Corps : ligne = tenue 0-20. Têtes : 4 lignes par coiffure
// (dessous + zones, dessus + zones). dec : [colonne de l'arc, dx, dy]. Gestes prévus en v4.7.1.
// louve : 10 lignes (légendaires) ; par vue (face, profil, dos) 6 images de marche puis 6 à l'arrêt ; sol : ligne des pattes.
// pied / selle : écart horizontal du louveteau (pixels du personnage) par vue, à pied et à côté du cheval.
const PG_CH={w:144,h:160,feet:136,lw:66,lh:65,sol:57,pied:[-57,54,55],selle:[-78,105,78],dec:[[0,4,2],[1,4,3],[2,4,2],[3,4,2],[4,4,1],[5,4,0],[6,-2,6],[7,-2,4],[8,-2,4],[9,-2,6],[10,-2,6],[11,-2,6],[12,-24,10],[13,-18,8],[14,-5,8],[15,26,10],[16,18,8],[17,9,6],[18,4,4],[19,-21,10],[20,-2,6]]};
// v4.7.2 : la Chasseuse a le poing décalé de quelques pixels (silhouette cintrée) : l'arc suit
const PG_CHF=PG_CH.dec.map((d,k)=>[d[0],d[1]+[-3,-3,-3,-3,-3,-3,3,3,3,3,3,3,-1,-1,0,0,0,0,-3,0,3][k],d[2]+[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0][k]]);
function chArc(k,wv,f){const[col,dx,dy]=(f?PG_CHF:PG_CH.dec)[k],c=pgCv(144,144),x=c.getContext('2d');x.drawImage(PG.img.r_arc,col*144,wv*144,144,144,0,0,144,144);
 if(wv<11){const d=x.getImageData(0,0,144,144),P=d.data,vu=new Uint8Array(20736); // arcs simples : retire les miettes de moins de 6 pixels
  for(let n=0;n<20736;n++){if(vu[n]||!P[n*4+3])continue;const g=[n];vu[n]=1;for(let i=0;i<g.length;i++){const px=g[i]%144,py=g[i]/144|0;for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++){const u=px+a,v=py+b,m=v*144+u;if(u>=0&&u<144&&v>=0&&v<144&&!vu[m]&&P[m*4+3]){vu[m]=1;g.push(m)}}}
   if(g.length<6)for(const m of g)P[m*4+3]=0}
  x.putImageData(d,0,0)}
 return{c,dx,dy}}
function chFrame(k,cf,av,wv,hair,f){const o=pgCv(144,160),x=o.getContext('2d'),T=f?PG.chft:PG.cht,CP=f?'ch_f_corps':'ch_corps',MS=f?'ch_f_masques':'ch_masques',
  cheveux=r=>x.drawImage(pgPaint(T,k*128,(4*cf+r)*128,k*128,(4*cf+r+1)*128,128,128,0,0,hair),8,16),
  corps=()=>x.drawImage(PG.img[CP],k*128,av*128,128,128,8,16,128,128),
  devant=ligne=>{const c=pgCv(128,128),q=c.getContext('2d');q.drawImage(PG.img[CP],k*128,av*128,128,128,0,0,128,128);q.globalCompositeOperation='destination-in';q.drawImage(PG.img[MS],k*128,ligne*128,128,128,0,0,128,128);x.drawImage(c,8,16)};
 cheveux(0);corps();cheveux(2);
 if(k===19||(k>=12&&k<18))devant(0);
 const a=chArc(k,wv,f);x.drawImage(a.c,a.dx,a.dy);devant(1);
 if(av>10)x.drawImage(PG.img.ch_fx,k*144,(av-11)*160,144,160,0,0,144,160);
 return o}
function chSheet(id,eq,coif,hair,f){const cf=Math.max(0,Math.min(4,coif|0)),av=pgVar(eq.a,id),wv=pgVar(eq.w,id),cv=pgCv(144*PG_SLOT.length,160),cx=cv.getContext('2d'),done={};
 PG_SLOT.forEach((k,i)=>cx.drawImage(done[k]||(done[k]=chFrame(k,cf,av,wv,hair,f)),i*144,0));return cv}
function chRideSheet(eq,id,coif,hair,f){const cf=Math.max(0,Math.min(4,coif|0)),av=pgVar(eq.a,id),wv=pgVar(eq.w,id),cv=pgCv(144*PG_SLOT.length,160),cx=cv.getContext('2d'),views=[0,1,2].map(v=>chFrame(18+v,cf,av,wv,hair,f));
 PG_SLOT.forEach((k,i)=>cx.drawImage(views[i>=23?1:[3,4,5,8,19,20,21,22].includes(i)?2:0],i*144,0));return cv}
// planche du louveteau d'une tenue légendaire (av 11-20)
function chLouveSheet(av){const{lw,lh}=PG_CH,c=pgCv(36*lw,lh);c.getContext('2d').drawImage(PG.img.ch_louve,0,(av-11)*lh,36*lw,lh,0,0,36*lw,lh);return c}
// v4.7.1 : gestes du Chasseur (case 176x160, pieds à y=136, mêmes 18 numéros que le Rôdeur). Calques rognés : [sx,w,h,bx,by] par case
const PG_CHA={"corps":{"H":68,"c":[[0,50,54,59,82],[50,50,53,59,83],[100,56,55,57,81],[156,70,61,51,75],[226,71,65,49,71],[297,76,68,43,68],[373,84,68,36,68],[457,59,56,59,80],[516,56,63,59,73],[572,56,65,59,71],[628,39,48,60,89],[667,39,46,60,91],[706,40,46,60,91],[746,63,58,55,78],[809,65,62,55,74],[874,64,54,55,82],[938,63,54,55,82],[1001,64,54,55,82]]},"devant":{"H":37,"c":[[0,24,23,63,86],[24,24,23,63,86],[48,19,20,60,86],[67,25,18,57,75],[92,66,23,54,71],[158,76,26,43,68],[234,84,26,36,68],[318,24,23,63,86],[342,24,23,63,86],[366,24,23,63,86],[390,57,24,66,94],[447,55,32,68,97],[502,52,37,69,97],[554,24,23,63,86],[578,24,23,63,86],[602,24,23,63,86],[626,24,23,63,86],[650,24,23,63,86]]},"poing":{"H":19,"c":[[0,11,11,98,98],[11,11,11,98,99],[22,11,11,102,91],[33,49,14,72,76],[82,60,19,60,71],[142,10,10,109,79],[152,10,10,110,79],[162,11,11,107,80],[173,11,11,104,73],[184,12,12,103,71],0,0,0,[196,9,10,108,79],[205,10,10,109,75],[215,10,10,109,84],[225,10,10,108,98],[235,9,10,109,82]]},"arc":{"H":88,"c":[[0,42,84,86,57],[42,42,84,86,60],[84,39,88,90,46],[123,62,88,76,37],[185,72,88,65,36],[257,41,88,95,36],[298,41,88,96,36],[339,52,82,90,34],[391,53,85,82,26],[444,54,84,81,27],[498,62,74,40,66],[560,62,74,42,71],[622,63,76,43,71],[685,62,74,35,51],[747,63,71,35,53],[810,62,74,35,52],[872,60,78,37,49],[932,63,76,35,50]]},"outil":{"H":38,"c":[0,0,0,0,0,0,0,0,0,0,0,0,0,[0,21,24,100,58],[21,22,26,97,52],[43,24,28,112,63],[67,25,38,114,93],[92,21,25,105,61]]},"fx":{"H":108,"c":[[0,63,103,43,55],[63,63,102,45,51],[126,62,108,48,48],[188,62,96,48,63],[250,63,97,45,59],[313,65,104,43,55],[378,63,103,43,55],[441,63,102,45,51],[504,62,108,48,48],[566,62,96,48,63],[628,63,97,45,59],[691,65,104,43,55],[756,63,103,43,55],[819,63,102,45,51],[882,62,108,48,48],[944,62,96,48,63],[1006,63,97,45,59],[1069,65,104,43,55]]},"tetes":{"H":104,"c":[[0,73,104,42,26],[73,73,104,42,27],[146,73,104,41,26],[219,73,104,39,26],[292,73,104,38,26],[365,73,104,37,26],[438,73,104,37,26],[511,73,104,42,26],[584,73,104,42,26],[657,73,104,42,26],[730,79,101,41,36],[809,85,97,38,40],[894,87,96,37,41],[981,73,104,42,26],[1054,73,104,42,26],[1127,73,104,42,26],[1200,73,104,42,26],[1273,73,104,42,26]]}};
const PG_CHAF={"corps":{"H":68,"c":[[0,49,54,59,82],[49,49,53,59,83],[98,53,55,58,81],[151,66,60,53,76],[217,69,64,50,72],[286,76,68,43,68],[362,83,68,36,68],[445,58,56,59,80],[503,54,63,59,73],[557,54,65,59,71],[611,39,48,60,89],[650,39,46,60,91],[689,39,46,60,91],[728,58,58,59,78],[786,59,62,59,74],[845,60,54,59,82],[905,59,54,59,82],[964,59,54,59,82]]},"devant":{"H":35,"c":[[0,24,23,63,86],[24,24,23,63,86],[48,18,20,61,86],[66,25,17,57,76],[91,65,22,54,72],[156,76,26,43,68],[232,83,26,36,68],[315,24,23,63,86],[339,24,23,63,86],[363,24,23,63,86],[387,57,24,66,94],[444,55,30,68,97],[499,52,35,69,97],[551,24,23,63,86],[575,24,23,63,86],[599,24,23,63,86],[623,24,23,63,86],[647,24,23,63,86]]},"poing":{"H":18,"c":[[0,11,11,97,98],[11,11,11,97,99],[22,10,11,101,91],[32,47,14,72,76],[79,59,18,60,72],[138,10,10,109,79],[148,10,10,109,79],[158,10,11,107,80],[168,9,12,104,73],[177,10,12,103,71],0,0,0,[187,9,10,108,79],[196,9,10,109,75],[205,10,10,109,84],[215,10,10,108,98],[225,9,10,109,82]]},"arc":{"H":88,"c":[[0,42,84,85,57],[42,42,84,85,60],[84,39,88,88,46],[123,60,88,76,37],[183,71,88,65,36],[254,41,88,95,36],[295,41,88,95,36],[336,52,82,90,34],[388,53,85,82,26],[441,54,84,81,27],[495,62,74,40,66],[557,62,74,42,71],[619,63,76,43,71],[682,62,74,35,51],[744,63,71,35,53],[807,62,74,35,52],[869,60,78,37,49],[929,63,76,35,50]]},"outil":{"H":38,"c":[0,0,0,0,0,0,0,0,0,0,0,0,0,[0,21,24,100,58],[21,22,26,97,52],[43,24,28,112,63],[67,25,38,114,93],[92,21,25,105,61]]},"fx":{"H":108,"c":[[0,63,103,43,55],[63,63,102,45,51],[126,62,108,48,48],[188,62,96,48,63],[250,63,97,45,59],[313,65,104,43,55],[378,63,103,43,55],[441,63,102,45,51],[504,62,108,48,48],[566,62,96,48,63],[628,63,97,45,59],[691,65,104,43,55],[756,63,103,43,55],[819,63,102,45,51],[882,62,108,48,48],[944,62,96,48,63],[1006,63,97,45,59],[1069,65,104,43,55]]},"tetes":{"H":100,"c":[[0,79,100,29,23],[79,79,100,29,24],[158,79,100,28,23],[237,79,100,26,23],[316,79,100,25,23],[395,79,100,24,23],[474,79,100,24,23],[553,79,100,29,23],[632,79,100,29,23],[711,79,100,29,23],[790,79,100,34,33],[869,79,100,37,37],[948,79,99,38,38],[1027,79,100,29,23],[1106,79,100,29,23],[1185,79,100,29,23],[1264,79,100,29,23],[1343,79,100,29,23]]}}; // gestes de la Chasseuse (v4.7.3)
function chActFrame(n,cf,av,wv,hair,f){const o=pgCv(176,160),x=o.getContext('2d'),CM=f?PG_CHAF:PG_CHA,
  pose=(q,ligne)=>{const m=CM[q],c=m.c[n];if(c){const[sx,w,h,bx,by]=c;x.drawImage(PG.img[(f?'ch_f_act':'ch_act')+q],sx,ligne*m.H,w,h,bx,by,w,h)}},
  tete=r=>{const m=CM.tetes,c=m.c[n];if(c){const[sx,w,h,bx,by]=c,y=(4*cf+r)*m.H;x.drawImage(pgPaint(f?PG.chaf:PG.cha,sx,y,sx,y+m.H,w,h,0,0,hair),bx,by)}};
 if(n>=10)pose('arc',wv); // arc rangé dans le dos
 tete(0);pose('corps',av);tete(2);pose('devant',av);
 if(n>=10)pose('outil',0);else pose('arc',wv);
 pose('poing',av);
 if(av>10)pose('fx',av-11);
 return o}
function chActSheet(id,eq,coif,hair,f){const cf=Math.max(0,Math.min(4,coif|0)),av=pgVar(eq.a,id),wv=pgVar(eq.w,id),cv=pgCv(176*PG_MCOLS,160*Math.ceil(18/PG_MCOLS)),cx=cv.getContext('2d');
 for(let k=0;k<18;k++)cx.drawImage(chActFrame(k,cf,av,wv,hair,f),k%PG_MCOLS*176,(k/PG_MCOLS|0)*160);
 return cv}
function pgPose(o,h,mv,fg,tm,onHorse){
 if(o.m.userData.ch||o.m.userData.rd)return rPose(o,h,mv,fg,tm,onHorse); // v4.6.1, v4.6.3 et v4.7.1 : gestes du Rôdeur, de la Rôdeuse et du Chasseur
 if(o.m.userData.mg||o.m.userData.ne){if(onHorse)return null;if(o.af===12)return PG_MCELL[17+((tm/.15|0)&1)]; // victoire : bâton brandi, l'éclat scintille
  const p=fg&&o.af===11?2:pgPose0(o,h,mv,fg,tm,onHorse);return p==null?null:PG_MCELL[p]} // pluie : bâton levé au ciel
 if(fg&&!onHorse&&o.af===11&&o.m.userData.as)return 4; // Assassin : fente pendant son attaque bondissante
 const a=pgPose0(o,h,mv,fg,tm,onHorse),dg=o.m.userData.vo||o.m.userData.as;
 if(a===14&&dg)return 13; // v4.5.1 : construction des Voleurs et Assassins sans l'image debout (la 13 est tenue plus longtemps)
 return a===2&&dg?PG_VSPIN[(tm/.08|0)%8]:a}
function pgPose0(o,h,mv,fg,tm,onHorse){if(onHorse)return null;
 if(fg){const a=o.af,s=o.fs||0;return a===6||a===12?2:a===9?(s<.07?3:s<.17?4:5):a===10?(s<.14?7:6):a===14?8+((tm/.15|0)&1):(tm%.8)<.4?0:1}
 if(o.af===12)return 2;
 if(o.af===7&&o.cr)return tm-(o.ct||0)<.55?16:15;
 if(o.bl&&!mv){let t=(tm+h.id*.13)%.68;const D=[.22,.14,.05,.16,.11];for(let i=0;i<5;i++){if(t<D[i])return 10+i;t-=D[i]}return 14}
 return null}
// agrandit une image x2 en adoucissant les escaliers (cheval détaillé)
function pgScale2(src,w,h){const out=new Uint8ClampedArray(w*h*16),S=new Uint32Array(src.buffer,src.byteOffset,w*h),O=new Uint32Array(out.buffer),at=(x,y)=>S[Math.max(0,Math.min(h-1,y))*w+Math.max(0,Math.min(w-1,x))];
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const E=S[y*w+x],B=at(x,y-1),H=at(x,y+1),D=at(x-1,y),F=at(x+1,y),i=y*4*w+x*2;
  O[i]=D===B&&D!==H&&B!==F?D:E;O[i+1]=B===F&&B!==D&&F!==H?F:E;O[i+2*w]=H===D&&H!==F&&D!==B?H:E;O[i+2*w+1]=F===H&&F!==B&&H!==D?F:E}
 return out}
// texture complète d'un héros : mêmes 29 emplacements que l'ancien sprite (PXF)
// v4.7.9 : Guerrier homme légendaire. perso_g_leg.png : par thème, 2 lignes de 18 images (derrière ; pièces par-dessus, rose vif = pixel effacé).
// perso_g_epee_leg.png : cases 69x74 (posées en dx-8, dy-16), 18 images x 10 thèmes, effets compris. perso_g_bouclier_leg.png : 10 lignes de 46, face puis profil (32 px).
function pgGLeg(c,k,th){const cw=112,ch=128,x=c.getContext('2d'),view=k/6|0,pre=x.getImageData(0,0,cw,ch),im=x.getImageData(0,0,cw,ch),P=im.data,fr=pgCv(cw,ch).getContext('2d');
 fr.drawImage(PG.img.leg,k*cw,th*256+128,cw,ch,0,0,cw,ch);const F=fr.getImageData(0,0,cw,ch).data;
 for(let n=0;n<cw*ch;n++){const j=n*4;if(!F[j+3])continue;if(F[j]===255&&F[j+1]===0&&F[j+2]===255)P[j+3]=0;else{P[j]=F[j];P[j+1]=F[j+1];P[j+2]=F[j+2];P[j+3]=255}}
 // la tête (cheveux et visage) reste devant les pièces
 const D=PG.d.data,W=PG.d.width,Yc=view===1?70:62;
 for(let y=0;y<=Yc;y++)for(let X=0;X<cw;X++){const i=(y*W+k*cw+X)*4;if(D[i+3]<128)continue;const m=Math.round(D[((ch+y)*W+k*cw+X)*4]/40);if(m===0||m===3){const j=(y*cw+X)*4;P[j]=pre.data[j];P[j+1]=pre.data[j+1];P[j+2]=pre.data[j+2];P[j+3]=pre.data[j+3]}}
 x.putImageData(im,0,0);return c}
function pgGOn(fem,eq,id){return !fem&&PG.img.leg&&PG.img.epee_leg&&PG.img.bouclier_leg&&PG.img.ride17&&PG.img.ride_epee&&pgVar(eq.a,id)>10}
function pgSheet(id,eq,fem,coif,col){const g0=PG.gp;PG.gp=pgGOn(fem,eq,id)?1:0;try{return pgSheet0(id,eq,fem,coif,col)}finally{PG.gp=g0}}
function pgSheet0(id,eq,fem,coif,col){const{cw,ch}=PG_M,{l}=fem?PG_FM:PG_M,hair=pgHairOf(id,col);
 const av=pgVar(eq.a,id),bv=pgVar(eq.b,id),rows=[pgVar(eq.w,id),pgVar(eq.s,id),av],names=['epee','bouclier',fem?'f_epaul':'epaul'],cv=pgCv(cw*PG_SLOT.length,ch),cx=cv.getContext('2d'),done={};
 const GL=!fem&&PG.img.leg&&PG.img.epee_leg&&PG.img.bouclier_leg,la=GL&&av>10,lw=GL&&rows[0]>10,ls=GL&&rows[1]>10;
 const frame=k=>{if(done[k])return done[k];const c=pgCv(cw,ch),x=c.getContext('2d'),view=k/6|0,body=la?pgGLeg(pgBody(k,av,bv,hair,fem,coif),k,av-11):pgBody(k,av,bv,hair,fem,coif),
  piece=n=>{const q=l[n],[u,dx,dy]=q.f[k];if(n===0&&lw){x.drawImage(PG.img.epee_leg,k*69,(rows[0]-11)*74,69,74,dx-8,dy-16,69,74);return}if(n===1&&ls){x.drawImage(PG.img.bouclier_leg,u*32,(rows[1]-11)*46,32,46,dx,dy,32,46);return}if(n===2&&la)return;x.drawImage(PG.img[names[n]],u*q.w,rows[n]*q.h,q.w,q.h,dx,dy,q.w,q.h)},corps=()=>x.drawImage(body,0,0);
  if(la)x.drawImage(PG.img.leg,k*cw,(av-11)*256,cw,ch,0,0,cw,ch);
  if(view===0){corps();piece(2);piece(1);piece(0)}else if(view===1){piece(1);piece(0);corps();piece(2)}else{piece(1);corps();piece(0);x.drawImage(PG.img[fem?'f_corps':'corps'],k*cw,2*ch,cw,ch,0,0,cw,ch);piece(2)}
  return done[k]=c};
 PG_SLOT.forEach((k,i)=>cx.drawImage(frame(k),i*cw,0));cv.pgo={coif,hair};return cv}
// v4.5.2 : Mage. Planches calculées à l'avance, simplement superposées ici (cases 112x128, 18 colonnes = images de marche).
// perso_m_corps.png : lignes 2c image et 2c+1 zones (coiffure c 0-4). perso_m_baton.png : lignes 0-20 bâton, 21-30 matière des bâtons légendaires.
// perso_m_leg.png : par thème, derrière, tissu (rose vif = pixel effacé), pièces. perso_m_selle.png : jambes (ligne = bottes), pans de robe (ligne = tenue), ligne 21 = poing.
// ===== v4.5.3 : gestes du Mage. Cases de 192x192 ; une image de marche y est posée en (32,62) =====
// atlas perso_m_actbaton : une colonne rognée par placement [x dans l'atlas, largeur, hauteur, x, y dans la case] ; ligne 0-20 = bâton, 21-30 = auras des légendaires ; dernière colonne = marteau
const PG_MBA={"H":131,"c":[[0,63,123,99,24],[63,63,131,98,16],[126,60,117,64,11],[186,73,114,96,30],[259,80,100,111,62],[339,76,104,110,59],[415,57,126,63,2],[472,57,122,64,6],[529,82,123,76,61]],"tip":[[132,69],[132,69],[93,57],[139,74],[159,104],[154,101],[93,57],[93,57]]};
// v4.5.7 : gestes du Nécromancien, planches perso_ne_act*.png (même montage que le Mage, sans décalage x). crane : position du crâne vert pour chaque image du corps
const PG_NBA={"H":131,"c":[[0,63,123,79,59],[63,63,131,78,51],[126,60,117,71,18],[186,73,114,76,65],[259,80,100,103,62],[339,76,104,105,59],[415,57,126,70,9],[472,57,122,71,13],[529,70,116,83,68]],"tip":[[112,104],[112,104],[100,64],[119,109],[151,104],[149,101],[100,64],[100,64]],"crane":[[27,53],[21,52],[21,52],[21,52],[31,54],[34,60],[37,65],[38,67]]};
// case : [image du corps, décalage x, image de la tenue légendaire, placement du bâton (-1 : aucun), marteau (-1 : aucun)]
const PG_MA=[[0,0,0,0,-1],[0,0,8,1,-1],[1,0,1,2,-1],[0,0,0,3,-1],[4,3,4,4,-1],[4,0,4,5,-1],[2,0,2,6,-1],[3,0,3,7,-1],[1,0,1,-1,0],[1,0,1,-1,1],[0,0,0,-1,2],[5,0,5,-1,3],[6,0,6,-1,-1],[7,0,7,-1,-1],[1,0,1,2,-1],[1,0,1,2,-1]];
const PG_MCELL=[0,1,2,3,4,5,5,4,6,7,8,9,10,11,11,12,13,14,15]; // pose du jeu (0-16, 17-18 victoire) -> case
const PG_MCOLS=8,PG_MW=192;
// couleurs des 10 bâtons légendaires pour les sorts : [sombre, vif, éclat]
const PG_SPT=[[[20,90,160],[110,214,255],[240,254,255]],[[150,96,0],[255,232,70],[255,255,220]],[[150,30,0],[255,150,30],[255,244,180]],[[110,40,160],[238,130,255],[255,230,255]],[[24,110,74],[96,255,176],[220,255,236]],[[36,96,24],[134,214,72],[236,255,190]],[[48,44,140],[132,150,250],[255,240,180]],[[0,108,160],[64,232,240],[236,255,255]],[[22,0,6],[236,30,44],[255,172,142]],[[200,124,10],[255,214,60],[255,255,230]]];
// v4.5.4 : Mage femme, perso_m_f_corps.png et perso_m_f_leg.png (même disposition) ; bâtons et selle communs.
// v4.5.5 : ses gestes, perso_m_f_act.png et perso_m_f_actleg.png. Bâton levé (corps et tenues 1 à 3) : dessinés 14 px plus à gauche dans la planche.
const mMarge=(i,fem)=>fem&&i>=1&&i<=3?14:0;
// habit légendaire posé sur le corps : tissu (magenta = effacé, jamais sur les cheveux) puis pièces
function mHabille(P,T,E,cheveu,devant){for(let n=0;n<cheveu.length;n++){const j=n*4;if(T[j+3]&&!cheveu[n]){if(T[j]===255&&T[j+1]===0&&T[j+2]===255)P[j+3]=0;else{P[j]=T[j];P[j+1]=T[j+1];P[j+2]=T[j+2];P[j+3]=255}}
  if(E[j+3]&&!(devant&&devant[n])){P[j]=E[j];P[j+1]=E[j+1];P[j+2]=E[j+2];P[j+3]=255}}}
function mActBody(col,eq,id,cf,hair,lc,fem,ne){const D=ne?(fem?PG.nfad:PG.nead):fem?PG.mfad:PG.mad,LEG=PG.img[ne?(fem?'ne_f_actleg':'ne_actleg'):fem?'m_f_actleg':'m_actleg'];const L=lc==null?col:lc;const cw=112,ch=128,av=pgVar(eq.a,id),bv=pgVar(eq.b,id),my=(cf*2+1)*ch,c=pgCv(cw,ch),x=c.getContext('2d');
 x.drawImage(ne?nePaint(col,cf,av,bv,hair,D):pgPaint(D,col*cw,cf*2*ch,col*cw,my,cw,ch,av,bv,hair,1.5),0,0);
 if(av<11)return c;
 const row=3*(av-11),im=x.getImageData(0,0,cw,ch),P=im.data,Z=D.data,W=D.width,cheveu=new Uint8Array(cw*ch);
 for(let n=0;n<cw*ch;n++)cheveu[n]=P[n*4+3]>0&&Math.round(Z[((my+(n/cw|0))*W+col*cw+n%cw)*4]/40)===3?1:0;
 mHabille(P,mData(LEG,L,row+1),mData(LEG,L,row+2),cheveu);x.putImageData(im,0,0);return c}
// éclat à la pointe du bâton levé (victoire), dessiné une fois dans la planche
function mEclat(x,cx,cy,R,ph,col){const p=(u,v,c)=>{x.fillStyle=c;x.fillRect(Math.round(u),Math.round(v),1,1)},c2='rgb('+col+')';
 for(let i=0;i<8;i++){const a=i*Math.PI/4+ph*.2,L=i%2?R*.6:R;for(let t=2;t<=L;t++)p(cx+Math.cos(a)*t,cy+Math.sin(a)*t,t<L*.45?'#ffffff':c2)}}
function mActSheet(id,eq,coif,hair,fem,ne){const A=PG_MW,DX=32,DY=62,cf=Math.max(0,Math.min(4,coif|0)),av=pgVar(eq.a,id),wv=pgVar(eq.w,id),T=ne?PG_NBA:PG_MBA,LG=PG.img[ne?(fem?'ne_f_actleg':'ne_actleg'):fem?'m_f_actleg':'m_actleg'],cv=pgCv(A*PG_MCOLS,A*2),cx=cv.getContext('2d'),bodies={};
 PG_MA.forEach(([b,mdx,lg,st,hm],k)=>{const dx=ne?0:mdx;const c=pgCv(A,A),x=c.getContext('2d'),
  pose=(col,row)=>{const[sx,w,h,bx,by]=T.c[col];x.drawImage(PG.img[ne?'ne_actbaton':'m_actbaton'],sx,row*T.H,w,h,bx,by,w,h)},
  mat=row=>x.drawImage(LG,lg*112,row*128,112,128,DX+dx-mMarge(lg,fem&&!ne),DY,112,128);
  if(av>10)mat(3*(av-11));
  if(st>=0&&wv>10)pose(st,20+wv-10);
  if(hm===0)pose(8,0);
  const body=bodies[b+'.'+lg]||(bodies[b+'.'+lg]=mActBody(b,eq,id,cf,hair,lg,fem,ne));
  x.drawImage(body,DX+dx-mMarge(b,fem&&!ne),DY);
  if(st>=0)pose(st,wv);
  if(hm>0)pose(8,hm);
  if(ne&&av<=10&&wv<=10)neCraneEn(x,DX+T.crane[b][0],DY+T.crane[b][1]);
  if(k>13){const[u,v]=T.tip[2];mEclat(x,u,v,k===14?7:13,k-14,wv>10?PG_SPT[wv-11][1]:ne?[150,240,170]:[255,236,150])}
  const X=k%PG_MCOLS*A,Y=(k/PG_MCOLS|0)*A;
  if(k===1){cx.drawImage(c,0,0,A,159,X,Y+1,A,159);cx.drawImage(c,0,160,A,A-160,X,Y+160,A,A-160)}else cx.drawImage(c,X,Y)}); // case 1 : la garde respire
 return cv}
const mCell=(x,img,col,row,dy)=>x.drawImage(img,col*112,row*128,112,128,0,dy||0,112,128);
const mData=(img,col,row)=>{const c=pgCv(112,128),x=c.getContext('2d');mCell(x,img,col,row);return x.getImageData(0,0,112,128).data};
// v4.5.6 : Nécromancien, planches perso_ne_*.png (même disposition que le Mage). perso_ne_corps : lignes 0-9 comme le Mage (couleurs d'origine),
// lignes 10-14 les mêmes images ramenées aux nuances du Mage, d'où partent les paliers (tenue : robe et cape ; bottes à part)
function nePaint(k,cf,av,bv,hair,D){D=D||PG.ned;const cw=112,ch=128,S=D.data,W=D.width,d=new Uint8ClampedArray(cw*ch*8);
 for(let y=0;y<ch;y++)for(let x=0;x<cw;x++){const j=(y*cw+x)*4,at=r=>((r*ch+y)*W+k*cw+x)*4,z=at(cf*2+1),m=Math.round(S[z]/40),s=at((m===5?bv:m===1||m===2?av:0)?10+cf:cf*2);
  for(let c=0;c<4;c++){d[j+c]=S[s+c];d[cw*ch*4+j+c]=S[z+c]}}
 return pgPaint({data:d,width:cw},0,0,0,ch,cw,ch,av,bv,hair,1.5)}
// crâne vert flottant près de l'épaule, caché si la tenue ou le bâton est légendaire ; view : 0 face, 1 dos, 2 profil
const NE_CR=['..ggggg..','.gllllgg.','glllllllg','gl..l..lg','gl..l..lg','gllg.gllg','.gllllg..','..gl.lg..','..g...g..'];
const NE_CRC={g:'rgb(52,150,92)',l:'rgb(150,240,170)','.':'rgb(14,44,34)'};
function neCrane(x,view,ph){neCraneEn(x,view?24:79,52+[0,-1,-2,-2,-1,0][ph%6])}
function neCraneEn(x,X,Y){const plein=(i,j)=>{const l=NE_CR[j],c=l&&l[i];return!!c&&(c!=='.'||((j===3||j===4)&&i>0&&i<8)||(j===5&&i===4))};
 x.fillStyle='rgb(24,20,40)';for(let j=-1;j<=9;j++)for(let i=-1;i<=9;i++)if(!plein(i,j)&&(plein(i-1,j)||plein(i+1,j)||plein(i,j-1)||plein(i,j+1)))x.fillRect(X+i,Y+j,1,1);
 for(let j=0;j<9;j++)for(let i=0;i<9;i++)if(plein(i,j)){x.fillStyle=NE_CRC[NE_CR[j][i]];x.fillRect(X+i,Y+j,1,1)}}
// corps de l'image k : tenue et cheveux recolorés, puis tenue légendaire par-dessus
const mLegNom=(fem,ne)=>ne?(fem?'ne_f_leg':'ne_leg'):fem?'m_f_leg':'m_leg';
const mDonnees=(fem,ne)=>ne?(fem?PG.nfd:PG.ned):fem?PG.mfd:PG.md;
function mBody(k,eq,id,cf,hair,fem,ne){const D=mDonnees(fem,ne),LEG=PG.img[mLegNom(fem,ne)];const cw=112,ch=128,view=k/6|0,av=pgVar(eq.a,id),bv=pgVar(eq.b,id),my=(cf*2+1)*ch,c=pgCv(cw,ch),x=c.getContext('2d');
 x.drawImage(ne?nePaint(k,cf,av,bv,hair,D):pgPaint(D,k*cw,cf*2*ch,k*cw,my,cw,ch,av,bv,hair,1.5),0,0);
 if(av<11)return c;
 const row=3*(av-11),T=mData(LEG,k,row+1),E=mData(LEG,k,row+2),im=x.getImageData(0,0,cw,ch),P=im.data,Z=D.data,W=D.width,
  zone=n=>Math.round(Z[((my+(n/cw|0))*W+k*cw+n%cw)*4]/40),cheveu=new Uint8Array(cw*ch);
 for(let n=0;n<cw*ch;n++)cheveu[n]=P[n*4+3]>0&&zone(n)===3?1:0;
 // de dos, cheveux longs et tresse passent devant le col et les épaulières
 const devant=new Uint8Array(cw*ch);
 if(view===1&&(cf||fem))for(let n=0;n<cw*ch;n++){if(!P[n*4+3])continue;const X=n%cw,y=n/cw|0;let pres=false;for(let a=-1;a<=1&&!pres;a++)for(let b=-1;b<=1;b++){const u=X+a,v=y+b;if(u>=0&&u<cw&&v>=30&&v<ch&&cheveu[v*cw+u]){pres=true;break}}
  if(pres&&((cheveu[n]&&y>=30)||(zone(n)===0&&P[n*4]+P[n*4+1]+P[n*4+2]<170)))devant[n]=1}
 mHabille(P,T,E,cheveu,devant);
 x.putImageData(im,0,0);return c}
// image k : matière de la tenue et du bâton derrière, puis corps et bâton (de dos, le bâton passe derrière)
function mFrame(k,eq,id,cf,hair,fem,ne){const view=k/6|0,av=pgVar(eq.a,id),wv=pgVar(eq.w,id),c=pgCv(112,128),x=c.getContext('2d'),body=mBody(k,eq,id,cf,hair,fem,ne),bat=PG.img[ne?'ne_baton':'m_baton'];
 if(av>10)mCell(x,PG.img[mLegNom(fem,ne)],k,3*(av-11));if(wv>10)mCell(x,bat,k,20+wv-10);
 if(view===1){mCell(x,bat,k,wv);x.drawImage(body,0,0)}else{x.drawImage(body,0,0);mCell(x,bat,k,wv)}
 if(ne&&av<=10&&wv<=10)neCrane(x,view,k%6);
 return c}
function mSheet(id,eq,coif,hair,fem,ne){const{cw,ch}=PG_M,cv=pgCv(cw*PG_SLOT.length,ch),cx=cv.getContext('2d'),done={},cf=Math.max(0,Math.min(4,coif|0));
 PG_SLOT.forEach((k,i)=>cx.drawImage(done[k]||(done[k]=mFrame(k,eq,id,cf,hair,fem,ne)),i*cw,0));return cv}
// cavalier : buste d'attente coupé à la selle (la cape et la main restent), jambes du Guerrier, pans de robe sur les cuisses
// cavalière : les cheveux longs et leur contour restent visibles jusqu'à y=111, par-dessus le cheval
function mLongs(garde,D,sx,sy){const S=D.data,W=D.width,chev=new Uint8Array(112*112);
 for(let y=0;y<112;y++)for(let X=0;X<112;X++)if(Math.round(S[((sy+y)*W+sx+X)*4]/40)===3){chev[y*112+X]=1;garde[y*112+X]=1}
 for(let y=0;y<112;y++)for(let X=0;X<112;X++){const j=((sy-128+y)*W+sx+X)*4; /* image : ligne au-dessus des zones */
  if(S[j+3]<128||S[j]+S[j+1]+S[j+2]>=215)continue;
  for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const u=X+a,v=y+b;if(u>=0&&u<112&&v>=0&&v<112&&chev[v*112+u])garde[y*112+X]=1}}}
function mRideSheet(eq,id,coif,hair,fem,ne){const bat=PG.img[ne?'ne_baton':'m_baton'],SEL=PG.img[ne?'ne_selle':'m_selle'];const{cw,ch}=PG_M,cf=Math.max(0,Math.min(4,coif|0)),av=pgVar(eq.a,id),bv=pgVar(eq.b,id),wv=pgVar(eq.w,id),cv=pgCv(cw*PG_SLOT.length,ch),cx=cv.getContext('2d');
 // 0 face, 1 profil, 2 dos : image d'attente
 const views=[2,12+2,8].map((k,v)=>{const my=(cf*2+1)*ch,D=mDonnees(fem,ne),Z=D.data,W=D.width,top=mBody(k,eq,id,cf,hair,fem,ne),t=top.getContext('2d'),im=t.getImageData(0,0,cw,ch),P=im.data,G=mData(SEL,v,21),garde=new Uint8Array(cw*ch);
  for(let y=0;y<ch;y++)for(let X=0;X<cw;X++){const n=y*cw+X,fin=104+Math.round(2.6*Math.sin(X*.52));garde[n]=y<=98||(y<=fin&&Math.round(Z[((my+y)*W+k*cw+X)*4]/40)===2)||(y<=104&&G[n*4+3]>0)?1:0;}
  if(fem)mLongs(garde,D,k*cw,my);
  for(let n=0;n<cw*ch;n++)if(!garde[n])P[n*4+3]=0;
  for(let n=96*cw;n<cw*(ch-1);n++)if(garde[n]&&!garde[n+cw]&&P[n*4+3]){P[n*4]=40;P[n*4+1]=12;P[n*4+2]=48}
  t.putImageData(im,0,0);
  const base=pgCv(cw,ch),b=base.getContext('2d'),jambes=()=>mCell(b,SEL,v,bv),buste=()=>b.drawImage(top,0,0);
  if(v===1){buste();jambes()}else{jambes();buste()}
  if(v<2)mCell(b,SEL,3+v,av);
  const o=pgCv(cw,ch),x=o.getContext('2d');
  if(av>10){const d=pgCv(cw,ch);d.getContext('2d').drawImage(PG.img[mLegNom(fem,ne)],k*cw,3*(av-11)*ch,cw,110,0,0,cw,110);x.drawImage(d,0,-1)}
  if(wv>10)mCell(x,bat,k,20+wv-10,-1);
  if(v===2){mCell(x,bat,k,wv,-1);x.drawImage(base,0,-1)}else{x.drawImage(base,0,-1);mCell(x,bat,k,wv,-1)}
  if(ne&&av<=10&&wv<=10)neCrane(x,[0,2,1][v],2);
  return o});
 PG_SLOT.forEach((k,i)=>cx.drawImage(views[i>=23?1:[3,4,5,8,19,20,21,22].includes(i)?2:0],i*cw,0));return cv}
// ===== v4.6.0 : Rôdeur homme. Planches calculées à l'avance, simplement superposées ici. Colonnes : 18 images de marche puis selle (face, profil, dos).
// perso_r_corps.png : cases 112x128 sans tête, ligne = tenue (0 simple, 1-10 paliers, 11-20 légendaires). perso_r_tetes.png : 18 colonnes ; par coiffure : images, zones des cheveux.
// perso_r_arc.png : cases 144x144 (arc et effets, poing découpé), ligne = arc. perso_r_mat.png : cases 144x144, par tenue légendaire : sol (derrière), matière (devant).
const PG_R={cw:144,feet:136,tete:[2,12,8]};
// v4.6.2 : Rôdeuse (perso_r_f_*.png, même disposition ; arcs et effets repositionnés sur sa silhouette). Gestes prévus en v4.6.3.
function rFrame(c,coif,av,wv,hair,fem){const I=k=>PG.img[(fem?'r_f_':'r_')+k],T=fem?PG.rft:PG.rt;
 const o=pgCv(144,144),x=o.getContext('2d'),t=c<18?c:PG_R.tete[c-18],
  cell=(img,row)=>x.drawImage(img,c*144,row*144,144,144,0,0,144,144);
 if(av>10)cell(I('mat'),2*(av-11));
 x.drawImage(I('corps'),c*112,av*128,112,128,16,16,112,128);
 x.drawImage(pgPaint(T,t*112,coif*256,t*112,coif*256+128,112,128,0,0,hair),16,16);
 if(av>3)x.drawImage(I('epaul'),c*112,(av-4)*128,112,128,16,16,112,128);
 cell(I('arc'),wv);
 if(av>10)cell(I('mat'),2*(av-11)+1);
 return o}
function rSheet(id,eq,coif,hair,fem){const w=PG_R.cw,cf=Math.max(0,Math.min(4,coif|0)),av=pgVar(eq.a,id),wv=pgVar(eq.w,id),cv=pgCv(w*PG_SLOT.length,w),cx=cv.getContext('2d'),done={};
 PG_SLOT.forEach((k,i)=>cx.drawImage(done[k]||(done[k]=rFrame(k,cf,av,wv,hair,fem)),i*w,0));return cv}
function rRideSheet(eq,id,coif,hair,fem){const w=PG_R.cw,cf=Math.max(0,Math.min(4,coif|0)),av=pgVar(eq.a,id),wv=pgVar(eq.w,id),cv=pgCv(w*PG_SLOT.length,w),cx=cv.getContext('2d'),views=[0,1,2].map(v=>rFrame(18+v,cf,av,wv,hair,fem));
 PG_SLOT.forEach((k,i)=>cx.drawImage(views[i>=23?1:[3,4,5,8,19,20,21,22].includes(i)?2:0],i*w,0));return cv}
// v4.6.1 : gestes du Rôdeur. Planches en colonnes rognées ; ligne = tenue (r_act), arc (r_actarc) ou tenue légendaire (r_actmat).
// dos : l'arc est dans le dos (fouille, construction) ; tete : décalage de la tête (image de marche 15) et des épaulières
// cases : 0-1 garde, 2 montée, 3 bandage, 4 arc bandé, 5-6 lâcher, 7-9 victoire, 10 il se baisse, 11-12 fouille, 13-17 marteau
const PG_RA={"dos":[0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1],"tete":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,6],[0,12],[0,12],[0,0],[0,0],[0,0],[0,0],[0,0]],"corps":[[0,57,96,42,40],[57,57,96,42,40],[114,57,96,42,40],[171,57,96,42,40],[228,57,96,42,40],[285,57,96,42,40],[342,57,96,42,40],[399,57,96,42,40],[456,57,96,42,40],[513,57,96,42,40],[570,60,92,42,46],[630,60,86,42,52],[690,60,86,42,52],[750,57,96,42,40],[807,57,96,42,40],[864,57,96,42,40],[921,57,96,42,40],[978,57,96,42,40]],"dessus":[0,0,[1035,18,17,84,92],[1053,21,13,89,82],[1074,21,13,89,82],[1095,21,13,89,82],[1116,21,13,89,82],[1137,72,28,50,73],[1209,68,39,50,62],[1277,68,39,50,62],[1345,65,43,50,79],[1410,54,49,50,85],[1464,60,46,50,85],[1524,68,61,50,40],[1592,61,69,50,32],[1653,93,48,50,53],[1746,94,50,50,73],[1840,82,46,50,55]],"top":[0,0,[1922,44,24,57,84],[1966,38,18,58,82],[2004,32,18,52,82],[2036,29,18,52,82],[2065,28,18,52,82],[2093,8,6,112,73],[2101,8,6,105,62],[2109,8,6,105,62],0,0,0,0,0,0,0,0],"arc":[[0,42,84,74,56],[42,42,84,74,58],[84,39,88,79,50],[123,44,88,87,41],[167,50,84,79,44],[217,41,85,88,42],[258,41,88,87,40],[299,52,82,93,29],[351,53,85,85,14],[404,54,84,85,17],[458,64,76,31,49],[522,64,74,31,56],[586,64,78,31,54],[650,64,76,31,49],[714,64,79,31,45],[778,64,74,31,50],[842,62,78,33,47],[904,64,78,31,48]],"der":[[0,75,93,25,49],[75,75,98,25,44],[150,75,93,25,49],[225,74,95,26,47],[299,75,98,25,44],[374,75,90,25,52],[449,74,93,26,49],[523,75,93,25,49],[598,75,93,25,49],[673,75,90,25,52],[748,75,93,25,49],[823,74,95,26,47],[897,75,90,25,52],[972,75,93,25,49],[1047,75,93,25,49],[1122,74,95,26,47],[1196,75,98,25,44],[1271,75,90,25,52]],"dev":[[1346,46,87,17,47],[1392,51,79,17,56],[1443,50,88,17,47],[1493,51,83,17,49],[1544,51,79,17,56],[1595,50,88,17,47],[1645,45,83,17,50],[1690,46,87,17,47],[1736,50,88,17,47],[1786,50,88,17,47],[1836,46,87,17,50],[1882,51,83,17,58],[1933,50,88,17,56],[1983,46,87,17,47],[2029,50,88,17,47],[2079,51,83,17,49],[2130,51,79,17,56],[2181,50,88,17,47]],"H":[96,88,98]};
const PG_RAF={"dos":[0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1],"tete":[[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,6],[0,12],[0,12],[0,0],[0,0],[0,0],[0,0],[0,0]],"corps":[[0,57,72,42,64],[57,57,72,42,64],[114,57,72,42,64],[171,57,72,42,64],[228,57,72,42,64],[285,57,72,42,64],[342,57,72,42,64],[399,57,72,42,64],[456,57,72,42,64],[513,57,72,42,64],[570,60,68,42,70],[630,60,62,42,76],[690,60,62,42,76],[750,57,72,42,64],[807,57,72,42,64],[864,57,72,42,64],[921,57,72,42,64],[978,57,72,42,64]],"dessus":[0,0,[1035,18,17,84,92],[1053,21,13,89,82],[1074,21,13,89,82],[1095,21,13,89,82],[1116,21,13,89,82],[1137,72,28,50,73],[1209,68,39,50,62],[1277,68,39,50,62],[1345,65,43,50,79],[1410,54,49,50,85],[1464,60,46,50,85],[1524,68,61,50,40],[1592,61,69,50,32],[1653,93,48,50,53],[1746,94,50,50,73],[1840,82,46,50,55]],"top":[0,0,[1922,44,24,57,84],[1966,38,18,58,82],[2004,32,18,52,82],[2036,29,18,52,82],[2065,28,18,52,82],[2093,8,6,112,73],[2101,8,6,105,62],[2109,8,6,105,62],0,0,0,0,0,0,0,0],"arc":[[0,42,84,74,56],[42,42,84,74,58],[84,39,88,79,50],[123,44,88,87,41],[167,50,84,79,44],[217,41,85,88,42],[258,41,88,87,40],[299,52,82,93,29],[351,53,85,85,14],[404,54,84,85,17],[458,64,76,31,49],[522,64,74,31,56],[586,64,78,31,54],[650,64,76,31,49],[714,64,79,31,45],[778,64,74,31,50],[842,62,78,33,47],[904,64,78,31,48]],"der":[[0,75,93,25,49],[75,75,98,25,44],[150,75,93,25,49],[225,74,95,26,47],[299,75,98,25,44],[374,75,90,25,52],[449,74,93,26,49],[523,75,93,25,49],[598,75,93,25,49],[673,75,90,25,52],[748,75,93,25,49],[823,74,95,26,47],[897,75,90,25,52],[972,75,93,25,49],[1047,75,93,25,49],[1122,74,95,26,47],[1196,75,98,25,44],[1271,75,90,25,52]],"dev":[[1346,46,87,17,47],[1392,51,79,17,56],[1443,50,88,17,47],[1493,51,83,17,49],[1544,51,79,17,56],[1595,50,88,17,47],[1645,45,83,17,50],[1690,46,87,17,47],[1736,50,88,17,47],[1786,50,88,17,47],[1836,46,87,17,50],[1882,51,83,17,58],[1933,50,88,17,56],[1983,46,87,17,47],[2029,50,88,17,47],[2079,51,83,17,49],[2130,51,79,17,56],[2181,50,88,17,47]],"H":[72,88,98]}; // v4.6.3 : Rôdeuse (perso_r_f_act*.png), têtes des gestes en colonnes 18 (main arrière en place) et 19 (main partie, cases 2 à 6)
const PG_RW=160,PG_RH=144;
function rActFrame(n,cf,av,wv,hair,fem){const M=fem?PG_RAF:PG_RA,I=k=>PG.img[(fem?'r_f_':'r_')+k],hc=fem?(n>=2&&n<=6?19:18):15,o=pgCv(PG_RW,PG_RH),x=o.getContext('2d'),[tx,ty]=M.tete[n],
  pose=(img,q,row,H)=>{const c=M[q][n];if(c){const[sx,w,h,bx,by]=c;x.drawImage(img,sx,row*M.H[H],w,h,bx,by,w,h)}},
  arc=()=>pose(I('actarc'),'arc',wv,1);
 if(av>10)pose(I('actmat'),'der',av-11,2);
 if(M.dos[n])arc();
 pose(I('act'),'corps',av,0);
 x.drawImage(pgPaint(fem?PG.rft:PG.rt,hc*112,cf*256,hc*112,cf*256+128,112,128,0,0,hair),16+tx,16+ty);
 pose(I('act'),'dessus',av,0);
 if(!M.dos[n])arc();
 pose(I('act'),'top',av,0);
 if(av>3)x.drawImage(I('epaul'),15*112,(av-4)*128,112,128,16+tx,16+ty,112,128);
 if(av>10)pose(I('actmat'),'dev',av-11,2);
 return o}
function rActSheet(id,eq,coif,hair,fem){const cf=Math.max(0,Math.min(4,coif|0)),av=pgVar(eq.a,id),wv=pgVar(eq.w,id),n=PG_RA.tete.length,cv=pgCv(PG_RW*PG_MCOLS,PG_RH*Math.ceil(n/PG_MCOLS)),cx=cv.getContext('2d');
 for(let k=0;k<n;k++)cx.drawImage(rActFrame(k,cf,av,wv,hair,fem),k%PG_MCOLS*PG_RW,(k/PG_MCOLS|0)*PG_RH);
 return cv}
// case à afficher (null : marche ou attente)
function rPose(o,h,mv,fg,tm,onHorse){if(onHorse)return null;
 const a=o.af,s=o.fs||0,vic=a===12;if(!vic)o.rv=null;
 if(vic){if(o.rv==null)o.rv=tm;return tm-o.rv<.11?7:8+((tm/.15|0)&1)}
 if(fg)return a===6?(s<.05?2:s<.1?3:4):a===9?(s<.12?5:6):a===14?8+((tm/.15|0)&1):(tm%.8)<.4?0:1;
 if(a===7&&o.cr){if(o.rf==null||tm-o.rl>.5)o.rf=tm;o.rl=tm;const t=tm-o.rf;return t<.13?10:(t-.13)%.46<.26?11:12}
 if(o.bl&&!mv){let t=(tm+h.id*.13)%.68;const D=[.22,.14,.05,.16,.11];for(let i=0;i<5;i++){if(t<D[i])return 13+i;t-=D[i]}return 17}
 return null}
pgLoad();
