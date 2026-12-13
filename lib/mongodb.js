/* 
ce fichier permet de créer une connexion à MongoDB et la réutiliser dans toute
l'appli Next.js, sans créer intilement plusieurs connexions.

*/


import {MongoClient} from "mongodb";

const uri=process.env.MONGODB_URI;
if (!uri) {
    throw new Error("MONGODB_URI manquante dans .env.local");
}

let clientPromise; //promesse car connexion = asynchrone

if (process.env.NODE_ENV==="development") {
    // en mode dvp, le serveur se recharge souvent : on gard e UNE connexion
    if (!global._mongoClientPromise) {
        //si aucune connexion existe, on en cree une et on stocke sa promesse dans une variable
        global._mongoClientPromise = new MongoClient(uri).connect();
        
    }
    clientPromise = global._mongoClientPromise;
} else {
    clientPromise = new MongoClient(uri).connect();
}

export default clientPromise;