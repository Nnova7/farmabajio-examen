rs.initiate({ _id: "shard2rs", members: [{ _id: 0, host: "shard2:27017" }] });
while (!rs.status().members.some(m => m.stateStr === "PRIMARY")) sleep(500);
print("Shard 2 listo");
