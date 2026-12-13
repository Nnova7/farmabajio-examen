db = db.getSiblingDB("farmabajio");

const nombres = ["Juan", "María", "Luis", "Ana", "Carlos", "Sofía", "Pedro", "Lucía", "Jorge", "Fernanda"];
const apellidos = ["Pérez", "García", "López", "Martínez", "Hernández", "Ruiz", "Díaz", "Torres", "Ramírez", "Flores"];
const sucursales = ["Aguascalientes", "Zacatecas", "Jalisco"];
const medicos = [
  { medico_id: "M001", nombre: "Dra. Laura Ruiz", cedula: "1234567" },
  { medico_id: "M002", nombre: "Dr. Raúl Torres", cedula: "2345678" },
  { medico_id: "M003", nombre: "Dra. Paola Díaz", cedula: "3456789" },
  { medico_id: "M004", nombre: "Dr. Mario López", cedula: "4567890" },
  { medico_id: "M005", nombre: "Dra. Elena Flores", cedula: "5678901" }
];
const medicamentos = [
  "Amoxicilina 500mg", "Paracetamol 500mg", "Ibuprofeno 400mg", "Omeprazol 20mg",
  "Loratadina 10mg", "Metformina 850mg", "Losartán 50mg", "Salbutamol inhalador"
];
const dosis = ["1 cada 8 horas", "1 cada 12 horas", "1 cada 24 horas", "1 cada 6 horas si hay dolor"];

const azar = arr => arr[Math.floor(Math.random() * arr.length)];

let lote = [];
for (let i = 1; i <= 10000; i++) {
  const numPaciente = Math.floor(Math.random() * 1000) + 1;
  const meds = [];
  const cuantos = Math.floor(Math.random() * 3) + 1;
  for (let j = 0; j < cuantos; j++) {
    meds.push({ nombre: azar(medicamentos), dosis: azar(dosis) });
  }
  lote.push({
    paciente: {
      paciente_id: "P" + String(numPaciente).padStart(4, "0"),
      nombre: nombres[numPaciente % 10] + " " + apellidos[Math.floor(numPaciente / 10) % 10]
    },
    medico: azar(medicos),
    fecha: new Date(2026, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1),
    sucursal: azar(sucursales),
    medicamentos: meds
  });
  if (lote.length === 1000) {
    db.recetas.insertMany(lote);
    lote = [];
  }
}

print("Total de recetas: " + db.recetas.countDocuments());