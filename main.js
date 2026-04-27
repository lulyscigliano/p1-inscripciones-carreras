// Autoras: Lara Reyes - Lucero Scigliano
window.addEventListener("load", inicio);
let sistema = new Sistema();

function inicio() {
  document.getElementById("botonDatos").addEventListener("click", mostrarDatos);
  document
    .getElementById("botonEstadisticas")
    .addEventListener("click", mostrarEstadisticas);

  document
    .getElementById("agregarCarrera")
    .addEventListener("click", agregarCarrera);
  document
    .getElementById("agregarPatrocinador")
    .addEventListener("click", agregarPatrocinador);
  document
    .getElementById("agregarCorredor")
    .addEventListener("click", agregarCorredor);
  document
    .getElementById("inscribir")
    .addEventListener("click", inscribir);

  document
    .getElementById("selectCarreraConsulta")
    .addEventListener("change", consultarInscriptos);
  document
    .getElementById("ordenarPorNombre")
    .addEventListener("change", consultarInscriptos);
  document
    .getElementById("ordenarPorNumero")
    .addEventListener("change", consultarInscriptos);

  document
    .getElementById("radioCarreras")
    .addEventListener("change", dibujarMapa);
  document
    .getElementById("radioInscripciones")
    .addEventListener("change", dibujarMapa);

  configurarEstadoInicial();
  actualizar();
}

// Navegación
function configurarEstadoInicial() {
  let seccionDatos = document.getElementById("datosTitulo").parentElement;
  let seccionEstadisticas = document.getElementById("estadisticasTitulo").parentElement;

  seccionDatos.style.display = "block";
  seccionEstadisticas.style.display = "none";

  document.getElementById("botonDatos").classList.add("boton-activo");
  document.getElementById("botonEstadisticas").classList.remove("boton-activo");
}

function mostrarDatos() {
  let seccionDatos = document.getElementById("datosTitulo").parentElement;
  let seccionEstadisticas = document.getElementById("estadisticasTitulo").parentElement;

  seccionDatos.style.display = "block";
  seccionEstadisticas.style.display = "none";

  document.getElementById("botonDatos").classList.add("boton-activo");
  document.getElementById("botonEstadisticas").classList.remove("boton-activo");
}

function mostrarEstadisticas() {
  let seccionDatos = document.getElementById("datosTitulo").parentElement;
  let seccionEstadisticas = document.getElementById("estadisticasTitulo").parentElement;

  seccionDatos.style.display = "none";
  seccionEstadisticas.style.display = "block";

  document.getElementById("botonEstadisticas").classList.add("boton-activo");
  document.getElementById("botonDatos").classList.remove("boton-activo");
  
  actualizarEstadisticas();
  consultarInscriptos();
  dibujarMapa();
}

// Sección de Datos
function agregarCarrera(event) {
  event.preventDefault();

  let nombre = document.getElementById("nombreCarrera").value.trim();
  let departamento = document.getElementById("departamento").value;
  let fecha = document.getElementById("fecha").value;
  let cupo = document.getElementById("cupo").value;

  if (!nombre) {
    alert("Complete el nombre de la carrera");
    return;
  }
  if (!fecha) {
    alert("Complete la fecha de la carrera");
    return;
  }
  let fechaCarrera = new Date(fecha);
  let hoy = new Date();
  hoy.setHours(0, 0, 0, 0);
  if (fechaCarrera < hoy) {
    alert("La fecha de la carrera no puede ser en el pasado");
    return;
  }
  if (!cupo) {
    alert("Complete el cupo de la carrera");
    return;
  }
  let cupoNumero = Number(cupo);
  if (cupoNumero < 1) {
    alert("El cupo mínimo es de 1 participante");
    document.getElementById("cupo").value = "1";
    return;
  }
  if (cupoNumero > 1000) {
    alert("El cupo máximo es de 1000 participantes");
    document.getElementById("cupo").value = "1000";
    return;
  }
  
  let carreraExistente = sistema.carreras.find((c) => c.nombre.toLowerCase() === nombre.toLowerCase());
  if (carreraExistente) {
    alert("Ya existe una carrera con ese nombre");
    return;
  }

  let nuevaCarrera = new Carrera(nombre, departamento, fecha, cupoNumero);
  sistema.carreras.push(nuevaCarrera);
  document.getElementById("nombreCarrera").value = "";
  document.getElementById("fecha").value = "";
  document.getElementById("cupo").value = "30";
  alert("Carrera agregada correctamente");
  actualizar();
}

