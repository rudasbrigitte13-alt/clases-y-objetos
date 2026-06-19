class Alumno {
 
  constructor(nombre, edad, carrera) {
    this.nombre = nombre; // String
    this.edad = edad; // Number
    this.carrera = carrera; 
  }

  mostrarInfo() {
  
    console.log(`Nombre: ${this.nombre}, Edad: ${this.edad}, Carrera: ${this.carrera}`);
  }
}

// TEST: Descomenta las siguientes líneas para probar tu código
const alumno1 = new Alumno("Alicia", 25, "Asistente administrativo");
alumno1.mostrarInfo();

class BandaMusical {
  constructor(nombre, genero, integrantes, discos) {
    this.nombre = nombre; // String
    this.genero = genero; // String
    this.integrantes = integrantes; // Number 
    this.discos = discos; 
  }

  mostrarInfo() {
    console.log(`Banda: ${this.nombre} | Género: ${this.genero} | Integrantes: ${this.integrantes}`);
  }

  listarDiscos() {
    console.log("Discos publicados:");
    console.log(this.discos.join(", "));
  }
}

const miBandaFavorita = new BandaMusical(
  "Fruko y sus tesos",
  "Salsa",
  15,
  ["El preso", "El ausente", "El caminante"]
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
    console.log(`¡Guau guau! Soy ${this.nombre}`);
  }
}

const perroFamoso = new Perro("chokolo", "Mestizo", 10);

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

 
  invitarBanda(banda) {
    this.bandasInvitadas.push(banda); // Agrega la banda al array
  }

  registrarAsistente(alumno) {
    this.asistentes.push(alumno);
    this.alimentoRecolectado += 2; 
  }

  verificarMeta() {
    console.log(`--- Balance del ${this.nombre} ---`);
    console.log(`Total recolectado: ${this.alimentoRecolectado}kg de una meta de ${this.metaAlimentoKg}kg.`);
    
    // Condicional para verificar el éxito
    if (this.alimentoRecolectado >= this.metaAlimentoKg) {
      console.log(" ¡Éxito total! Cumplimos y superamos la meta de alimento. ¡Gracias a todos! 🐾");
    } else {
      const faltante = this.metaAlimentoKg - this.alimentoRecolectado;
      console.log(` No se logró la meta. Faltaron ${faltante}kg de alimento por recolectar.`);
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