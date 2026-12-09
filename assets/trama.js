(() => {
  document.body.classList.add('js-on');
  const menu = document.querySelector('.menu-toggle');
  const nav = document.getElementById('main-nav');
  if (menu && nav) {
    menu.addEventListener('click', () => {
      const open = menu.getAttribute('aria-expanded') !== 'true';
      menu.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('is-open', open);
    });
  }
  const diagram = document.getElementById('trama-diagram');
  const captions = {
    all: 'Las relaciones importan tanto como los elementos que conectan.',
    practicas: 'Prácticas: recorridos, saberes, trabajo y aprendizaje situado.',
    materiales: 'Materiales: circulación, infraestructura y condiciones ambientales.',
    instituciones: 'Instituciones: coordinación, acuerdos, normas y recursos.'
  };
  if (diagram) {
    document.querySelectorAll('button[data-layer]').forEach(button => {
      button.addEventListener('click', () => {
        const layer = button.dataset.layer;
        diagram.dataset.layer = layer;
        document.querySelectorAll('button[data-layer]').forEach(el => {
          const active = el === button;
          el.classList.toggle('active', active);
          el.setAttribute('aria-pressed', String(active));
        });
        const note = document.getElementById('layer-caption');
        if (note) note.textContent = captions[layer];
      });
    });
  }
  const filterButtons = document.querySelectorAll('[data-country]');
  if (filterButtons.length) {
    filterButtons.forEach(button => button.addEventListener('click', () => {
      const country = button.dataset.country;
      filterButtons.forEach(b => {
        const yes = button === b;
        b.classList.toggle('active', yes);
        b.setAttribute('aria-pressed', String(yes));
      });
      document.querySelectorAll('[data-case-country]').forEach(row => {
        row.hidden = country !== 'Todos' && row.dataset.caseCountry !== country;
      });
    }));
  }
  const sections = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const o = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          o.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -30px 0px', threshold: .08 });
    sections.forEach(section => o.observe(section));
  } else {
    sections.forEach(section => section.classList.add('visible'));
  }
})();

