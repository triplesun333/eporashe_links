
const view=document.querySelector('.view');
function responsive(){view.classList.toggle('mobile',innerWidth<=680);view.classList.toggle('desktop',innerWidth>680)}
responsive();addEventListener('resize',responsive);
const rec=[['モイストクレンジングプラス','ジェルの質感や使い方をご相談ください。'],['ピューローションオメガ','化粧水の使用感やうるおいケアの方法をご相談ください。'],['リンプル','美容液の使い方や普段のお手入れへの取り入れ方をご相談ください。'],['スタッフに相談','スタッフと一緒に普段のお手入れを見直しましょう。']];
const packImgs=document.querySelectorAll('.official-pack img');
function showRec(i){const r=document.querySelector('#result');r.innerHTML='';if(i<3&&packImgs[i]){const im=document.createElement('img');im.src=packImgs[i].src;im.alt=rec[i][0];r.appendChild(im);}const d=document.createElement('div');d.innerHTML='<span class="rec-name"></span><span></span>';d.querySelector('.rec-name').textContent=rec[i][0];d.lastChild.textContent=rec[i][1];r.appendChild(d);}
document.querySelectorAll('[name=skin]').forEach(x=>x.onchange=()=>showRec(+x.value));
showRec(0);
