rs.initiate({
  _id: "rs0",
  members: [
    { _id: 0, host: "mongo1:27017" },
    { _id: 1, host: "mongo2:27017" },
    { _id: 2, host: "mongo3:27017" }
  ]
});

while (!rs.status().members.some(m => m.stateStr === "PRIMARY")) {
  sleep(500);
}
print("Replica set rs0 listo");
