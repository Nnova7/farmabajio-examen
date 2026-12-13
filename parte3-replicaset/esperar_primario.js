const inicio = Date.now();
let primario = null;
while (!primario) {
  try {
    const p = rs.status().members.find(m => m.stateStr === "PRIMARY");
    if (p) primario = p.name;
  } catch (e) {}
  if (!primario) sleep(200);
}
print("Nuevo primario: " + primario + "  (detectado " + (Date.now() - inicio) + " ms después de apagar)");
rs.status().members.forEach(m => print(m.name + "  ->  " + m.stateStr));