function agregarPatrocinador(event) {
  event.preventDefault();

  let nombre = document.getElementById("nombrePatrocinador").value.trim();
  let rubro = document.getElementById("rubro").value;

  if (!nombre) {
    alert("Complete el nombre del patrocinador");
    return;
  }
  
  let carrerasSeleccionadas = [];
  for (let i = 0; i < sistema.carreras.length; i++) {
    let checkbox = document.getElementById("carrera_" + i);
    if (checkbox && checkbox.checked) {
      let carrera = sistema.carreras.find((c) => c.nombre === checkbox.value);
      if (carrera) {
        carrerasSeleccionadas.push(carrera);
      }
    }
  }
  
  if (carrerasSeleccionadas.length === 0) {
    alert("Seleccione al menos una carrera para patrocinar");
    return;
  }

  let patrocinadorExistente = sistema.patrocinadores.find(
    (p) => p.nombre.toLowerCase() === nombre.toLowerCase()
  );
  
  if (patrocinadorExistente) {
    patrocinadorExistente.actualizarDatos(rubro, carrerasSeleccionadas);
    alert("Patrocinador actualizado correctamente");
  } else {
    let nuevoPatrocinador = new Patrocinador(nombre, rubro, carrerasSeleccionadas);
    sistema.patrocinadores.push(nuevoPatrocinador);
    alert("Patrocinador agregado correctamente");
  }

  document.getElementById("nombrePatrocinador").value = "";
  document.getElementById("rubro").selectedIndex = 0;
  for (let i = 0; i < sistema.carreras.length; i++) {
    let checkbox = document.getElementById("carrera_" + i);
    if (checkbox) {
      checkbox.checked = false;
    }
  }

  actualizar();
}

function agregarCorredor(event) {
  event.preventDefault();

  let nombre = document.getElementById("nombreCorredor").value.trim();
  let edad = document.getElementById("edad").value;
  let cedula = document.getElementById("cedula").value.trim();
  let fechaFicha = document.getElementById("fechaVencimiento").value;

  let radioElite = document.getElementById("tipoElite");
  let radioComun = document.getElementById("tipoComun");
  let tipo = "comun";
  
  if (radioElite && radioElite.checked) {
    tipo = "elite";
  } else if (radioComun && radioComun.checked) {
    tipo = "comun";
  }

  if (!nombre) {
    alert("Complete el nombre del corredor");
    return;
  }
  if (!edad) {
    alert("Complete la edad");
    return;
  }
  let edadNumero = Number(edad);
  if (edadNumero < 18) {
    alert("La edad mínima es 18 años");
    return;
  }
  if (edadNumero > 100) {
    alert("La edad máxima permitida es 100 años");
    return;
  }
  if (!cedula) {
    alert("Complete la cédula");
    return;
  }
  
  let cedulaExistente = sistema.corredores.find((c) => c.cedula === cedula);
  if (cedulaExistente) {
    alert("Ya existe un corredor con esa cédula");
    return;
  }
  if (!fechaFicha) {
    alert("Complete la fecha de vencimiento de ficha médica");
    return;
  }

  let nuevoCorredor = new Corredor(nombre, edadNumero, cedula, fechaFicha, tipo);
  sistema.corredores.push(nuevoCorredor);

  document.getElementById("nombreCorredor").value = "";
  document.getElementById("edad").value = "";
  document.getElementById("cedula").value = "";
  document.getElementById("fechaVencimiento").value = "";
  document.getElementById("tipoComun").checked = true;
  document.getElementById("tipoElite").checked = false;

  alert("Corredor agregado correctamente");
  actualizar();
}

