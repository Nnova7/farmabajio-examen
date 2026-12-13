db = db.getSiblingDB("farmabajio");

sh.enableSharding("farmabajio");
sh.shardCollection("farmabajio.ventas", { folio: "hashed" });

const sucursales = ["Aguascalientes", "Zacatecas", "Jalisco"];
const azar = arr => arr[Math.floor(Math.random() * arr.length)];

let lote = [];
for (let i = 1; i <= 50000; i++) {
  lote.push({
    folio: i,
    sucursal: azar(sucursales),
    fecha: new Date(2026, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1),
    cliente: "C" + String(Math.floor(Math.random() * 5000) + 1).padStart(5, "0"),
    total: Math.round((Math.random() * 2000 + 20) * 100) / 100
  });
  if (lote.length === 5000) {
    db.ventas.insertMany(lote);
    lote = [];
  }
}

print("Total de ventas: " + db.ventas.countDocuments());
printjson(db.ventas.getShardDistribution());
