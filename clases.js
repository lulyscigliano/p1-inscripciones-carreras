// Autoras: Lara Reyes - Lucero Scigliano
class Sistema {
  constructor() {
    this.carreras = [];
    this.patrocinadores = [];
    this.corredores = [];
    this.inscripciones = [];
  }

  obtenerSiguienteNumero(carrera) {
    let contador = 0;
    for (let i = 0; i < this.inscripciones.length; i++) {
      if (this.inscripciones[i].carrera === carrera) {
        contador++;
      }
    }
    return contador + 1;
  }

  yaInscripto(corredor, carrera) {
    for (let i = 0; i < this.inscripciones.length; i++) {
      let inscripcion = this.inscripciones[i];
      if (inscripcion.corredor === corredor && inscripcion.carrera === carrera) {
        return true;
      }
    }
    return false;
  }

  cupoDisponible(carrera) {
    let contador = 0;
    for (let i = 0; i < this.inscripciones.length; i++) {
      if (this.inscripciones[i].carrera === carrera) {
        contador++;
      }
    }
    return contador < carrera.cupo;
  }

  promedioInscriptosPorCarrera() {
    if (this.carreras.length === 0) {
      return 0;
    }
    let promedio = this.inscripciones.length / this.carreras.length;
    return promedio.toFixed(2);
  }

  carrerasConMasInscriptos() {
    if (this.carreras.length === 0) {
      return [];
    }
    
    let maxInscriptos = 0;
    let carrerasMax = [];
    
    for (let i = 0; i < this.carreras.length; i++) {
      let carrera = this.carreras[i];
      let inscriptos = 0;
      
      for (let j = 0; j < this.inscripciones.length; j++) {
        if (this.inscripciones[j].carrera === carrera) {
          inscriptos++;
        }
      }
      
      if (inscriptos > maxInscriptos) {
        maxInscriptos = inscriptos;
        carrerasMax = [carrera];
      } else if (inscriptos === maxInscriptos && inscriptos > 0) {
        carrerasMax.push(carrera);
      }
    }
    
    if (maxInscriptos > 0) {
      return carrerasMax;
    } else {
      return [];
    }
  }

  carrerasSinInscriptos() {
    let carrerasSin = [];
    
    for (let i = 0; i < this.carreras.length; i++) {
      let carrera = this.carreras[i];
      let tieneInscriptos = false;
      
      for (let j = 0; j < this.inscripciones.length; j++) {
        if (this.inscripciones[j].carrera === carrera) {
          tieneInscriptos = true;
          break;
        }
      }
      
      if (!tieneInscriptos) {
        carrerasSin.push(carrera);
      }
    }
    
    for (let i = 0; i < carrerasSin.length - 1; i++) {
      for (let j = i + 1; j < carrerasSin.length; j++) {
        let fecha1 = new Date(carrerasSin[i].fecha);
        let fecha2 = new Date(carrerasSin[j].fecha);
        if (fecha1 > fecha2) {
          let temp = carrerasSin[i];
          carrerasSin[i] = carrerasSin[j];
          carrerasSin[j] = temp;
        }
      }
    }
    
    return carrerasSin;
  }

  porcentajeCorredoresElite() {
    if (this.corredores.length === 0) {
      return 0;
    }
    
    let eliteCount = 0;
    for (let i = 0; i < this.corredores.length; i++) {
      if (this.corredores[i].tipo === "elite") {
        eliteCount++;
      }
    }
    
    let porcentaje = (eliteCount / this.corredores.length) * 100;
    return porcentaje.toFixed(2);
  }
}

class Carrera {
  constructor(nombre, departamento, fecha, cupo = 30) {
    this.nombre = nombre;
    this.departamento = departamento;
    this.fecha = fecha instanceof Date ? fecha : new Date(fecha);
    this.cupo = Math.max(1, Math.min(Number(cupo) || 30, 1000));
  }
}

class Patrocinador {
  constructor(nombre, rubro, carrerasPatrocinadas = []) {
    this.nombre = nombre;
    this.rubro = rubro;
    this.carrerasPatrocinadas = Array.isArray(carrerasPatrocinadas)
      ? carrerasPatrocinadas
      : [];
  }

  agregarCarrera(carrera) {
    let yaExiste = false;
    for (let i = 0; i < this.carrerasPatrocinadas.length; i++) {
      if (this.carrerasPatrocinadas[i] === carrera) {
        yaExiste = true;
        break;
      }
    }
    
    if (!yaExiste) {
      this.carrerasPatrocinadas.push(carrera);
    }
  }

  actualizarDatos(nuevoRubro, nuevasCarreras = []) {
    this.rubro = nuevoRubro;
    this.carrerasPatrocinadas = Array.isArray(nuevasCarreras) ? nuevasCarreras : [];
  }
}

class Corredor {
  constructor(nombre, edad, cedula, fechaFicha, tipo = "comun") {
    this.nombre = nombre;
    this.edad = Math.max(18, Number(edad) || 18);
    this.cedula = cedula;
    this.fechaFicha = fechaFicha instanceof Date ? fechaFicha : new Date(fechaFicha);
    this.tipo = tipo;
  }

  fichaMedicaVigente(fechaCarrera) {
    return this.fechaFicha >= fechaCarrera;
  }
}

class Inscripcion {
  constructor(corredor, carrera, numero) {
    this.corredor = corredor;
    this.carrera = carrera;
    this.numero = numero;
    this.fechaInscripcion = new Date();
  }
}
