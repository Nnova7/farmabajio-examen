rs.initiate({ _id: "shard1rs", members: [{ _id: 0, host: "shard1:27017" }] });
while (!rs.status().members.some(m => m.stateStr === "PRIMARY")) sleep(500);
print("Shard 1 listo");