function inscribir(event) {
  event.preventDefault();

  let comboCorredores = document.getElementById("selectCorredores");
  let comboCarreras = document.getElementById("inscripcionesCarreras");

  let nombreCorredor = comboCorredores.value;
  let nombreCarrera = comboCarreras.value;
  let corredor = sistema.corredores.find((c) => c.nombre === nombreCorredor);
  let carrera = sistema.carreras.find((c) => c.nombre === nombreCarrera);

  if (!corredor || !carrera) {
    alert("Error: No se encontraron los datos seleccionados");
    return;
  }

  if (!corredor.fichaMedicaVigente(carrera.fecha)) {
    alert("La ficha médica del corredor no está vigente para la fecha de la carrera");
    return;
  }
  if (!sistema.cupoDisponible(carrera)) {
    alert("No hay cupo disponible en esta carrera");
    return;
  }
  if (sistema.yaInscripto(corredor, carrera)) {
    alert("El corredor ya está inscripto en esta carrera");
    return;
  }

  let numeroConsecutivo = sistema.obtenerSiguienteNumero(carrera);
  let nuevaInscripcion = new Inscripcion(corredor, carrera, numeroConsecutivo);
  sistema.inscripciones.push(nuevaInscripcion);

  let mensaje = "Inscripción realizada correctamente!\n\n";
  mensaje += "Nombre: " + corredor.nombre + "\n";
  mensaje += "Carrera: " + carrera.nombre + "\n";
  mensaje += "¿Descargar comprobante?\nAceptar = Descargar PDF";

  if (confirm(mensaje)) {
    generarPDFInscripcion(nuevaInscripcion);
  }
  
  actualizar();
}

function generarPDFInscripcion(inscripcion) {
  let jsPDF = window.jspdf.jsPDF;
  let doc = new jsPDF();

  let departamentoMap = {
    1: "Montevideo", 2: "Canelones", 3: "Maldonado", 4: "Rocha", 5: "Treinta y Tres",
    6: "Cerro Largo", 7: "Rivera", 8: "Artigas", 9: "Salto", 10: "Paysandú",
    11: "Río Negro", 12: "Soriano", 13: "Colonia", 14: "San José", 15: "Flores",
    16: "Florida", 17: "Lavalleja", 18: "Durazno", 19: "Tacuarembó"
  };

  let patrocinadoresCarrera = sistema.patrocinadores.filter((p) =>
    p.carrerasPatrocinadas.includes(inscripcion.carrera)
  );

  doc.setFillColor(249, 247, 238);
  doc.rect(0, 0, 210, 297, 'F');

  doc.setFillColor(76, 175, 80);
  doc.rect(0, 0, 210, 35, 'F');

  doc.setFont("helvetica", "bold");
  doc.setFontSize(16);
  doc.setTextColor(255, 255, 255);
  doc.text("COMPROBANTE DE INSCRIPCIÓN", 105, 20, { align: "center" });
 
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text("Sitio de Corredores - Uruguay", 105, 28, { align: "center" });

  doc.setFillColor(213, 244, 212);
  doc.rect(15, 45, 180, 35, 'F');
  doc.setDrawColor(69, 160, 73);
  doc.setLineWidth(0.5);
  doc.rect(15, 45, 180, 35, 'S');

  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(76, 175, 80);
  doc.text("DATOS DE LA CARRERA", 20, 53);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(40, 40, 40);
  doc.text("Nombre: " + inscripcion.carrera.nombre, 20, 60);
  doc.text("Departamento: " + departamentoMap[inscripcion.carrera.departamento], 20, 66);
  doc.text("Fecha: " + new Date(inscripcion.carrera.fecha).toLocaleDateString("es-UY"), 20, 72);
  doc.text("Cupo: " + inscripcion.carrera.cupo + " participantes", 20, 78);

  doc.setFillColor(166, 216, 166);
  doc.rect(15, 90, 180, 50, 'F');
  doc.setDrawColor(69, 160, 73);
  doc.rect(15, 90, 180, 50, 'S');

  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(76, 175, 80);
  doc.text("DATOS DEL CORREDOR", 20, 98);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(40, 40, 40);
  doc.text("Nombre: " + inscripcion.corredor.nombre, 20, 105);
  doc.text("Edad: " + inscripcion.corredor.edad + " años", 20, 111);
  doc.text("Cédula: " + inscripcion.corredor.cedula, 20, 117);
  doc.text("Ficha Médica: " + inscripcion.corredor.fechaFicha.toLocaleDateString("es-UY"), 20, 123);
  
  let tipoTexto = inscripcion.corredor.tipo === "elite" ? "Deportista de Élite" : "Deportista Común";
  doc.text("Tipo: " + tipoTexto, 20, 129);

  doc.setFillColor(76, 175, 80);
  doc.rect(15, 150, 180, 25, 'F');
  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.setTextColor(255, 255, 255);
  doc.text("NÚMERO DE INSCRIPCIÓN: " + inscripcion.numero, 105, 167, { align: "center" });

  doc.setFillColor(240, 244, 212);
  doc.rect(15, 185, 180, 40, 'F');
  doc.setDrawColor(69, 160, 73);
  doc.rect(15, 185, 180, 40, 'S');

  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(76, 175, 80);
  doc.text("PATROCINADORES", 20, 193);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(40, 40, 40);

  if (patrocinadoresCarrera.length > 0) {
    let yPos = 200;
    patrocinadoresCarrera.forEach(patrocinador => {
      doc.text("• " + patrocinador.nombre + " (" + patrocinador.rubro + ")", 25, yPos);
      yPos += 6;
    });
  } else {
    doc.text("Esta carrera no cuenta con patrocinadores.", 20, 200);
  }

  doc.setFont("helvetica", "italic");
  doc.setFontSize(8);
  doc.setTextColor(120, 120, 120);
  let fechaHoy = new Date().toLocaleDateString("es-UY");
  let horaHoy = new Date().toLocaleTimeString("es-UY");
  doc.text("Generado el: " + fechaHoy + " " + horaHoy, 105, 270, { align: "center" });
  
  doc.setDrawColor(76, 175, 80);
  doc.setLineWidth(1);
  doc.line(15, 275, 195, 275);

  let nombreArchivo = "Inscripcion_" + inscripcion.corredor.nombre.replace(/\s+/g, '_') + "_" + inscripcion.carrera.nombre.replace(/\s+/g, '_') + ".pdf";
  doc.save(nombreArchivo);
}

