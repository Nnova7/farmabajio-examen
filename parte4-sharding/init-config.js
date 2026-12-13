rs.initiate({ _id: "cfgrs", configsvr: true, members: [{ _id: 0, host: "configsvr:27017" }] });
while (!rs.status().members.some(m => m.stateStr === "PRIMARY")) sleep(500);
print("Config server listo");
