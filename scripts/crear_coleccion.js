db = db.getSiblingDB("farmabajio");

db.createCollection("recetas", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["paciente", "medicamentos"],
      properties: {
        paciente: {
          bsonType: "object",
          required: ["paciente_id", "nombre"],
          properties: {
            paciente_id: { bsonType: "string" },
            nombre: { bsonType: "string" }
          }
        },
        medicamentos: {
          bsonType: "array",
          minItems: 1,
          items: {
            bsonType: "object",
            required: ["nombre", "dosis"],
            properties: {
              nombre: { bsonType: "string" },
              dosis: { bsonType: "string" }
            }
          }
        }
      }
    }
  },
  validationAction: "error"
});

db.recetas.createIndex({ "paciente.paciente_id": 1 });

print("Colección recetas creada con validación e índice");