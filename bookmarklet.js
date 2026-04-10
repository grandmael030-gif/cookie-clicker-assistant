// Cookie Clicker Pro Assistant - Bookmarklet Version
// Minified version for bookmarklet use

javascript:(function(){
  if(window.cca)return;
  window.cca={autoClicker:false,autoGolden:false,autoWrinklers:false,autoBuy:false,clickSpeed:10,ci:null,chi:null};
  const C=window.cca;
  
  function h(a){switch(a){case'ac':C.autoClicker=!C.autoClicker;u();break;case'ag':C.autoGolden=!C.autoGolden;break;case'aw':C.autoWrinklers=!C.autoWrinklers;break;case'ab':C.autoBuy=!C.autoBuy;break;case'pw':Game.wrinklers.forEach(w=>w.close===1&&(w.hp=0));break;case'bb':const b=calculateBestBuy();b&&buyItem(b);break;case'cg':Game.shimmers.forEach(s=>(s.type==='golden'||s.type==='wrath')&&s.pop());break;case'cs':navigator.clipboard.writeText(Game.WriteSave(1)),Game.Notify('CCA','Save copiée!',[16,5]);break;case'sp':const g=Game.Objects['Wizard tower']?.minigame;if(g){const s=g.spells;g.magic>=s['force the hand of fate'].costMin&&g.castSpell(s['force the hand of fate'])}break;default:if(a.startsWith('ss:'))C.clickSpeed=parseInt(a.split(':')[1]),u()}}
  
  function u(){C.ci&&clearInterval(C.ci),C.ci=null;C.autoClicker&&(C.ci=setInterval(()=>Game?.BigCookie?.click(),Math.max(1,1000/C.clickSpeed)))}
  
  function calculateBestBuy(){if(!Game?.ObjectsById)return null;let best=null,bestEff=0;Game.ObjectsById.forEach((obj,id)=>{if(obj.locked)return;const cost=obj.getPrice(),cps=obj.cps(obj),eff=cps/cost;eff>bestEff&&Game.cookies>=cost&&(bestEff=eff,best={id,name:obj.name,cost})});return best}
  
  function buyItem(item){item&&Game.ObjectsById[item.id].buy()}
  
  C.chi=setInterval(()=>{if(!Game)return;C.autoGolden&&Game.shimmers.forEach(s=>(s.type==='golden'||s.type==='wrath')&&s.pop());C.autoWrinklers&&Game.wrinklers?.forEach(w=>w.close===1&&w.sucked>0&&(w.hp=0));if(C.autoBuy){const b=calculateBestBuy();b&&Game.cookies>=b.cost&&buyItem(b)}},100);
  
  document.addEventListener('keydown',e=>{if(!e.ctrlKey||!e.shiftKey)return;switch(e.key.toLowerCase()){case'a':e.preventDefault(),C.autoClicker=!C.autoClicker,u();break;case'g':e.preventDefault(),Game.wrinklers.forEach(w=>w.close===1&&(w.hp=0));break;case'b':e.preventDefault(),h('bb');break}});
  
  window.cca.handle=h;
  window.cca.stats=function(){const b=calculateBestBuy();let t='-';if(b&&Game.cookiesPs>0){const n=b.cost-Game.cookies,s=Math.ceil(n/Game.cookiesPs);t=s<60?s+'s':s<3600?Math.ceil(s/60)+'m':(s/3600).toFixed(1)+'h'}return{cookies:Game.cookies,cps:Game.cookiesPs,bestBuy:b?.name||'-',timeToBuy:t}};
  
  Game.Notify('CCA','Cookie Clicker Assistant actif! Ctrl+Shift+A: Auto-click',[16,5]);
  console.log('[CCA] Injected!');
})();