// Actualización y carga de datos
function actualizar() {
  cargarComboCarreras();
  cargarComboCorredores();
  cargarComboCarrerasConsulta();
  actualizarEstadisticas();
  dibujarMapa();
}

function cargarComboCarreras() {
  let combo = document.getElementById("inscripcionesCarreras");
  combo.innerHTML = "";

  if (sistema.carreras.length === 0) {
    let opcionVacia = document.createElement("option");
    opcionVacia.value = "";
    opcionVacia.textContent = "No hay carreras registradas";
    opcionVacia.disabled = true;
    opcionVacia.selected = true;
    combo.appendChild(opcionVacia);
  } else {
    sistema.carreras.forEach(carrera => {
      let opcion = document.createElement("option");
      opcion.value = carrera.nombre;
      opcion.textContent = carrera.nombre;
      combo.appendChild(opcion);
    });
  }

  let containerPatrocinadores = document.getElementById("patrocinadoresCarreras");
  containerPatrocinadores.innerHTML = "";

  if (sistema.carreras.length === 0) {
    let mensajeDiv = document.createElement("div");
    mensajeDiv.className = "carrera-option";
    mensajeDiv.textContent = "No hay carreras registradas";
    mensajeDiv.style.fontStyle = "italic";
    mensajeDiv.style.color = "#777";
    containerPatrocinadores.appendChild(mensajeDiv);
  } else {
    for (let i = 0; i < sistema.carreras.length; i++) {
      let carrera = sistema.carreras[i];

      let div = document.createElement("div");
      div.className = "carrera-option";

      let checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.id = "carrera_" + i;
      checkbox.value = carrera.nombre;
      checkbox.name = "carrerasPatrocinadas";
      checkbox.className = "checkbox-carrera";

      let label = document.createElement("label");
      label.htmlFor = "carrera_" + i;
      label.textContent = carrera.nombre;

      div.appendChild(checkbox);
      div.appendChild(label);

      containerPatrocinadores.appendChild(div);
    }
  }
}

function cargarComboCorredores() {
  let combo = document.getElementById("selectCorredores");
  combo.innerHTML = "";

  if (sistema.corredores.length === 0) {
    let opcionVacia = document.createElement("option");
    opcionVacia.value = "";
    opcionVacia.textContent = "No hay corredores registrados";
    opcionVacia.disabled = true;
    opcionVacia.selected = true;
    combo.appendChild(opcionVacia);
  } else {
    sistema.corredores.forEach(corredor => {
      let opcion = document.createElement("option");
      opcion.value = corredor.nombre;
      opcion.textContent = corredor.nombre + " - " + corredor.cedula;
      combo.appendChild(opcion);
    });
  }
}

