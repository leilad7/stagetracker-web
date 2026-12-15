/*
ce fichier crée une url accessible depuis un naviguateur :
http://localhost:3000/api/candidatures
on pourra dmd les candidatures au serveur
*/
import { getCandidatures } from "@/lib/candidatures";   
import { STATUTS } from "@/lib/candidatures";
import clientPromise from "@/lib/mongodb";

export async function GET() {
    const resultat=await getCandidatures();
    return resultat;
}

export async function POST(request) {
    try {
        const corps = await request.json();

        // TODO 1 : si corps.entreprise est absente, lancer une erreur (throw new Error(...))
        if (!corps.entreprise){throw new Error("le champ entreprise ne doit pas etre vide")};
        // TODO 2 : statut = corps.statut, ou "a_contacter" s'il est absent ;
        //          s'il n'est pas dans STATUTS, lancer une erreur
        if (!STATUTS.includes(corps.statut)) {
    throw new Error("Statut invalide");}
        // TODO 3 : si corps.dateEnvoi existe, la convertir en Date et vérifier
        //          qu'elle est valide (isNaN) ; calculer dateRelance = +7 jours
        //          Sans dateEnvoi, dateEnvoi et dateRelance valent null
        // TODO 4 : construire l'objet candidature (entreprise, statut, dateEnvoi, dateRelance)
        //          avec les dates en texte AAAA-MM-JJ

        const client = await clientPromise;
        const collection = client.db("stagetracker").collection("candidatures");
        // TODO 5 : insérer le document avec insertOne

        return Response.json(candidature, { status: 201 });
    } catch (erreur) {
        return Response.json({ erreur: erreur.message }, { status: 400 });
    }
}