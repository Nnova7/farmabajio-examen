db = db.getSiblingDB("farmabajio");

db.recetas.insertMany([
  {
    paciente: { paciente_id: "P9001", nombre: "Mariana López" },
    medico: { medico_id: "M001", nombre: "Dra. Laura Ruiz", cedula: "1234567" },
    fecha: new Date("2026-12-10"),
    sucursal: "Aguascalientes",
    medicamentos: [{ nombre: "Ibuprofeno 400mg", dosis: "1 cada 8 horas" }]
  },
  {
    paciente: { paciente_id: "P9002", nombre: "Roberto Díaz" },
    medico: { medico_id: "M002", nombre: "Dr. Raúl Torres", cedula: "2345678" },
    fecha: new Date("2026-12-11"),
    sucursal: "Zacatecas",
    medicamentos: [{ nombre: "Omeprazol 20mg", dosis: "1 cada 24 horas" }]
  },
  {
    paciente: { paciente_id: "P9003", nombre: "Lucía Flores" },
    medico: { medico_id: "M003", nombre: "Dra. Paola Díaz", cedula: "3456789" },
    fecha: new Date("2026-12-12"),
    sucursal: "Jalisco",
    medicamentos: [
      { nombre: "Loratadina 10mg", dosis: "1 cada 24 horas" },
      { nombre: "Salbutamol inhalador", dosis: "2 disparos si hay falta de aire" }
    ]
  }
]);

print("Insertadas en: " + db.hello().me + " (primario: " + db.hello().isWritablePrimary + ")");
print("Total de recetas: " + db.recetas.countDocuments());
