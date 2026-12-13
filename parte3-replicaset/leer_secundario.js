db = db.getSiblingDB("farmabajio");
db.getMongo().setReadPref("secondary");

print("Leyendo desde: " + db.hello().me + " (secundario: " + db.hello().secondary + ")");
db.recetas.find({}, { _id: 0, "paciente.nombre": 1, sucursal: 1 }).forEach(r => printjson(r));
