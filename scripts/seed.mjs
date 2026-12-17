/*

pour le moment, les 4 candidatures vivent dans app/data.js. 
on les copie dans mongodb avec un script jetable 
*/


import clientPromise from "../lib/mongodb.js";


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
  },

  {
    id: 5,
    entreprise: "Carrefour",
    statut: "entretien",
    dateEnvoi: "2026-12-17",
    dateRelance: null
  }
    
];
const client = await clientPromise;
try {
    const collection=client.db("stagetracker").collection("candidatures");
    await collection.deleteMany({});
    await collection.insertMany(candidatures);
    console.log("Terminé");
} finally {
    await client.close();
}