function cargarComboCarrerasConsulta() {
  let combo = document.getElementById("selectCarreraConsulta");
  combo.innerHTML = "";

  if (sistema.carreras.length === 0) {
    let opcionVacia = document.createElement("option");
    opcionVacia.value = "";
    opcionVacia.textContent = "No hay carreras registradas";
    opcionVacia.disabled = true;
    opcionVacia.selected = true;
    combo.appendChild(opcionVacia);
  } else {
    let carrerasOrdenadas = [...sistema.carreras].sort((a, b) =>
      a.nombre.localeCompare(b.nombre)
    );

    carrerasOrdenadas.forEach(carrera => {
      let opcion = document.createElement("option");
      opcion.value = carrera.nombre;
      opcion.textContent = carrera.nombre;
      combo.appendChild(opcion);
    });
  }
}

// Sección de Estadísticas
function actualizarEstadisticas() {
  let promedio = sistema.promedioInscriptosPorCarrera();
  let carrerasConMas = sistema.carrerasConMasInscriptos();
  let carrerasSin = sistema.carrerasSinInscriptos();
  let porcentajeElite = sistema.porcentajeCorredoresElite();

  actualizarDatosGenerales(promedio, carrerasConMas, carrerasSin, porcentajeElite);
}

function actualizarDatosGenerales(promedio, carrerasConMas, carrerasSin, porcentajeElite) {
  let elementoPromedio = document.getElementById("promedioInscriptos");
  elementoPromedio.textContent = promedio > 0
    ? "Promedio de inscriptos por carrera: " + promedio
    : "Promedio de inscriptos por carrera: sin datos";

  let elementoCarrerasConMas = document.getElementById("carrerasConMasInscriptos");
  elementoCarrerasConMas.textContent = "Carrera/s con más inscriptos:";
  
  let lista1 = document.getElementById("listaCarrerasConMas");
  lista1.innerHTML = "";
  if (carrerasConMas.length > 0) {
    carrerasConMas.forEach(carrera => {
      let inscriptosCarrera = sistema.inscripciones.filter(
        (i) => i.carrera === carrera
      ).length;
      let li = document.createElement("li");
      li.textContent = carrera.nombre + " en " + carrera.departamento + " el " + carrera.fecha.toLocaleDateString("es-UY") + " Cupo: " + carrera.cupo + " inscriptos: " + inscriptosCarrera;
      lista1.appendChild(li);
    });
  } else {
    let li = document.createElement("li");
    li.textContent = "sin datos";
    lista1.appendChild(li);
  }

  let elementoCarrerasSin = document.getElementById("carrerasSinInscriptos");
  elementoCarrerasSin.textContent = "Carreras sin inscriptos ordenadas por fecha:";
  
  let lista2 = document.getElementById("listaCarrerasSin");
  lista2.innerHTML = "";
  if (carrerasSin.length > 0) {
    carrerasSin.forEach(carrera => {
      let li = document.createElement("li");
      li.textContent = carrera.nombre + " en " + carrera.departamento + " el " + carrera.fecha.toLocaleDateString("es-UY") + " Cupo: " + carrera.cupo;
      lista2.appendChild(li);
    });
  } else {
    let li = document.createElement("li");
    li.textContent = "sin datos";
    lista2.appendChild(li);
  }

  let elementoPorcentajeElite = document.getElementById("porcentajeElite");
  elementoPorcentajeElite.textContent = porcentajeElite > 0
    ? "Porcentaje de corredores de élite: " + porcentajeElite + "%"
    : "Porcentaje de corredores de élite: sin datos";
}

