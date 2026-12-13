/*
ce fichier crée une url accessible depuis un naviguateur :
http://localhost:3000/api/candidatures
on pourra dmd les candidatures au serveur
*/

import clientPromise from "@/lib/mongodb";

export async function GET() {
    const client=await clientPromise; //recuperer connexion à mongoDB
    const collection=client.db("stagetracker").collection("candidatures");

    //TODO : récupérer tous les documents SANS le champ _id, sous forme de tableau
    let candidatures=await collection.find({}, {projection: {_id: 0}})
    candidatures= await candidatures.toArray();

    return Response.json(candidatures);
}