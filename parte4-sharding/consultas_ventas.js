db = db.getSiblingDB("farmabajio");

function shardsUsados(titulo, cursor) {
  const plan = cursor.explain("executionStats");
  const wp = plan.queryPlanner.winningPlan;
  const shards = (wp.shards || []).map(s => s.shardName);
  print("\n=== " + titulo + " ===");
  print("Tipo de plan en mongos: " + wp.stage);
  print("Shards consultados (" + shards.length + "): " + shards.join(", "));
  print("Documentos regresados: " + plan.executionStats.nReturned);
}

shardsUsados("Venta por folio (folio = 12345)", db.ventas.find({ folio: 12345 }));
shardsUsados("Ventas de la sucursal Aguascalientes", db.ventas.find({ sucursal: "Aguascalientes" }));
