class Alumno {
  // TODO: Agrega el atributo 'carrera' al constructor para que se asigne correctamente
  constructor(nombre, edad, carrera) {
    this.nombre = nombre; // String
    this.edad = edad; // Number
    this.carrera = carrera; // Solucionado: Se asigna la carrera
  }

  mostrarInfo() {
    // ⚠️ BUG CORREGIDO: Se cambiaron las comillas normales por Backticks (``) y se agregó el signo $
    console.log(`Nombre: ${this.nombre}, Edad: ${this.edad}, Carrera: ${this.carrera}`);
  }
}

// TEST: Descomenta las siguientes líneas para probar tu código
const alumno1 = new Alumno("María", 22, "Ingeniería en Informática");
alumno1.mostrarInfo();

class BandaMusical {
  constructor(nombre, genero, integrantes, discos) {
    this.nombre = nombre; // String
    this.genero = genero; // String
    this.integrantes = integrantes; // Number
    this.discos = discos; // Se espera un Array de strings
  }

  mostrarInfo() {
    console.log(`Banda: ${this.nombre} | Género: ${this.genero} | Integrantes: ${this.integrantes}`);
  }

  listarDiscos() {
    console.log("Discos publicados:");
    // TODO SOLUCIONADO: Usamos .join() para mostrar los discos ordenados separados por comas
    console.log(this.discos.join(", "));
  }
}

// TODO SOLUCIONADO: Instancia de tu banda favorita
const miBandaFavorita = new BandaMusical(
  "Los Prisioneros",
  "Rock",
  3,
  ["La voz de los '80", "Pateando piedras", "Corazones"]
);

// TEST: Descomenta estas líneas para verificar
miBandaFavorita.mostrarInfo();
miBandaFavorita.listarDiscos();

class Perro {
  constructor(nombre, raza, edad) {
    this.nombre = nombre;
    this.raza = raza;
    this.edad = edad;
  }

  mostrarInfo() {
    console.log(`Nombre: ${this.nombre}, Raza: ${this.raza}, Edad: ${this.edad} años`);
  }

  ladrar() {
    // ⚠️ BUG CORREGIDO: Ahora usa Template Literals (`` y ${}) para decir su nombre
    console.log(`¡Guau guau! Soy ${this.nombre}`);
  }
}

// TODO SOLUCIONADO: Instancia del Perro Lipigas
const perroFamoso = new Perro("Spike (Lipigas)", "Mestizo", 10);

// TEST: Descomenta para probar
perroFamoso.mostrarInfo();
perroFamoso.ladrar();


// --------------------- DESAFIO ------------------

/* Contexto:
La institución necesita automatizar la gestión del evento. Para ello, crearemos una clase coordinadora llamada Festival. Tu misión es terminar los métodos para registrar bandas, vender entradas y calcular si logramos la meta de alimento.
*/
class Festival {
  constructor(nombre, metaAlimentoKg) {
    this.nombre = nombre;
    this.metaAlimentoKg = metaAlimentoKg;
    this.bandasInvitadas = []; // Array de objetos BandaMusical
    this.asistentes = [];      // Array de objetos Alumno
    this.alimentoRecolectado = 0;
  }

  // 1. TODO SOLUCIONADO: Método para invitar bandas
  invitarBanda(banda) {
    this.bandasInvitadas.push(banda); // Agrega la banda al array
  }

  // 2. TODO SOLUCIONADO: Método para registrar la entrada de un alumno
  registrarAsistente(alumno) {
    this.asistentes.push(alumno);
    // ⚠️ BUG CORREGIDO: Usamos += para SUMAR 2 kilos cada vez, en vez de reemplazarlo con un =
    this.alimentoRecolectado += 2; 
  }

  // 3. TODO SOLUCIONADO: Método para verificar el éxito del evento
  verificarMeta() {
    console.log(`--- Balance del ${this.nombre} ---`);
    console.log(`Total recolectado: ${this.alimentoRecolectado}kg de una meta de ${this.metaAlimentoKg}kg.`);
    
    // Condicional para verificar el éxito
    if (this.alimentoRecolectado >= this.metaAlimentoKg) {
      console.log("🎉 ¡Éxito total! Cumplimos y superamos la meta de alimento. ¡Gracias a todos! 🐾");
    } else {
      const faltante = this.metaAlimentoKg - this.alimentoRecolectado;
      console.log(`😢 No se logró la meta. Faltaron ${faltante}kg de alimento por recolectar.`);
    }
  }
}

// ==========================================
// 🧪 AREA DE PRUEBAS (Simulación del evento)
// ==========================================

// 1. Instancias base
const alumno2 = new Alumno("Marjorie", 33, "Psicología");
const miBanda = new BandaMusical("Los Prisioneros", "Rock", 3, ["La voz de los '80", "Pateando piedras"]);

// 2. Creamos el festival con una meta de 4 kilos de alimento
const festivalCanino = new Festival("DogRock 2026", 4);

// 3. ¡A correr el evento! (Descomentado para correr las pruebas)
festivalCanino.invitarBanda(miBanda);
festivalCanino.registrarAsistente(alumno1); // Agrega al Bernardo que creamos arriba en la línea 17
festivalCanino.registrarAsistente(alumno2);

// 4. Verificación
festivalCanino.verificarMeta();