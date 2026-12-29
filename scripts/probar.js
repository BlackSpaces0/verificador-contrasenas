// Uso: node scripts/probar.js
const fs=require('fs'),path=require('path');
const code=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8').match(/<script>\s*(const D=[\s\S]*?)<\/script>/)[1];
const els={},el=()=>({value:'',style:{setProperty(){},getPropertyValue(){}},dataset:{},children:[],setAttribute(){},appendChild(){}});
const document={getElementById:i=>els[i]??=el(),createElement:el,documentElement:el(),querySelectorAll:()=>[]};
const draw=new Function('document','localStorage','matchMedia',code+';return draw')(document,{getItem:()=>null,setItem(){}},()=>({matches:false}));
let bad=0;
for(const [p,e] of [['password123','Débil'],['Ab1!','Débil'],['Ab1!xy','Media'],['Correcto-Caballo-7','Fuerte']]){
  els.pw.value=p;draw();const r=els.lv.textContent;if(r!==e)bad++;console.log(r===e?'OK ':'FALLA',p,r);
}
process.exit(bad?1:0);
