<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Quiz NTICx 4º año</title>
<style>
  *{box-sizing:border-box}
  body{margin:0;font-family:system-ui,Segoe UI,Roboto,Arial,sans-serif;background:#14213d;color:#14213d;min-height:100vh;padding:16px}
  main{max-width:640px;margin:0 auto;background:#fff;border-radius:16px;padding:22px}
  h1{margin:0 0 6px;font-size:1.6rem}
  h2{font-size:1.25rem;line-height:1.35}
  label{display:block;font-weight:600;margin:16px 0 6px}
  input,select{width:100%;padding:12px;font-size:1rem;border:2px solid #c9d1e3;border-radius:10px;background:#fff}
  button{display:block;width:100%;margin-top:10px;padding:14px;font-size:1.05rem;border-radius:10px;border:2px solid #c9d1e3;background:#f4f6fb;color:#14213d;text-align:left;cursor:pointer}
  button:disabled{cursor:default;opacity:1}
  button.principal{background:#fca311;border-color:#fca311;font-weight:700;text-align:center;margin-top:20px}
  button.bien{background:#d8f3dc;border-color:#2d6a4f}
  button.mal{background:#ffe0e0;border-color:#c1121f}
  .info{display:flex;justify-content:space-between;gap:8px;font-size:.9rem;color:#51607f}
  .barra{height:8px;background:#e5e9f2;border-radius:4px;margin-top:8px;overflow:hidden}
  .barra div{height:100%;background:#fca311}
  .explica{margin-top:14px;padding:12px;border-radius:10px;background:#eef2ff;line-height:1.4}
  .puntaje{font-size:3rem;font-weight:800;text-align:center;margin:10px 0}
  li{margin-bottom:12px;line-height:1.4}
</style>
</head>
<body>
<main id="app"><noscript>Este visor no ejecuta el juego. Abrilo con un navegador (Chrome, Firefox o Edge).</noscript></main>

<script>
// =====================================================================
// PREGUNTAS: podés editarlas, borrarlas o agregar más.
// Formato: ["Pregunta", "RESPUESTA CORRECTA", "incorrecta", "incorrecta", "incorrecta", "Explicación"],
// La correcta va SIEMPRE primera: el juego mezcla las opciones solo.
// =====================================================================
const PREGUNTAS = {
"Tecnología": [
 ["¿Qué es la tecnología?","Conocimientos y técnicas para crear soluciones a necesidades","Solamente los aparatos electrónicos modernos","El estudio de los fenómenos de la naturaleza","La conexión de computadoras a Internet","La tecnología usa conocimientos para resolver necesidades. No es solo electrónica."],
 ["¿Cuál de estos objetos es un producto tecnológico?","Una cuchara","Una piedra en el río","Una nube","Un árbol silvestre","Fue diseñada y fabricada por personas para cubrir una necesidad."],
 ["¿Cuál suele ser el punto de partida de un proyecto tecnológico?","Detectar una necesidad o un problema","Vender el producto terminado","Fabricar muchas unidades","Hacer la publicidad","Primero se identifica qué hay que resolver y después se diseña."],
 ["¿Qué significa la sigla TIC?","Tecnologías de la Información y la Comunicación","Técnicas de Internet y Computación","Tecnologías Integradas de Control","Trabajo Informático Colaborativo","Las TIC sirven para crear, guardar, procesar y transmitir información."]
],
"Innovación": [
 ["¿Qué es innovar?","Introducir cambios que aportan una mejora y se llegan a usar","Copiar un producto sin modificarlo","Descubrir una ley de la naturaleza","Repetir siempre el mismo procedimiento","Una idea se vuelve innovación cuando se aplica y aporta valor."],
 ["¿Cuál es un ejemplo de innovación?","Pasar del teléfono fijo al teléfono inteligente","Comprar otro cuaderno igual al anterior","Cambiar la pila de un control remoto","Guardar una herramienta en su lugar","El teléfono inteligente cambió la forma de comunicarse y trabajar."],
 ["Mejorar de a poco un producto que ya existe es una innovación...","Incremental","Radical","Científica","Artesanal","La incremental mejora lo existente; la radical crea algo muy distinto."],
 ["¿En qué se diferencia una invención de una innovación?","La innovación se aplica y se adopta; la invención puede quedar en idea","La invención siempre es digital y la innovación no","La innovación es siempre más antigua","No hay ninguna diferencia entre ellas","Un invento puede no usarse nunca; la innovación llega a las personas."]
],
"Ciencia": [
 ["¿Cuál es el objetivo principal de la ciencia?","Conocer y explicar la realidad","Fabricar productos para vender","Reparar aparatos averiados","Diseñar la publicidad de un invento","La ciencia busca comprender; la tecnología busca resolver necesidades."],
 ["¿Qué es una hipótesis?","Una explicación posible que se debe poner a prueba","Una ley que ya no se puede discutir","Un instrumento de laboratorio","El informe final de una investigación","Se comprueba o se descarta mediante observaciones y experimentos."],
 ["¿Cuál de estas actividades es principalmente científica?","Investigar por qué los metales conducen la electricidad","Cambiar un enchufe roto","Armar un mueble con instrucciones","Instalar un programa","Busca explicar un fenómeno."],
 ["¿Cómo se relacionan la ciencia y la tecnología?","Se ayudan mutuamente para avanzar","No tienen ninguna relación","La tecnología reemplaza a la ciencia","La ciencia solo usa tecnología antigua","La ciencia aporta conocimiento y la tecnología aporta herramientas para investigar."]
],
"Técnica": [
 ["¿Qué es una técnica?","Un procedimiento para realizar una tarea y lograr un resultado","Una teoría sobre el origen del universo","Cualquier máquina con pantalla","Un tipo de programa informático","La técnica es el saber hacer."],
 ["¿Cuál es un ejemplo de técnica?","La forma de soldar dos cables","El soldador eléctrico","El cable de cobre","La fábrica de cables","La técnica es el modo de hacer; el soldador es una herramienta."],
 ["¿Cómo se transmitían muchas técnicas artesanales?","Observando y practicando junto a alguien con experiencia","Mediante tutoriales en video","Por correo electrónico","Con programas de simulación","El aprendiz miraba y repetía lo que hacía el maestro."],
 ["¿Qué diferencia principal hay entre técnica y tecnología?","La tecnología suma conocimiento sistemático y diseño a las técnicas","La técnica es digital y la tecnología es manual","La técnica es siempre más nueva","Son exactamente lo mismo","La tecnología estudia, planifica y mejora las técnicas y los productos."]
],
"Datos e información": [
 ["¿Qué es un dato?","Un valor o símbolo que por sí solo dice poco","Un mensaje ya interpretado y útil","Un programa para hacer cálculos","Un dispositivo de almacenamiento","Ejemplo: \"38\" solo no dice si es edad, talle o temperatura."],
 ["¿Cuál de estas opciones es información?","El paciente tiene 38 °C de fiebre","38","°C","F, 3, 8","Son datos organizados en un contexto que les da sentido."],
 ["¿Cuál es el orden habitual del procesamiento?","Entrada, proceso y salida","Salida, entrada y proceso","Proceso, salida y entrada","Salida, proceso y entrada","Ingresan datos, se procesan y se obtiene un resultado."],
 ["¿Cuál es la unidad mínima de información digital?","Bit","Byte","Píxel","Kilobyte","Un bit vale 0 o 1. Ocho bits forman un byte."]
],
"Ofimática": [
 ["¿Qué es la ofimática?","El uso de herramientas informáticas para tareas de oficina","La reparación de computadoras","El diseño de circuitos electrónicos","La automatización de una vivienda","Incluye escribir documentos, calcular y preparar presentaciones."],
 ["¿Qué programa conviene para calcular promedios de notas?","Una planilla de cálculo","Un procesador de texto","Un editor de imágenes","Un navegador web","Las planillas usan fórmulas, como las de Excel o Google Sheets."],
 ["¿Cuál de estos es un procesador de texto?","Writer","Calc","Impress","Paint","En LibreOffice, Writer es para textos, Calc para cálculos e Impress para presentaciones."],
 ["En una planilla, ¿qué es una celda?","La intersección de una fila y una columna","Un conjunto de varias hojas","La barra donde están los menús","Un gráfico insertado en la hoja","Cada celda tiene una dirección, por ejemplo B3."]
],
"Domótica": [
 ["¿Qué es la domótica?","La automatización y el control de una vivienda","La fabricación de robots industriales","El estudio de las redes sociales","El diseño de programas de oficina","Controla luces, temperatura, seguridad y más."],
 ["¿Cuál es un ejemplo de domótica?","Luces que se encienden al detectar movimiento","Una linterna que se prende con un botón","Una ventana que se abre a mano","Un reloj de arena","El sistema actúa automáticamente según lo que detecta."],
 ["En un sistema domótico, ¿qué hace un sensor?","Capta información del ambiente","Ejecuta la acción final","Guarda los muebles","Genera la electricidad de la casa","Mide luz, temperatura, humedad o movimiento."],
 ["¿Cuál de estos es un actuador?","El motor que sube una persiana","El detector de humo","El sensor de temperatura","El medidor de luz ambiente","El actuador realiza la acción que ordena el sistema."]
],
"PC": [
 ["¿Qué significa PC?","Computadora personal (Personal Computer)","Programa de Control","Procesador Central","Panel de Configuración","Es una computadora pensada para el uso individual."],
 ["¿Cuál de estas es una computadora portátil?","Notebook","Torre de escritorio","Monitor","Impresora","La notebook integra pantalla, teclado y batería."],
 ["¿Qué necesita una PC para funcionar?","Hardware y software","Solo hardware","Solo software","Solo conexión a Internet","Las partes físicas necesitan programas que les indiquen qué hacer."],
 ["¿Qué componente alimenta con energía a una PC de escritorio?","La fuente de alimentación","La memoria RAM","La placa de red","El disipador","La fuente adapta la corriente de la red para los componentes."]
],
"Hardware": [
 ["¿Qué es el hardware?","Las partes físicas de la computadora","Los programas instalados","Los archivos guardados","Las páginas de Internet","Es todo lo que se puede tocar."],
 ["¿Qué componente ejecuta las instrucciones de los programas?","El microprocesador (CPU)","El disco rígido","El monitor","El gabinete","La CPU realiza los cálculos y coordina las operaciones."],
 ["¿Qué memoria pierde su contenido al apagar el equipo?","La RAM","El disco SSD","El pendrive","El disco rígido","La RAM es volátil: guarda lo que se está usando en ese momento."],
 ["¿En qué placa se conectan los componentes principales?","Placa madre","Placa de video","Placa de sonido","Placa de red","La placa madre comunica todas las partes."]
],
"Software": [
 ["¿Qué es el software?","Los programas y las instrucciones que usa la computadora","Los cables y conectores","Las piezas dentro del gabinete","Los dispositivos externos","Es la parte lógica, que no se puede tocar."],
 ["¿Cuál de estos es un sistema operativo?","Linux","Word","Chrome","Photoshop","El sistema operativo administra el hardware y permite usar otros programas."],
 ["Un antivirus es un software...","Utilitario","Operativo","De programación","De entretenimiento","Sirve para proteger y mantener el equipo."],
 ["¿Qué caracteriza al software libre?","Se puede usar, estudiar, modificar y compartir","Siempre se vende más caro","No se puede copiar","Solo funciona con Internet","Libre no significa necesariamente gratis: se refiere a esas libertades."]
],
"Periféricos": [
 ["¿Cuál es un periférico de entrada?","Teclado","Monitor","Parlantes","Proyector","Permite ingresar datos a la computadora."],
 ["¿Cuál es un periférico de salida?","Impresora","Mouse","Micrófono","Teclado","Muestra o entrega los resultados."],
 ["¿Cuál es un periférico de entrada y salida?","Pantalla táctil","Escáner","Parlantes","Cámara web","Muestra imágenes y también recibe los toques."],
 ["¿Cuál es un periférico de almacenamiento?","Pendrive","Joystick","Auriculares","Proyector","Guarda archivos para usarlos después."]
]
};

const MEZCLA = 15; // cantidad de preguntas en el modo "Todos los temas"

// ============ De acá para abajo es el funcionamiento del juego ============
const app = document.getElementById("app");
let nombre = "", tema = "", ronda = [], n = 0, aciertos = 0, errores = [];

function el(etiqueta, texto, clase){
  const e = document.createElement(etiqueta);
  if (texto !== undefined) e.textContent = texto;
  if (clase) e.className = clase;
  return e;
}
function mezclar(a){
  a = a.slice();
  for (let i = a.length - 1; i > 0; i--){
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function boton(texto, accion, clase){
  const b = el("button", texto, clase);
  b.onclick = accion;
  return b;
}

function inicio(){
  app.replaceChildren(el("h1", "Quiz NTICx"), el("p", "4º año · Elegí un tema y poné a prueba lo que sabés."));
  const lNom = el("label", "Tu nombre"); lNom.htmlFor = "nombre";
  const inNom = el("input"); inNom.id = "nombre"; inNom.value = nombre; inNom.maxLength = 40;
  const lTema = el("label", "Tema"); lTema.htmlFor = "tema";
  const sel = el("select"); sel.id = "tema";
  ["Todos los temas", ...Object.keys(PREGUNTAS)].forEach(t => sel.add(new Option(t, t)));
  if (tema) sel.value = tema;
  app.append(lNom, inNom, lTema, sel, boton("Empezar", () => {
    nombre = inNom.value.trim();
    if (!nombre){ inNom.focus(); inNom.placeholder = "Escribí tu nombre para empezar"; return; }
    tema = sel.value;
    empezar();
  }, "principal"));
}

function empezar(){
  const lista = tema === "Todos los temas" ? Object.values(PREGUNTAS).flat() : PREGUNTAS[tema];
  ronda = mezclar(lista);
  if (tema === "Todos los temas") ronda = ronda.slice(0, MEZCLA);
  n = 0; aciertos = 0; errores = [];
  pregunta();
}

function pregunta(){
  const fila = ronda[n];
  const [texto, correcta] = fila;
  const explicacion = fila[fila.length - 1];
  const info = el("div", undefined, "info");
  info.append(el("span", "Pregunta " + (n + 1) + " de " + ronda.length), el("span", "Aciertos: " + aciertos));
  const barra = el("div", undefined, "barra"), avance = el("div");
  avance.style.width = (n / ronda.length * 100) + "%";
  barra.append(avance);
  app.replaceChildren(info, barra, el("h2", texto));

  const botones = mezclar(fila.slice(1, -1)).map(op => boton(op, function(){
    botones.forEach(b => { b.disabled = true; if (b.textContent === correcta) b.className = "bien"; });
    const ok = op === correcta;
    if (ok) aciertos++;
    else { this.className = "mal"; errores.push({texto, correcta, explicacion}); }
    app.append(
      el("div", (ok ? "✔ ¡Correcto! " : "✘ No es esa. ") + explicacion, "explica"),
      boton(n + 1 < ronda.length ? "Siguiente" : "Ver resultado", () => {
        n++;
        n < ronda.length ? pregunta() : final();
      }, "principal")
    );
    app.lastChild.scrollIntoView({block: "nearest"});
  }));
  app.append(...botones);
  window.scrollTo(0, 0);
}

function final(){
  const porc = Math.round(aciertos / ronda.length * 100);
  const mensaje = porc >= 80 ? "¡Excelente!" : porc >= 60 ? "¡Muy bien! Repasá los errores." : "A repasar y volver a intentar.";
  app.replaceChildren(
    el("h1", "Resultado de " + nombre),
    el("p", "Tema: " + tema + " · " + new Date().toLocaleDateString("es-AR")),
    el("div", aciertos + " / " + ronda.length, "puntaje"),
    el("p", porc + "% de aciertos. " + mensaje)
  );
  if (errores.length){
    app.append(el("h2", "Para repasar"));
    const ul = el("ul");
    errores.forEach(e => {
      const li = el("li");
      li.append(el("strong", e.texto), el("br"), document.createTextNode("Respuesta: " + e.correcta + ". " + e.explicacion));
      ul.append(li);
    });
    app.append(ul);
  }
  app.append(
    boton("Jugar de nuevo", empezar, "principal"),
    boton("Cambiar tema o jugador", inicio, "principal")
  );
  window.scrollTo(0, 0);
}

inicio();
</script>
</body>
</html>
