import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGODB_URI);
try {
    await client.connect();
    await client.db("stagetracker").command({ ping: 1 });
    console.log("Connecté à MongoDB :D");
} catch (erreur) {
    console.log("Échec :", erreur.message);
} finally {
    await client.close();
}