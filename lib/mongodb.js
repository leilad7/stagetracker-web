/* 
ce fichier permet de créer une connexion à MongoDB et la réutiliser dans toute
l'appli Next.js, sans créer intilement plusieurs connexions.

Par ex, la page d'accueil pourrait avoir besoin d'une connexion pour afficher liste des candis
ou page de stat peut récupérer les candis pour calculer le nombre de refus etc
ou encore les api peuvent avoir besoin de recuperer et d'enregistrer candis.

ainsi avec ce fichier elles importent toutes clientPromise et reutilisent donc toutes le meme client connecté
*/


import {MongoClient} from "mongodb";

const uri=process.env.MONGODB_URI; //URL
if (!uri) {
    throw new Error("MONGODB_URI manquante dans .env.local");
}

let clientPromise; //promesse car connexion = asynchrone et que JS ne peut pas obtenir le résultat directement


if (process.env.NODE_ENV==="development") {
    // en mode dvp, le serveur se recharge souvent : on garde UNE connexion
    if (!global._mongoClientPromise) {
        //si aucune connexion existe, on en cree une et on stocke sa promesse dans une variable
        global._mongoClientPromise = new MongoClient(uri).connect(); //pas d'await car on veut stocker la promesse, on veut pas attendre que la connexion soit terminée
        
    }
    clientPromise=global._mongoClientPromise;
} else {
    clientPromise=new MongoClient(uri).connect();
}

export default clientPromise;