/* TRAMA / static multilingual interface — no external translation services */
(() => {
  const LANGUAGE_OPTIONS = [['es','ES','Español'],['eu','EU','Euskara'],['en','EN','English'],['pt','PT','Português']];
  const TERMS = [["ÍNDICE","AURKIBIDEA","INDEX","ÍNDICE"],["Atlas","Atlasa","Atlas","Atlas"],["Método","Metodoa","Method","Método"],["Investigación","Ikerketa","Research","Investigação"],["Proyectos","Proiektuak","Projects","Projetos"],["Participar","Parte hartu","Participate","Participar"],["Saltar al contenido","Joan edukira","Skip to content","Saltar para o conteúdo"],["ATLAS DE RELACIONES","HARREMANEN ATLASA","ATLAS OF RELATIONS","ATLAS DAS RELAÇÕES"],["INVESTIGACIÓN / TERRITORIO / TÉCNICA","IKERKETA / LURRALDEA / TEKNIKA","RESEARCH / TERRITORY / TECHNOLOGY","PESQUISA / TERRITÓRIO / TÉCNICA"],["LABORATORIO TERRITORIAL / EN DESARROLLO","LURRALDE-LABORATEGIA / GARAPENEAN","TERRITORIAL LAB / IN DEVELOPMENT","LABORATÓRIO TERRITORIAL / EM DESENVOLVIMENTO"],["El territorio","Lurraldea","Territory","O território"],["no es solo","ez da soilik","is not just","não é apenas"],["un","","a","um"],["lugar.","leku bat.","place.","lugar."],["Es una trama de prácticas, materiales, instituciones y tecnologías.","Praktiken, materialen, erakundeen eta teknologien arteko sare bat da.","It is a web of practices, materials, institutions and technologies.","É uma trama de práticas, materiais, instituições e tecnologias."],["Investigamos cómo se producen y circulan las capacidades para transformar territorios sin borrar sus diferencias.","Lurraldeak eraldatzeko gaitasunak nola sortzen eta hedatzen diren ikertzen dugu, haien arteko desberdintasunak ezabatu gabe.","We investigate how capacities to transform territories are created and circulated without erasing their differences.","Investigamos como as capacidades para transformar territórios são produzidas e circulam sem apagar suas diferenças."],["Entrar al Atlas","Atlasera sartu","Enter the Atlas","Entrar no Atlas"],["LÁMINA 00 / SISTEMA DE RELACIONES","00 LAMINA / HARREMAN-SISTEMA","PLATE 00 / SYSTEM OF RELATIONS","PRANCHA 00 / SISTEMA DE RELAÇÕES"],["TRAMA — ESQUEMA","TRAMA — ESKEMA","TRAMA — DIAGRAM","TRAMA — ESQUEMA"],["Todas","Guztiak","All","Todas"],["Prácticas","Praktikak","Practices","Práticas"],["Materiales","Materialak","Materials","Materiais"],["Instituciones","Erakundeak","Institutions","Instituições"],["Las relaciones importan tanto como los elementos que conectan.","Harremanek lotzen dituzten elementuek adina garrantzi dute.","Relationships matter as much as the elements they connect.","As relações importam tanto quanto os elementos que conectam."],["00 PUNTO DE PARTIDA","00 ABIAPUNTUA","00 STARTING POINT","00 PONTO DE PARTIDA"],["PUNTO DE PARTIDA","ABIAPUNTUA","STARTING POINT","PONTO DE PARTIDA"],["TERRITORIO / CONOCIMIENTO / TRANSFERENCIA","LURRALDEA / EZAGUTZA / TRANSFERENTZIA","TERRITORY / KNOWLEDGE / TRANSFER","TERRITÓRIO / CONHECIMENTO / TRANSFERÊNCIA"],["No se transforma aquello que todavía","Ezin da eraldatu oraindik","You cannot transform what you do not yet","Não se transforma aquilo que ainda"],["no se comprende.","ulertzen ez dena.","understand.","não se compreende."],["TRAMA nace de una pregunta por la vida social de los materiales y evoluciona hacia una metodología para estudiar capacidades territoriales, redes de actores y formas situadas de innovación.","TRAMA materialen bizitza sozialari buruzko galdera batetik sortu zen, eta lurralde-gaitasunak, eragileen sareak eta tokian tokiko berrikuntza aztertzeko metodologia bihurtzen ari da.","TRAMA began with a question about the social life of materials and is evolving into a methodology for studying territorial capacities, networks of actors and situated forms of innovation.","A TRAMA nasce de uma pergunta sobre a vida social dos materiais e evolui para uma metodologia de estudo das capacidades territoriais, redes de atores e formas situadas de inovação."],["No ofrecemos una tecnología universal. Construimos conocimiento que pueda orientar decisiones y experimentos en contextos concretos.","Ez dugu teknologia unibertsalik eskaintzen. Testuinguru zehatzetan erabakiak eta esperimentuak gidatzeko ezagutza sortzen dugu.","We do not offer a universal technology. We produce knowledge that can guide decisions and experiments in specific contexts.","Não oferecemos uma tecnologia universal. Produzimos conhecimento capaz de orientar decisões e experiências em contextos concretos."],["Conocer el proyecto","Proiektua ezagutu","About the project","Conhecer o projeto"],["01 ATLAS TERRITORIAL","01 LURRALDE-ATLASA","01 TERRITORIAL ATLAS","01 ATLAS TERRITORIAL"],["ATLAS TERRITORIAL","LURRALDE-ATLASA","TERRITORIAL ATLAS","ATLAS TERRITORIAL"],["ÍNDICE DE LUGARES / ESTADOS EXPLORATORIOS","LEKUEN AURKIBIDEA / AZTERKETA-EGOERAK","INDEX OF PLACES / EXPLORATORY STATUS","ÍNDICE DE LUGARES / ESTADOS EXPLORATÓRIOS"],["Los lugares no son casos intercambiables.","Lekuak ez dira kasu trukagarriak.","Places are not interchangeable cases.","Os lugares não são casos intercambiáveis."],["Un índice de territorios de interés, preguntas y antecedentes. No una colección de diagnósticos terminados.","Intereseko lurralde, galdera eta aurrekarien aurkibidea. Ez da amaitutako diagnostikoen bilduma.","An index of territories of interest, questions and background material—not a collection of completed diagnoses.","Um índice de territórios de interesse, perguntas e antecedentes. Não uma coleção de diagnósticos concluídos."],["05 ámbitos documentados como líneas de interés","05 eremu, interes-ildo gisa dokumentatuak","05 areas documented as lines of interest","05 áreas documentadas como linhas de interesse"],["Leer el atlas","Atlasa irakurri","Read the atlas","Ler o atlas"],["02 EL MÉTODO","02 METODOA","02 THE METHOD","02 O MÉTODO"],["EL MÉTODO","METODOA","THE METHOD","O MÉTODO"],["DEL REGISTRO AL APRENDIZAJE","ERREGISTROTIK IKASKUNTZARA","FROM RECORDING TO LEARNING","DO REGISTRO À APRENDIZAGEM"],["Primero observar.","Lehenik, behatu.","Observe first.","Primeiro, observar."],["Después modelar.","Ondoren, modelizatu.","Then model.","Depois, modelar."],["Luego intervenir.","Azkenik, esku hartu.","Then intervene.","Depois, intervir."],["Seis fases articulan análisis territorial, cartografía de relaciones, codiseño y evaluación. Cada fase tiene productos verificables y criterios de avance.","Sei fasetan antolatzen dira lurralde-analisia, harremanen kartografia, baterako diseinua eta ebaluazioa. Fase bakoitzak emaitza egiaztagarriak eta aurrera egiteko irizpideak ditu.","Six phases connect territorial analysis, relational mapping, co-design and evaluation. Each phase has verifiable outputs and criteria for progress.","Seis fases articulam análise territorial, cartografia das relações, cocriação e avaliação. Cada fase tem produtos verificáveis e critérios de avanço."],["03 ARCHIVO DE PROYECTO","03 PROIEKTUAREN ARTXIBOA","03 PROJECT ARCHIVE","03 ARQUIVO DO PROJETO"],["ARCHIVO DE PROYECTO","PROIEKTUAREN ARTXIBOA","PROJECT ARCHIVE","ARQUIVO DO PROJETO"],["UN ORIGEN MATERIAL","JATORRI MATERIALA","A MATERIAL ORIGIN","UMA ORIGEM MATERIAL"],["De la trazabilidad","Trazabilitatetik","From traceability","Da rastreabilidade"],["a las relaciones.","harremanetara.","to relationships.","às relações."],["La exploración inicial de PET CLOUD puso en primer plano el peso, la ubicación y el recorrido de los materiales. TRAMA amplía la pregunta: ¿qué condiciones sociales e institucionales hacen posible esos flujos?","PET CLOUDen hasierako esplorazioak materialen pisua, kokapena eta ibilbidea jarri zituen erdigunean. TRAMAk galdera zabaltzen du: zer baldintza sozial eta instituzionalek ahalbidetzen dituzte fluxu horiek?","PET CLOUD's initial exploration focused on material weight, location and movement. TRAMA broadens the question: what social and institutional conditions make these flows possible?","A exploração inicial do PET CLOUD destacou o peso, a localização e a circulação dos materiais. A TRAMA amplia a pergunta: que condições sociais e institucionais tornam esses fluxos possíveis?"],["Abrir antecedente","Aurrekaria ireki","Explore the background","Abrir antecedente"],["04 RED DE INVESTIGACIÓN","04 IKERKETA-SAREA","04 RESEARCH NETWORK","04 REDE DE PESQUISA"],["RED DE INVESTIGACIÓN","IKERKETA-SAREA","RESEARCH NETWORK","REDE DE PESQUISA"],["COLABORACIÓN","LANKIDETZA","COLLABORATION","COLABORAÇÃO"],["Un atlas nunca se completa desde","Atlas bat ez da inoiz osatzen","An atlas is never completed from","Um atlas nunca se completa a partir de"],["un solo lugar.","leku bakar batetik.","a single place.","um único lugar."],["Proponer una colaboración","Lankidetza proposatu","Propose a collaboration","Propor uma colaboração"],["Una investigación no termina en sus datos.","Ikerketa ez da datuekin amaitzen.","Research does not end with its data.","Uma pesquisa não termina em seus dados."],["Importa lo que permite pensar, decidir y transformar.","Garrantzitsua da zer pentsatzen, erabakitzen eta eraldatzen uzten digun.","What matters is what it allows us to think, decide and transform.","Importa o que ela permite pensar, decidir e transformar."],["ATLAS DE RELACIONES · EDICIÓN EN DESARROLLO","HARREMANEN ATLASA · GARAPENEAN","ATLAS OF RELATIONS · WORK IN PROGRESS","ATLAS DAS RELAÇÕES · EM DESENVOLVIMENTO"],["Método y límites","Metodoa eta mugak","Method and limitations","Método e limites"],["Código","Kodea","Code","Código"],["Contacto","Kontaktua","Contact","Contato"],["VOLVER ARRIBA","GORa ITZULI","BACK TO TOP","VOLTAR AO TOPO"],["Índice de","Lurraldeen","Index of","Índice de"],["territorios.","aurkibidea.","territories.","territórios."],["EDICIÓN 00 / 2026","00 EDIZIOA / 2026","EDITION 00 / 2026","EDIÇÃO 00 / 2026"],["Cinco líneas de interés; distintos niveles de avance. Una misma disciplina: distinguir evidencia, hipótesis y proyecto.","Bost interes-ildo, garapen-maila desberdinekin. Irizpide bera: ebidentzia, hipotesia eta proiektua bereiztea.","Five lines of interest at different stages. One discipline: distinguishing evidence, hypotheses and projects.","Cinco linhas de interesse em diferentes etapas. Um princípio comum: distinguir evidências, hipóteses e projetos."],["ESTADO DEL ARCHIVO","ARTXIBOAREN EGOERA","ARCHIVE STATUS","ESTADO DO ARQUIVO"],["El Atlas está en construcción. Las fichas actuales no contienen indicadores empíricos normalizados ni resultados científicos validados.","Atlasa eraikitzen ari gara. Oraingo fitxek ez dute adierazle enpiriko normalizaturik, ezta baliozkotutako emaitza zientifikorik ere.","The Atlas is under construction. Current records do not yet contain standardised empirical indicators or validated scientific findings.","O Atlas está em construção. As fichas atuais ainda não contêm indicadores empíricos padronizados nem resultados científicos validados."],["EXPLORAR","AZTERTU","EXPLORE","EXPLORAR"],["SELECCIONAR LOCALIDAD","HAUTATU HERRIA","SELECT LOCATION","SELECIONAR LOCALIDADE"],["Todos / 05","Guztiak / 05","All / 05","Todos / 05"],["Articulación por confirmar","Koordinazioa baieztatzeko","Coordination unconfirmed","Articulação a confirmar"],["Línea de aprendizaje","Ikaskuntza-ildoa","Learning case","Linha de aprendizagem"],["Posible contraste","Kontraste posiblea","Potential comparison","Possível comparação"],["Contexto comparativo","Konparazio-testuingurua","Comparative context","Contexto comparativo"],["Referente exploratorio","Azterketa-erreferentzia","Exploratory reference","Referência exploratória"],["COMPARACIÓN","KONPARAZIOA","COMPARISON","COMPARAÇÃO"],["UNA DECISIÓN METODOLÓGICA","ERABAKI METODOLOGIKO BAT","A METHODOLOGICAL CHOICE","UMA DECISÃO METODOLÓGICA"],["Comparar sin hacer equivalentes lo que no lo es.","Alderatu, baliokideak ez direnak parekatu gabe.","Compare without treating unlike things as equivalent.","Comparar sem tornar equivalentes coisas que não o são."],["Una comuna, una región y un área urbana no son unidades intercambiables. Compararemos indicadores solo cuando sus definiciones, escalas, periodos y coberturas lo permitan.","Udalerri bat, eskualde bat eta hiri-eremu bat ez dira unitate trukagarriak. Adierazleak soilik alderatuko ditugu definizioek, eskalek, aldiek eta estaldurak aukera ematen dutenean.","A municipality, a region and an urban area are not interchangeable units. We will compare indicators only when their definitions, scales, periods and coverage permit it.","Um município, uma região e uma área urbana não são unidades intercambiáveis. Compararemos indicadores apenas quando definições, escalas, períodos e coberturas o permitirem."],["El Atlas incorpora evidencia situada para evitar que la información geográfica o administrativa sustituya la experiencia de las organizaciones.","Atlasak testuinguruko ebidentziak jasotzen ditu, informazio geografiko edo administratiboak erakundeen esperientzia ordezka ez dezan.","The Atlas incorporates situated evidence so that geographical or administrative data do not displace organisations' lived experience.","O Atlas incorpora evidências situadas para evitar que informações geográficas ou administrativas substituam a experiência das organizações."],["Revisar el protocolo","Protokoloa aztertu","Read the protocol","Consultar o protocolo"],["Una forma de","Konplexutasuna","A way of","Uma forma de"],["mirar lo complejo.","aztertzeko modu bat.","seeing complexity.","observar o complexo."],["METODOLOGÍA CIENTÍFICA","METODOLOGIA ZIENTIFIKOA","SCIENTIFIC METHODOLOGY","METODOLOGIA CIENTÍFICA"],["PROTOCOLO / V0.1","PROTOKOLOA / V0.1","PROTOCOL / V0.1","PROTOCOLO / V0.1"],["DISEÑO CIENTÍFICO","DISEINU ZIENTIFIKOA","SCIENTIFIC DESIGN","DESENHO CIENTÍFICO"],["Investigación mixta, multiescalar y comparativa entre casos. Una arquitectura abierta a la crítica, el terreno y la adaptación.","Ikerketa mistoa, eskala anitzekoa eta kasuen arteko konparatiboa. Kritikara, landa-lanera eta egokitzapenera irekia.","Mixed-method, multiscale comparative research. A framework open to criticism, fieldwork and adaptation.","Pesquisa de métodos mistos, multiescalar e comparativa entre casos. Uma estrutura aberta à crítica, ao trabalho de campo e à adaptação."],["ESCALAS","ESKALAK","SCALES","ESCALAS"],["MACRO / MESO / MICRO","MAKRO / MESO / MIKRO","MACRO / MESO / MICRO","MACRO / MESO / MICRO"],["Estructura productiva, políticas, condiciones ambientales y sistemas territoriales de innovación.","Ekoizpen-egitura, politikak, ingurumen-baldintzak eta lurraldeko berrikuntza-sistemak.","Production structures, policy, environmental conditions and territorial innovation systems.","Estrutura produtiva, políticas, condições ambientais e sistemas territoriais de inovação."],["Organizaciones, redes, instituciones, circuitos de cooperación y transferencia.","Erakundeak, sareak, instituzioak eta lankidetza- zein transferentzia-zirkuituak.","Organisations, networks, institutions, and channels of cooperation and transfer.","Organizações, redes, instituições e circuitos de cooperação e transferência."],["Prácticas situadas, trayectorias, conocimientos y relaciones con objetos técnicos.","Praktika kokatuak, ibilbideak, ezagutzak eta objektu teknikoekiko harremanak.","Situated practices, trajectories, knowledge and relationships with technical objects.","Práticas situadas, trajetórias, conhecimentos e relações com objetos técnicos."],["OCHO DIMENSIONES","ZORTZI DIMENTSIO","EIGHT DIMENSIONS","OITO DIMENSÕES"],["MATRIZ DE OBSERVACIÓN","BEHAKETA-MATRIZEA","OBSERVATION MATRIX","MATRIZ DE OBSERVAÇÃO"],["SECUENCIA DE INVESTIGACIÓN","IKERKETA-SEKUENTZIA","RESEARCH SEQUENCE","SEQUÊNCIA DE PESQUISA"],["SEIS FASES / PRODUCTOS VERIFICABLES","SEI FASE / EMAITZA EGIAZTAGARRIAK","SIX PHASES / VERIFIABLE OUTPUTS","SEIS FASES / PRODUTOS VERIFICÁVEIS"],["PROTOCOLOS DE CAMPO","LANDA-PROTOKOLOAK","FIELDWORK PROTOCOLS","PROTOCOLOS DE CAMPO"],["INVESTIGACIÓN SITUADA","IKERKETA KOKATUA","SITUATED RESEARCH","PESQUISA SITUADA"],["Los datos no existen separados de las prácticas que los producen.","Datuak ez dira haiek sortzen dituzten praktiketatik bereiz existitzen.","Data do not exist apart from the practices that produce them.","Os dados não existem separados das práticas que os produzem."],["Las fichas territoriales, entrevistas, observaciones, catastros de actores y encuestas de redes serán instrumentos de trabajo, no adornos para el mapa.","Lurralde-fitxak, elkarrizketak, behaketak, eragileen erroldak eta sare-inkestak lan-tresnak izango dira, ez maparen apaingarriak.","Territorial records, interviews, observations, actor registries and network surveys are research tools, not decorative elements for a map.","Fichas territoriais, entrevistas, observações, cadastros de atores e pesquisas de redes serão instrumentos de trabalho, não ornamentos do mapa."],["La evidencia secundaria deberá contrastarse con testimonios y observación. Los datos no validados no se publicarán como resultados, y las personas involucradas recibirán devolución.","Bigarren mailako ebidentzia lekukotzekin eta behaketarekin egiaztatuko da. Baliozkotu gabeko datuak ez dira emaitza gisa argitaratuko, eta parte-hartzaileek itzulera jasoko dute.","Secondary evidence must be checked against testimony and observation. Unvalidated data will not be published as findings, and participants will receive feedback.","As evidências secundárias devem ser confrontadas com depoimentos e observação. Dados não validados não serão publicados como resultados, e haverá devolutiva às pessoas envolvidas."],["Estado:","Egoera:","Status:","Estado:"],["metodología propuesta; requiere pilotaje, protocolos éticos y revisión externa.","proposatutako metodologia; pilotajea, protokolo etikoak eta kanpo-berrikuspena behar ditu.","proposed methodology; requires piloting, ethical protocols and external review.","metodologia proposta; requer pilotagem, protocolos éticos e revisão externa."],["Caracterizar","Ezaugarritu","Characterise","Caracterizar"],["Cartografiar","Kartografiatu","Map","Cartografar"],["Diagnosticar","Diagnostikatu","Diagnose","Diagnosticar"],["Diseñar","Diseinatu","Design","Projetar"],["Experimentar","Esperimentatu","Experiment","Experimentar"],["Evaluar","Ebaluatu","Evaluate","Avaliar"]];
  const languages = {"eu":1,"en":2,"pt":3};
  const source = new Map(TERMS.map(r => [r[0].replace(/\s+/g,' ').trim(),r]));
  const params = new URLSearchParams(location.search);
  const stored = (()=>{try{return localStorage.getItem('trama.language')}catch(_){return null}})();
  const selected = params.get('lang') || stored || 'es';
  const lang = ['es','eu','en','pt'].includes(selected) ? selected : 'es';
  const original = new WeakMap();
  function label(text) {const r=source.get(text.replace(/\s+/g,' ').trim()); return r && languages[lang] ? r[languages[lang]] : null;}
  function swap(node) {
    if (!node.nodeValue || !node.nodeValue.trim()) return;
    if (!original.has(node)) original.set(node, node.nodeValue);
    const raw = original.get(node), trimmed=raw.trim(), replacement=label(trimmed);
    if (!replacement) return;
    node.nodeValue=raw.slice(0,raw.indexOf(trimmed))+replacement+raw.slice(raw.indexOf(trimmed)+trimmed.length);
  }
  function applyTranslation() {
    document.documentElement.lang=lang;
    document.body.dataset.language=lang;
    if (lang==='es')return;
    const skip=new Set(['SCRIPT','STYLE','NOSCRIPT']);
    const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode(n){
      let p=n.parentElement;
      if (!p || skip.has(p.tagName) || p.closest('[data-no-translate]')) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    }});
    let node; while((node=walker.nextNode()))swap(node);

    // SVG diagram is a labelled conceptual illustration and also follows the selected language.
    const labels = {
      en: {'A / ACTORES':'A / ACTORS','B / DATOS':'B / DATA','C / INSTITUCIONES':'C / INSTITUTIONS','D / RECURSOS':'D / RESOURCES','E / ENTORNO':'E / ENVIRONMENT','F / TRABAJO':'F / WORK','* REPRESENTACIÓN CONCEPTUAL / SIN DATOS MEDIDOS':'* CONCEPTUAL DIAGRAM / NO MEASURED DATA'},
      eu: {'A / ACTORES':'A / ERAGILEAK','B / DATOS':'B / DATUAK','C / INSTITUCIONES':'C / ERAKUNDEAK','D / RECURSOS':'D / BALIABIDEAK','E / ENTORNO':'E / INGURUNEA','F / TRABAJO':'F / LANA','* REPRESENTACIÓN CONCEPTUAL / SIN DATOS MEDIDOS':'* ESKEMA KONTZEPTUALA / NEURTUTAKO DATURIK GABE'},
      pt: {'A / ACTORES':'A / ATORES','B / DATOS':'B / DADOS','C / INSTITUCIONES':'C / INSTITUIÇÕES','D / RECURSOS':'D / RECURSOS','E / ENTORNO':'E / AMBIENTE','F / TRABAJO':'F / TRABALHO','* REPRESENTACIÓN CONCEPTUAL / SIN DATOS MEDIDOS':'* ESQUEMA CONCEITUAL / SEM DADOS MEDIDOS'}
    };
    document.querySelectorAll('#trama-diagram text').forEach(node => {
      const t=node.textContent.trim();
      if(labels[lang] && labels[lang][t])node.textContent=labels[lang][t];
    });
    // Keep internal navigation in the chosen language even on direct access.
    document.querySelectorAll('a[href]').forEach(a=>{
      const raw=a.getAttribute('href');
      if(!raw || raw.startsWith('#') || raw.startsWith('mailto:') || /^https?:/.test(raw))return;
      try{const u=new URL(raw,location.href);if(u.origin!==location.origin)return;u.searchParams.set('lang',lang);a.href=u.pathname+u.search+u.hash;}catch(_){}
    });
  }
  function createSelector() {
    const header=document.querySelector('.top-inner') || document.querySelector('header');
    if(!header)return;
    const container=document.createElement('div');
    container.className='trama-languages';
    const title=document.createElement('span');
    title.className='trama-languages-label';
    title.textContent='IDIOMA';
    const select=document.createElement('select');
    select.className='trama-language-picker';
    select.setAttribute('aria-label','Idioma / Hizkuntza / Language / Idioma');
    LANGUAGE_OPTIONS.forEach(([code,short,name])=>{
      const opt=document.createElement('option'); opt.value=code;opt.textContent=short+' · '+name;select.appendChild(opt);
    });
    select.value=lang;
    select.addEventListener('change',()=>{
      const next=select.value;
      try{localStorage.setItem('trama.language',next);}catch(_){}
      const u=new URL(location.href);
      if(next==='es')u.searchParams.delete('lang');else u.searchParams.set('lang',next);
      location.assign(u.pathname+u.search+u.hash);
    });
    container.append(title,select);
    header.appendChild(container);
  }
  createSelector();
  applyTranslation();
})();