function consultarInscriptos() {
  let comboCarrera = document.getElementById("selectCarreraConsulta");
  let tabla = document.getElementById("tablaInscriptosBody");

  if (comboCarrera.selectedIndex === -1) {
    tabla.innerHTML = "";
    return;
  }

  let carrera = sistema.carreras.find((c) => c.nombre === comboCarrera.value);
  if (!carrera) {
    tabla.innerHTML = "";
    return;
  }

  let inscripcionesCarrera = sistema.inscripciones.filter((i) => i.carrera === carrera);
  if (inscripcionesCarrera.length === 0) {
    tabla.innerHTML = '<tr><td colspan="6">No hay inscriptos en esta carrera</td></tr>';
    return;
  }

  let ordenarPorNumero = document.getElementById("ordenarPorNumero").checked;
  
  if (ordenarPorNumero) {
    inscripcionesCarrera.sort((a, b) => a.numero - b.numero);
  } else {
    inscripcionesCarrera.sort((a, b) => a.corredor.nombre.localeCompare(b.corredor.nombre));
  }

  tabla.innerHTML = "";

  inscripcionesCarrera.forEach(inscripcion => {
    let fila = tabla.insertRow();

    if (inscripcion.corredor.tipo === "elite") {
      fila.className = "corredor-elite";
    }

    fila.insertCell().textContent = inscripcion.corredor.nombre;
    fila.insertCell().textContent = inscripcion.corredor.edad;
    fila.insertCell().textContent = inscripcion.corredor.cedula;
    fila.insertCell().textContent = inscripcion.corredor.fechaFicha.toLocaleDateString("es-UY");
    fila.insertCell().textContent = inscripcion.numero;

    let celdaPDF = fila.insertCell();
    let botonPDF = document.createElement("button");
    botonPDF.textContent = "📄 Comprobante";
    botonPDF.className = "boton-pdf";
    botonPDF.onclick = function() {
      generarPDFInscripcion(inscripcion);
    };
    celdaPDF.appendChild(botonPDF);
  });
}

// Mapa
google.charts.load("current", {
  packages: ["geochart"],
});
google.charts.setOnLoadCallback(dibujarMapa);

function dibujarMapa() {
  let departamentoMap = {
    1: "Montevideo",
    2: "Canelones",
    3: "Maldonado",
    4: "Rocha",
    5: "Treinta y Tres",
    6: "Cerro Largo",
    7: "Rivera",
    8: "Artigas",
    9: "Salto",
    10: "Paysandú",
    11: "Río Negro",
    12: "Soriano",
    13: "Colonia",
    14: "San José",
    15: "Flores",
    16: "Florida",
    17: "Lavalleja",
    18: "Durazno",
    19: "Tacuarembó",
  };

  let contadores = {};
  Object.values(departamentoMap).forEach((dept) => (contadores[dept] = 0));

  let porInscripciones = document.getElementById("radioInscripciones").checked;

  if (porInscripciones) {
    sistema.inscripciones.forEach(inscripcion => {
      let deptNombre = departamentoMap[inscripcion.carrera.departamento];
      if (deptNombre) {
        contadores[deptNombre]++;
      }
    });
  } else {
    sistema.carreras.forEach(carrera => {
      let deptNombre = departamentoMap[carrera.departamento];
      if (deptNombre) {
        contadores[deptNombre]++;
      }
    });
  }

  let dataArray = [["Departamento", "Cantidad"]];
  Object.entries(contadores).forEach(([dept, cantidad]) => {
    dataArray.push([dept, cantidad]);
  });

  let data = google.visualization.arrayToDataTable(dataArray);

  let maxValue = Math.max(...Object.values(contadores));
  if (maxValue === 0) maxValue = 1;

  let options = {
    region: "UY",
    resolution: "provinces",
    displayMode: "regions",
    colorAxis: {
      colors: ["#E6F2FF", "#CCE5FF", "#4285F4", "#1E5AA8"],
      minValue: 0,
      maxValue: maxValue,
    },
    backgroundColor: "white",
    datalessRegionColor: "#F5F5F5",
    defaultColor: "#F5F5F5",
    width: 900,
    height: 560,
  };

  let chart = new google.visualization.GeoChart(document.getElementById("mapa"));
  chart.draw(data, options);

  google.visualization.events.addListener(chart, 'ready', function() {
    aplicarClasesAlMapa();
  });

  window.addEventListener("resize", function() {
    chart.draw(data, options);
    setTimeout(aplicarClasesAlMapa, 100);
  });
}

function aplicarClasesAlMapa() {
  let contenedorMapa = document.getElementById("mapa");
  
  let divsMapa = contenedorMapa.getElementsByTagName("div");
  for (let i = 0; i < divsMapa.length; i++) {
    divsMapa[i].classList.add("mapa-contenido");
  }
  
  let gruposSVG = contenedorMapa.getElementsByTagName("g");
  for (let i = 0; i < gruposSVG.length; i++) {
    let grupo = gruposSVG[i];
    if (grupo.getElementsByTagName("text").length > 0) {
      grupo.classList.add("mapa-barra-colores");
    }
  }
}
