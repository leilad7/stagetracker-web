/*

pour le moment, les 4 candidatures vivent dans app/data.js. 
on les copie dans mongodb avec un script jetable 
*/

import {MongoClient} from "mongodb";

const candidatures=[
    {
    id: 1,
    entreprise: "Atos",
    statut: "envoyee",
    dateEnvoi: "2026-12-01",
    dateRelance: "2026-12-07"
  },
  {
    id: 2,
    entreprise: "Safran",
    statut: "refus",
    dateEnvoi: "2026-12-01",
    dateRelance: null
  },
  {
    id: 3,
    entreprise: "Doordash",
    statut: "refus",
    dateEnvoi: "2026-11-20",
    dateRelance: null
  },
  {
    id: 4,
    entreprise: "Cryostar",
    statut: "refus",
    dateEnvoi: "2026-11-20",
    dateRelance: null
  }
    
];

const client=new MongoClient(process.env.MONGODB_URI);
try {
    await client.connect();
    const collection=client.db("stagetracker").collection("candidatures");
    await collection.deleteMany({});
    await collection.insertMany(candidatures);
    console.log("Terminé");
} finally {
    await client.close();
}