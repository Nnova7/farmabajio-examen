db = db.getSiblingDB("farmabajio");
print("Total de ventas: " + db.ventas.countDocuments());
printjson(db.ventas.getShardDistribution());