/* TRAMA / public explanatory interactions, December 2026 */
(() => {
 const footer=document.querySelector('.footer-bottom');
 if(footer&&!footer.querySelector('.trama-rights')){
   const rights=document.createElement('span');rights.className='trama-rights';
   rights.innerHTML='© 2026 TRAMA. Todos los derechos reservados. <a href="licencia.html">Licencia de contenidos</a>';
   footer.appendChild(rights);
 }
 const rings=[
 'Las reglas, obligaciones y categorías de mercado se definen en un marco institucional que atraviesa las localidades.',
 'Las infraestructuras de disposición y valorización conectan municipios y actores de la Región Metropolitana.',
 'Puente Alto integra la Provincia Cordillera junto a Pirque y San José de Maipo; esta escala no equivale por sí misma a un circuito único de materiales.',
 'En la comuna se observan prácticas, recorridos, organizaciones y fuentes municipales; su articulación debe investigarse.'
 ];
 document.querySelectorAll('[data-trama-ring]').forEach(button=>button.addEventListener('click',()=>{
   document.querySelectorAll('[data-trama-ring]').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button));});
   const target=document.getElementById('trama-ring-text');if(target)target.textContent=rings[Number(button.dataset.tramaRing)]||rings[0];
 }));
 const stages=[['MATERIAL','Cantidad, composición y destino: lo que habitualmente aparece en los totales agregados.'],['PRÁCTICA','El trabajo, los saberes y los tiempos necesarios para recuperar y clasificar materiales.'],['RELACIÓN','Cooperación, dependencia y coordinación entre personas, organizaciones e instituciones.'],['DECISIÓN','Información contextualizada que puede respaldar decisiones con gobernanza y devolución territorial.']];
 document.querySelectorAll('[data-trama-view]').forEach(button=>button.addEventListener('click',()=>{
   document.querySelectorAll('[data-trama-view]').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button));});
   const t=document.getElementById('trama-view-text'),n=Number(button.dataset.tramaView);if(t&&stages[n]){t.replaceChildren();let label=document.createElement('b');label.textContent='0'+(n+1)+' / '+stages[n][0];let p=document.createElement('p');p.textContent=stages[n][1];t.append(label,p);}
 }));
})();