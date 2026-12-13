sh.addShard("shard1rs/shard1:27017");
sh.addShard("shard2rs/shard2:27017");

print("Shards que reconoce el clúster:");
db.adminCommand({ listShards: 1 }).shards.forEach(s => print("  " + s._id + "  ->  " + s.host));
