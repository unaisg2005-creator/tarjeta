/* ¿Me sirve este curso? Todo se calcula en el navegador: no se envía ni se guarda nada. */
(function(){
var F=window.FUENTES;
// Tipos: ok cumple · no falla · ojo aviso · ask falta preguntar · sobra (el curso no hace falta)
function R(t,b,s,src,q){return{t:t,b:b,s:s,src:src||[],q:q}}
var MAYOR={id:'edad',q:'¿Cuántos años tienes?',corta:1,ops:[['no','Menos de 18'],['si','18 o más']]};
var CURSOS={
carretilla:{nombre:'Carretilla',luz:'naranja',legal:'La ley exige formación, pero no hay carné oficial.',ficha:'carretillero.html',
 nota:['Las horas','En general, la norma estatal no fija un mínimo, pero tu convenio puede pedir un curso de prevención con horas fijas. Compara cuántas son de práctica.',['guia']],
 pregs:function(r){var p=[
  {id:'formato',q:'¿Cómo se da el curso?',ops:[['web','Todo por internet'],['mixto','Teoría por internet y prácticas con la máquina'],['pres','Todo presencial, con prácticas'],['ns','No me lo han dicho']]},
  {id:'maquina',q:'¿Practicas con el mismo tipo de carretilla que vas a usar?',ops:[['si','Sí'],['no','No, con otra'],['ns','No lo sé']]},
  {id:'papel',q:'¿Qué te prometen al acabar?',ops:[['cert','Un certificado o diploma del centro'],['oficial','Un «carné oficial» de carretillero'],['ns','No me lo han dicho']]},
  {id:'paga',q:'¿Quién paga el curso?',ops:[['emp','La empresa en la que trabajo'],['yo','Yo, para buscar trabajo'],['yoemp','Yo, porque me lo pide mi empresa']]},MAYOR];
  return r.formato==='web'?p.filter(function(x){return x.id!=='maquina'}):p},
 mira:function(r){var o=[];
  if(r.formato==='web')o.push(R('no','Le faltan las prácticas','La ley pide formación teórica y práctica. Con este curso solo, tu empresa tendría que darte la práctica antes de dejarte la máquina.',['prl19'],'¿Puedo hacer las prácticas con una carretilla? ¿Dónde y cuántas horas?'));
  if(r.formato==='mixto'||r.formato==='pres')o.push(R('ok','Tiene teoría y práctica','Es lo que pide la ley.',['prl19']));
  if(r.formato==='ns')o.push(R('ask','Pregunta si hay prácticas','La ley pide formación teórica y práctica.',['prl19'],'¿El curso incluye prácticas con una carretilla? ¿Cuántas horas?'));
  if(r.maquina==='si')o.push(R('ok','Practicas con tu tipo de máquina','La formación específica se refiere a un equipo concreto.',['guia']));
  if(r.maquina==='no')o.push(R('ojo','La máquina no es la misma','La formación tiene que ser para el equipo que vas a conducir. La empresa tendrá que completarla.',['rd1215','guia'],'¿Podéis añadir prácticas con el tipo de carretilla que voy a usar?'));
  if(r.maquina==='ns')o.push(R('ask','Pregunta con qué máquina practicas','La formación tiene que ser para el equipo que vas a conducir.',['rd1215'],'¿Con qué tipos de carretilla se practica y saldrán escritos en el certificado?'));
  if(r.papel==='cert')o.push(R('ok','No te prometen algo que no existe','El certificado acredita que has hecho el curso. La empresa decide si le basta.',['insst']));
  if(r.papel==='oficial')o.push(R('ojo','Ese carné oficial no existe','El INSST solo reconoce carné oficial en las grúas torre y las móviles autopropulsadas. El curso puede ser bueno, pero el papel no es oficial.',['insst'],'¿Qué organismo oficial expide ese carné?'));
  if(r.papel==='ns')o.push(R('ask','Pregunta qué papel te dan','No será un carné oficial, porque no lo hay para carretillas. Debería decir qué has hecho.',['insst'],'¿Qué certificado dais y qué pone: horas de práctica, tipo de máquina y quién lo firma?'));
  if(r.paga==='emp')o.push(R('ok','Paga la empresa','La formación preventiva de tu puesto no la puedes pagar tú.',['prl19']));
  if(r.paga==='yo')o.push(R('nota','Lo pagas tú para buscar trabajo','Quien te contrate decidirá si el curso es suficiente o si tiene que ampliarlo.',['insst']));
  if(r.paga==='yoemp')o.push(R('ojo','Habla con tu empresa antes de pagar','El coste de la formación preventiva de tu puesto no puede recaer en el trabajador.',['prl19']));
  if(r.edad==='no')o.push(R('no','Con menos de 18 no puedes conducirla en el trabajo','Los menores tienen prohibido conducir vehículos de tracción mecánica.',['insst']));
  if(r.edad==='si')o.push(R('ok','Tienes la edad','A los menores de 18 se les prohíbe.',['insst']));
  return o}},
camion:{nombre:'CAP de camión',luz:'rojo',legal:'La ley exige un carné oficial: permiso C y CAP.',ficha:'camion.html',
 nota:['Además del CAP','Para llevar el camión necesitas el permiso de conducir de su clase.',['c4']],
 pregs:function(r){var p=[
  {id:'tipo',q:'¿Qué curso CAP es?',ops:[['ace','Inicial acelerada'],['ord','Inicial ordinaria'],['con','Formación continua, para renovar'],['ns','No me lo han dicho']]},
  {id:'horas',q:'¿Cuántas horas dura?',corta:1,ops:[['35','35 horas'],['140','140 horas'],['280','280 horas'],['otra','Otra cantidad'],['ns','No me lo han dicho']]},
  {id:'centro',q:'¿El centro está autorizado como empresa CAP?',ops:[['si','Sí, me han dado la autorización'],['no','No'],['ns','No lo sé']]},
  {id:'formato',q:'¿Cómo se da?',ops:[['pres','Todo presencial'],['aula','Una parte por videollamada en directo'],['web','Todo por internet'],['ns','No me lo han dicho']]},
  {id:'uso',q:'¿Para qué vas a conducir el camión?',ops:[['prof','Para trabajar de conductor'],['mat','Para llevar mi material; conducir no es mi trabajo principal'],['rep','Para repartir lo de mi empresa o en venta ambulante; conducir no es mi trabajo principal'],['part','Para un uso particular, sin cobrar']]},
  {id:'tengo',q:'¿Tienes ya alguna de estas cosas?',ops:[['nada','No, ninguna'],['cap','El CAP inicial de mercancías'],['viejo','Un permiso C o C1 de antes del 11 de septiembre de 2009']]}];
  if(r.tipo==='con')p.push({id:'vigor',q:'¿Tienes en vigor un permiso de camión o de autobús?',corta:1,ops:[['si','Sí'],['no','No']]});
  if(r.tipo!=='con')p.push({id:'edad',q:'¿Cuántos años tienes?',ops:[['17','Menos de 18'],['18','De 18 a 20'],['21','21 o más']]});return p},
 mira:function(r){var o=[],H={ace:'140',ord:'280',con:'35'},N={ace:'inicial acelerada',ord:'inicial ordinaria',con:'formación continua'},S={ace:'p6',ord:'p5',con:'p7'},ini=r.tipo==='ace'||r.tipo==='ord';
  var de280=r.tipo==='ord'||(r.tipo!=='ace'&&r.tipo!=='con'&&r.horas!=='35'&&r.horas!=='140'), // es, o puede ser, el de 280 horas
   joven=de280&&(r.edad==='17'||r.edad==='18'),pend=de280&&!r.edad;
  if(r.uso==='part'&&joven)o.push(R('ojo','Para uso particular no hace falta el CAP, pero antes de los 21 sí para sacar el permiso C','De los 18 a los 20 años, el C solo se saca con el CAP de 280 horas'+(r.tipo==='ord'?'.':': confirma que es este.')+' Si te basta un camión de hasta 7.500 kg, para el C1 no lo piden.',['p2','c4']));
  if(r.uso==='part'&&pend)o.push(R('ojo','Para uso particular, depende de tu edad','Contesta la última pregunta: antes de los 21 el CAP de 280 horas puede hacerte falta para sacar el permiso C.',['p2','c4']));
  if(r.uso==='part'&&!joven&&!pend)o.push(R('sobra','Para uso particular no hace falta el CAP','El transporte particular está fuera de esta obligación. El permiso de conducir sí lo necesitas.',['p2']));
  if(r.uso==='mat')o.push(R('ojo','Puede que no necesites el CAP','Quedas fuera si solo llevas material, equipos o maquinaria que usas en tu trabajo y conducir ocupa menos del 30 % de tu trabajo del mes.',['p2']));
  if(r.uso==='rep')o.push(R('ojo','Puede que no necesites el CAP','Quedas fuera si conducir ocupa menos del 30 % de tu trabajo del mes. Si es reparto, además, sin pasar de 100 km alrededor del centro de tu empresa.',['p2']));
  if(r.uso==='prof')o.push(R('ok','Para trabajar de conductor necesitas el CAP','Es obligatorio, salvo los casos que la ley deja fuera.',['p2']));
  if(r.tengo==='viejo'&&r.tipo!=='con')o.push(R(ini?'sobra':'ojo','No te hace falta el CAP inicial','Con un permiso C o C1 de antes del 11 de septiembre de 2009 estás exento. Si no tienes la tarjeta en vigor, te toca el curso de 35 horas.',['p3'],ini?'¿Dais el curso de formación continua de 35 horas?':null));
  if(r.tengo==='cap'&&(joven||pend))o.push(R('ojo','Mira si tu CAP es de 140 o de 280 horas','Si es el de 280, no tienes que repetirlo. Si es el de 140 y tienes menos de 21 años, para sacar el permiso C te hace falta el de 280.',['c4','p3']));
  if(r.tengo==='cap'&&r.tipo!=='con'&&!joven&&!pend)o.push(R(ini?'sobra':'ojo','El CAP inicial ya lo tienes','No hay que repetirlo. Lo que se renueva cada 5 años es la formación continua, de 35 horas.',['p3','p7'],ini?'¿Dais el curso de formación continua de 35 horas?':null));
  if(r.tipo==='con'&&r.tengo==='nada')o.push(R('no','Antes necesitas el CAP inicial','El curso de 35 horas es solo para quien ya lo tiene o está exento de él.',['p7','p3'],'¿Dais el CAP inicial de 140 horas o de 280?'));
  if(r.tipo==='con'&&(r.tengo==='cap'||r.tengo==='viejo'))o.push(R('ok','Te toca este curso','Es el que se repite cada 5 años. Mejor en los 12 meses antes de que caduque la tarjeta: si lo haces antes, los 5 años cuentan desde el curso.',['p7','p20']));
  if(r.vigor==='si')o.push(R('ok','Tienes el permiso en vigor','Sin él no se puede hacer este curso.',['p7']));
  if(r.vigor==='no')o.push(R('no','Sin el permiso en vigor no puedes hacer este curso','Solo pueden hacerlo quienes tienen un permiso de camión o autobús vigente.',['p7']));
  if(r.tipo==='ns')o.push(R('ask','Pregunta qué modalidad es','Hay tres: inicial de 140 horas, inicial de 280 y continua de 35. No sirven para lo mismo.',['p5','p6','p7'],'¿Es CAP inicial acelerado, inicial ordinario o formación continua?'));
  if(H[r.tipo]&&r.horas){ if(r.horas===H[r.tipo])o.push(R('ok','Las horas cuadran','La '+N[r.tipo]+' son '+H[r.tipo]+' horas.',[S[r.tipo]]));
   else if(r.horas==='ns')o.push(R('ask','Pregunta las horas','La '+N[r.tipo]+' tiene que durar '+H[r.tipo]+' horas.',[S[r.tipo]],'¿Son '+H[r.tipo]+' horas en total?'));
   else o.push(R('no','Las horas no cuadran','La '+N[r.tipo]+' tiene que durar '+H[r.tipo]+' horas.',[S[r.tipo]],'¿Por qué no son '+H[r.tipo]+' horas? ¿Qué modalidad es?'))}
  if(r.tipo==='ns'&&r.horas==='otra')o.push(R('no','Esas horas no son de ningún CAP','Los cursos duran 35, 140 o 280 horas.',['p5','p6','p7'],'¿Qué curso es exactamente y está homologado como CAP?'));
  if(r.tipo==='ns'&&r.horas==='ns')o.push(R('ask','Pregunta las horas','Los cursos CAP duran 35, 140 o 280 horas.',['p5','p6','p7'],'¿Cuántas horas dura en total?'));
  if(r.tipo==='ns'&&(r.horas==='35'||r.horas==='140'||r.horas==='280'))o.push(R('ojo','Por las horas, parece '+{35:'la formación continua',140:'la inicial acelerada',280:'la inicial ordinaria'}[r.horas],(r.horas==='35'&&r.tengo==='nada'?'Si lo es, no te vale: antes necesitas el CAP inicial. ':'')+'Confírmalo con la escuela antes de pagar.',[{35:'p7',140:'p6',280:'p5'}[r.horas]]));
  if(r.centro==='si')o.push(R('ok','El centro está autorizado','Solo las empresas CAP autorizadas pueden dar estos cursos.',['p8']));
  if(r.centro==='no')o.push(R('no','Sin autorización, el curso no vale','Solo las empresas CAP autorizadas pueden darlo.',['p8']));
  if(r.centro==='ns')o.push(R('ask','Pide la autorización del centro','Solo las empresas CAP autorizadas pueden dar estos cursos.',['p8'],'¿Me enseñáis vuestra autorización como empresa CAP y la homologación de este curso?'));
  if(r.formato==='pres')o.push(R('ok','Es presencial','Las clases presenciales y las prácticas son obligatorias.',[r.tipo==='con'?'p7':'p4']));
  if(r.formato==='web')o.push(R('no','No se puede hacer todo por internet','Las prácticas son siempre en persona y el curso tiene que incluir clases presenciales.',r.tipo==='con'?['p7']:['p4','p23'],'¿Qué partes son presenciales y dónde se hacen?'));
  if(r.formato==='aula'){ if(ini)o.push(R('ask','Pregunta cuántas horas son por videollamada','El máximo es '+(r.tipo==='ace'?'92 de las 140':'166 de las 280')+'. Las prácticas y el examen, siempre en persona.',['p23'],'¿Cuántas horas son por videollamada? ¿Y cuántas al volante?'));
   else if(r.tipo==='con')o.push(R('no','El curso de 35 horas no se puede dar por videollamada','La norma lo permite en el CAP inicial. En este, solo si la Dirección General de Transporte lo autoriza por una emergencia, como mucho 30 días cada vez.',['p23','p25'],'¿Se puede hacer entero en persona? Y si no, ¿qué resolución de la Dirección General permite ahora la videollamada?'));
   else o.push(R('ask','La videollamada depende del curso','En el CAP inicial tiene un máximo de horas. En el de 35 horas solo cabe en casos excepcionales.',['p23','p25'],'¿Cuántas horas son por videollamada?'))}
  if(r.formato==='ns')o.push(R('ask','Pregunta qué parte es presencial','Las prácticas son siempre en persona.',['p4'],'¿Qué parte es presencial y cuántas horas voy a conducir?'));
  if(r.tipo!=='con'){
   if(r.edad==='17')o.push(R('ojo','Aún no puedes llevar camiones','El curso puedes hacerlo sin tener todavía el permiso. El permiso C1 empieza a los 18 años. El C, a los 21, o a los 18 con el CAP de 280 horas.',['c4','p5','p6']));
   if(r.edad==='18'&&r.tipo==='ord')o.push(R('ok','Con este CAP puedes sacar el C desde los 18','Es la ventaja de la modalidad de 280 horas.',['c4']));
   if(r.edad==='18'&&r.tipo==='ace')o.push(R('ojo','Con este CAP no tendrás el permiso C hasta los 21','Con 18 años puedes sacar el C1, para camiones de hasta 7.500 kg. Para el C a tu edad hace falta el CAP de 280 horas.',['c4'],'¿Dais también el CAP inicial ordinario, de 280 horas?'));
   if(r.edad==='18'&&r.tipo==='ns')o.push(R('ojo','A tu edad importa la modalidad','Para el permiso C antes de los 21 hace falta el CAP de 280 horas.',['c4']));
   if(r.edad==='21')o.push(R('ok','Tienes edad para el permiso C','Se pide tener 21 años, o 18 con el CAP de 280 horas.',['c4']))}
  return o}},
grua:{nombre:'Grúa torre',luz:'rojo',legal:'La ley exige un carné oficial.',ficha:'grua-torre.html',
 nota:['Además del curso','Hazte el examen médico antes de apuntarte al examen oficial: Galicia lo pide con la solicitud y Baleares, justo después de aprobar. Con todo aprobado, hay que pedir el carné.',['gal','bal']],
 pregs:function(){return[
  {id:'horas',q:'¿Cuántas horas dura?',ops:[['200','200 o más, con 150 de práctica'],['menos','Menos de 200'],['ns','No me lo han dicho']]},
  {id:'prac',q:'¿Con qué se practica?',ops:[['grua','Con una grúa torre de verdad'],['simu','Solo con simulador o vídeos'],['ns','No me lo han dicho']]},
  {id:'centro',q:'¿El centro está habilitado en la comunidad donde da el curso?',ops:[['si','Sí, me lo han enseñado'],['no','No'],['ns','No lo sé']]},
  {id:'final',q:'¿Qué consigues al acabar el curso?',ops:[['dip','Un certificado para ir al examen oficial'],['dir','El carné directamente, sin examen'],['ns','No me lo han dicho']]},
  {id:'exp',q:'¿Has manejado ya grúas torre y una empresa te lo certifica?',corta:1,ops:[['no','No'],['si','Sí']]},
  {id:'eso',q:'¿Tienes la ESO o un título equivalente?',corta:1,ops:[['si','Sí'],['no','No']]},MAYOR]},
 mira:function(r){var o=[];
  if(r.horas==='200')o.push(R('ok','Las horas cuadran','El mínimo son 200: 50 de teoría y 150 de práctica.',['g']));
  if(r.horas==='menos'){ if(r.exp==='si')o.push(R('ojo','Con experiencia puede bastar un curso más corto','Como poco, 65 horas: 50 de teoría y 15 de práctica. La norma habla de acreditarlo «en el plazo de un año»: confírmalo con tu comunidad.',['g'],'¿Son al menos 50 horas de teoría y 15 de práctica? ¿Acepta la comunidad este curso reducido con mi experiencia?'));
   else if(r.exp==='no')o.push(R('no','Faltan horas','El curso tiene que durar al menos 200: 50 de teoría y 150 de práctica.',['g'],'¿Por qué son menos de 200 horas?'));
   else o.push(R('ojo','Son menos horas de las normales','El mínimo son 200, salvo si puedes acreditar experiencia. Contesta esa pregunta más abajo.',['g']))}
  if(r.horas==='ns')o.push(R('ask','Pregunta las horas','Tienen que ser al menos 200: 50 de teoría y 150 de práctica.',['g'],'¿Cuántas horas son de teoría y cuántas de práctica?'));
  if(r.prac==='grua')o.push(R('ok','Practicas con una grúa torre','El programa oficial incluye manejarla.',['g']));
  if(r.prac==='simu')o.push(R('no','Hay que manejar una grúa de verdad','El programa oficial incluye manejar una grúa torre y otra autodesplegable, y el centro tiene que disponer de ellas.',['g'],'¿Dónde están las grúas con las que se practica?'));
  if(r.prac==='ns')o.push(R('ask','Pregunta con qué grúa practicas','El centro tiene que disponer de grúas torre para el curso.',['g'],'¿Con qué grúas se practica y dónde están?'));
  if(r.centro==='si')o.push(R('ok','El centro está habilitado','Tiene que haber presentado una declaración responsable en la comunidad donde da el curso.',['g']));
  if(r.centro==='no')o.push(R('no','Ese curso no te abre el examen','Solo cuenta el de una entidad habilitada ante la comunidad autónoma.',['g']));
  if(r.centro==='ns')o.push(R('ask','Pide el justificante del centro','Tiene que haber presentado una declaración responsable en la comunidad donde da el curso.',['g'],'¿Me enseñáis la declaración responsable presentada en la comunidad?'));
  if(r.final==='dip')o.push(R('ok','Después hay examen oficial','Por la vía del curso, el examen de la comunidad es obligatorio.',['g']));
  if(r.final==='dir')o.push(R('no','Un curso no da el carné por sí solo','El carné lo expide la comunidad y, por la vía del curso, hay que aprobar su examen. Sin él solo están la FP, el certificado de profesionalidad, la certificación acreditada o el título de otro país de la UE.',['g'],'¿Por qué vía se consigue el carné sin examen y quién lo expide?'));
  if(r.final==='ns')o.push(R('ask','Pregunta qué pasa al acabar','El carné lo expide la comunidad, no la escuela.',['g'],'¿Este curso me permite presentarme al examen oficial de la comunidad? ¿Está incluida la tasa?'));
  if(r.exp==='si'&&r.horas==='200')o.push(R('ojo','Quizá te baste con menos práctica','Con experiencia certificada, la práctica puede bajar a 15 horas. Pregúntalo en tu comunidad.',['g'],'¿Dais el curso reducido para gruistas con experiencia?'));
  if(r.eso==='si')o.push(R('ok','Tienes los estudios que piden','La ESO o un título equivalente a efectos laborales.',['g']));
  if(r.eso==='no')o.push(R('no','Sin la ESO no puedes ir por la vía del curso','Necesitas ese título, uno equivalente a efectos laborales, u otra de las vías de la norma.',['g']));
  if(r.edad==='no')o.push(R('ojo','El carné no te lo dan hasta los 18','Ser mayor de edad es requisito para tenerlo.',['g']));
  if(r.edad==='si')o.push(R('ok','Tienes la edad','Basta con ser mayor de edad.',['g']));
  return o}}};

var f=document.getElementById('f'),P=document.getElementById('pregs'),S=document.getElementById('res'),barra=document.getElementById('barra'),B=document.querySelector('.barra'),BT=document.getElementById('barra-t'),cur=null,resp={};
function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;')}
function fuentes(l){return l.map(function(k){return'<a class="f" href="'+F[k][1].replace(/&/g,'&amp;')+'" target="_blank" rel="noopener">'+esc(F[k][0])+'</a>'}).join(' ')}
function torre(c){return'<span class="torre chica" aria-hidden="true"><i class="tapa"></i>'+['rojo','naranja','amarillo','blanco'].map(function(x){return'<i class="m '+x+(x===c?' on':'')+'"></i>'}).join('')+'<i class="pie"></i></span>'}
function pinta(){ // preguntas: solo se añade o quita la que cambia
 var l=CURSOS[cur].pregs(resp),ids=l.map(function(p){return cur+'-'+p.id});
 [].slice.call(P.children).forEach(function(n){if(ids.indexOf(n.dataset.id)<0)n.remove()});
 l.forEach(function(p){if(P.querySelector('[data-id="'+cur+'-'+p.id+'"]'))return;
  var d=document.createElement('fieldset');d.dataset.id=cur+'-'+p.id;
  d.innerHTML='<legend>'+esc(p.q)+'</legend><div class="ops'+(p.corta?' corta':'')+'">'+p.ops.map(function(o){return'<label><input type="radio" name="'+p.id+'" value="'+o[0]+'"'+(resp[p.id]===o[0]?' checked':'')+'><span>'+esc(o[1])+'</span></label>'}).join('')+'</div>';P.appendChild(d)});
 return l}
function plural(n,a,b){return n+' '+(n===1?a:b)}
function calc(){
 var c=CURSOS[cur],l=pinta(),faltan=l.filter(function(p){return!resp[p.id]}).length,vis={};l.forEach(function(p){vis[p.id]=resp[p.id]});
 var o=c.mira(vis);if(o.some(function(x){return x.t==='sobra'}))o=o.filter(function(x){return x.t==='sobra'});
 var n={ok:0,no:0,ojo:0,ask:0,sobra:0,nota:0};o.forEach(function(x){n[x.t]++});
 var t,s;
 if(!o.length){t='Contesta y lo miramos';s='El resultado va cambiando con cada respuesta.'}
 else if(n.sobra){t='Este curso no te hace falta';s='Mira el motivo antes de pagar.'}
 else if(n.no){t='Así no te sirve';s=plural(n.no,'punto no cumple','puntos no cumplen')+' lo que pide la norma.'}
 else if(faltan){t='De momento, nada en contra';s='Aún no es un sí: te '+(faltan===1?'falta 1 pregunta':'faltan '+faltan+' preguntas')+'.'}
 else if(n.ask){t='Aún no lo pagues';s=(n.ask===1?'Falta 1 respuesta':'Faltan '+n.ask+' respuestas')+' de la escuela.'}
 else if(n.ojo){t='Te puede servir, con un aviso';s='No falla nada, pero lee lo que va marcado con «!».'}
 else{t='Cumple lo que hemos mirado';s='Con lo que has marcado, no falla nada de lo que pide la norma.'}
 if((n.sobra||n.no)&&faltan)s+=' Te '+(faltan===1?'falta 1 pregunta':'faltan '+faltan+' preguntas')+' por contestar.';
 var ord={sobra:0,no:1,ojo:2,ask:3,nota:4,ok:5};o.sort(function(a,b){return ord[a.t]-ord[b.t]});
 var nom={sobra:'Aviso',no:'No cumple',ojo:'Aviso',ask:'Por preguntar',nota:'Nota',ok:'Cumple'};
 var qs=o.map(function(x){return x.q}).filter(function(q,i,a){return q&&a.indexOf(q)===i});
 S.innerHTML='<div class="cab-r">'+torre(c.luz)+'<div><h2>'+t+'</h2><p>'+s+'</p><p class="legal">'+c.nombre+'. '+c.legal+' <a href="'+c.ficha+'" target="_blank" rel="noopener">Ver la ficha</a></p></div></div>'+
 (o.length?'<ul class="res">'+o.map(function(x){return'<li class="'+(x.t==='sobra'?'ojo':x.t)+'"><b><span class="vh">'+nom[x.t]+': </span>'+esc(x.b)+'</b><span>'+esc(x.s)+' '+fuentes(x.src)+'</span></li>'}).join('')+'</ul>':'')+
 (qs.length?'<div class="preg-e"><h3>Pregúntale esto a la escuela</h3><ol>'+qs.map(function(q){return'<li>'+esc(q)+'</li>'}).join('')+'</ol></div>':'')+
 (o.length?'<p class="nota"><b>'+c.nota[0]+'.</b> '+c.nota[1]+' '+fuentes(c.nota[2])+'</p><div class="acc" style="margin-top:18px">'+(qs.length?'<button type="button" id="copia">Copiar las preguntas</button>':'')+'<button type="button" class="sec" id="otra">Empezar de nuevo</button></div>':'');
 B.hidden=!o.length;document.body.classList.toggle('con-barra',!!o.length);
 BT.textContent=t+(faltan&&!n.no&&!n.sobra?' ('+(l.length-faltan)+' de '+l.length+')':'');
 document.getElementById('aviso').textContent=o.length?t+'. '+s:'';S._qs=qs;ver();
}
function ver(){ // la barra solo sale cuando el veredicto no está a la vista
 var ancha=innerWidth>899,e=(ancha&&S.querySelector('.cab-r'))||document.getElementById('resultado'),r=e.getBoundingClientRect();
 B.style.visibility=r.top<innerHeight-80&&r.bottom>(ancha?40:0)?'hidden':''}
function vacio(){S.innerHTML='<h2>Aquí verás el resultado</h2><p style="margin-top:10px">Elige primero el curso que te ofrecen.</p>';document.getElementById('aviso').textContent='';B.hidden=true;document.body.classList.remove('con-barra')}
function elige(c){cur=c;try{history.replaceState(null,'','?curso='+c)}catch(e){}resp={};P.innerHTML='';calc()}
f.addEventListener('change',function(e){if(e.target.name==='curso')return elige(e.target.value);resp[e.target.name]=e.target.value;calc()});
f.addEventListener('submit',function(e){e.preventDefault()});
S.addEventListener('click',function(e){
 if(e.target.id==='otra'){f.reset();cur=null;resp={};P.innerHTML='';try{history.replaceState(null,'',location.pathname)}catch(x){}vacio();var i=f.querySelector('input');i.focus({preventScroll:true});document.querySelector('h1').scrollIntoView();return}
 if(e.target.id==='copia'){var b=e.target,t=S._qs.map(function(q){return'- '+q}).join('\n');
  function ya(ok){b.textContent=ok?'Copiadas':'No se han podido copiar';setTimeout(function(){b.textContent='Copiar las preguntas'},2000)}
  if(navigator.clipboard)navigator.clipboard.writeText(t).then(function(){ya(true)},function(){ya(false)});else ya(false)}});
B.addEventListener('click',function(e){e.preventDefault();var r=document.getElementById('resultado');r.scrollIntoView();r.focus({preventScroll:true})});
addEventListener('scroll',ver,{passive:true});addEventListener('resize',ver);
var q=new URLSearchParams(location.search).get('curso'),ini=q&&CURSOS.hasOwnProperty(q)&&f.querySelector('input[value="'+q+'"]');
f.reset();if(ini){ini.checked=true;elige(q)}else vacio();
})();
