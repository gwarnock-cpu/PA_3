import {calcAll} from './calc.js';
window.calc=function(){const g=id=>{let v=document.getElementById(id).value;return v==''?null:parseFloat(v)};
let r=calcAll({pa:g('pa'),tempC:g('temp'),toWeight:g('tow'),ldWeight:g('ldw'),wind:g('wind'),da:g('da')});
['to_gr','to_50','as','ld_gr','ld_50','roc'].forEach(k=>document.getElementById(k).textContent=(r[k]??'-'));};