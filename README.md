# FarmaBajío — Examen 3er parcial, Ingeniería de Datos I

Todo corre con Docker. Requisitos: Docker Desktop encendido.
Los comandos se corren desde la carpeta de cada parte.

## Parte II — Recetas en MongoDB (un solo servidor)

```
cd parte2-mongo
docker compose up -d
docker cp ..\scripts\crear_coleccion.js farmabajio-mongo:/crear_coleccion.js
docker cp ..\scripts\cargar_recetas.js farmabajio-mongo:/cargar_recetas.js
docker exec -it farmabajio-mongo mongosh --file /crear_coleccion.js
docker exec -it farmabajio-mongo mongosh --file /cargar_recetas.js
```

- `scripts/crear_coleccion.js`: crea la colección `recetas` con validación ($jsonSchema: paciente y al menos un medicamento obligatorios) y el índice sobre `paciente.paciente_id`.
- `scripts/cargar_recetas.js`: genera 10,000 recetas de prueba.

Apagar: `docker compose down`

## Parte III — Replica set (3 servidores)

```
cd parte3-replicaset
docker compose up -d
docker exec -it mongo1 mongosh --quiet --file /scripts/init-replica.js
docker exec -it mongo1 mongosh --quiet --file /scripts/estado.js
```

- `init-replica.js`: inicia el replica set `rs0` con mongo1, mongo2 y mongo3.
- `estado.js`: muestra quién es PRIMARY y quién SECONDARY.
- `insertar_recetas.js`: inserta recetas (correr en el primario).
- `leer_secundario.js`: lee las recetas desde un secundario.
- `esperar_primario.js`: espera a que haya un nuevo primario y dice cuánto tardó.

Prueba de falla (cambiar `mongo1` por el que sea primario):
```
docker stop mongo1
docker exec -it mongo2 mongosh --quiet --file /scripts/esperar_primario.js
docker start mongo1
```

Apagar: `docker compose down`

## Parte IV — Sharding (2 shards, 1 config server, 1 mongos)

```
cd parte4-sharding
docker compose up -d
docker exec -it configsvr mongosh --quiet --file /scripts/init-config.js
docker exec -it shard1 mongosh --quiet --file /scripts/init-shard1.js
docker exec -it shard2 mongosh --quiet --file /scripts/init-shard2.js
docker exec -it mongos mongosh --quiet --file /scripts/agregar-shards.js
docker exec -it mongos mongosh --quiet --file /scripts/cargar_ventas.js
docker exec -it mongos mongosh --quiet --file /scripts/distribucion.js
docker exec -it mongos mongosh --quiet --file /scripts/consultas_ventas.js
```

- `agregar-shards.js`: registra los dos shards en el clúster y los lista.
- `distribucion.js`: muestra cuántas ventas hay en cada shard.
- `cargar_ventas.js`: crea `ventas` con shard key `{ folio: "hashed" }`, carga 50,000 ventas y muestra cuántas quedaron en cada shard.
- `consultas_ventas.js`: busca por folio y por sucursal y muestra a cuántos shards fue cada búsqueda.

Apagar: `docker compose down`
