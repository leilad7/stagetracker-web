/*
ce fichier crée une url accessible depuis un naviguateur :
http://localhost:3000/api/candidatures
on pourra dmd les candidatures au serveur


les page.js récupèrent des données depuis mongoDB, construisent du jsx (html) etaaffichent des tableaux.
elles ont donc pour objectif d'afficher une interface pr les users

mais lles fichiers dans le dossier API recupèrent les candis depuis mongDB et renvoie des données sous forme de réponse http.
cela permet à d'autres parties de l'appli de récupérer ou modifier les donnees
si on developpe par ex une version mobile, elle utilisera la même api pour inserer données etc, au lieu de tout redefinir.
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
       
       const statut=corps.statut || "a_contacter";
        if (!STATUTS.includes(statut)) {
    throw new Error("Statut invalide");}

 
        // TODO 3 : si corps.dateEnvoi existe, la convertir en Date et vérifier
        //          qu'elle est valide (isNaN) ; calculer dateRelance = +7 jours
        //          Sans dateEnvoi, dateEnvoi et dateRelance valent null

        let dateEnvoi=null;
        let dateRelance=null;

        if (corps.dateEnvoi) {
            const date=new Date(corps.dateEnvoi);
        
        if (isNaN(date.getTime())) {
                throw new Error("Date invalide"); }

        dateEnvoi=date.toISOString().split("T")[0];

            date.setDate(date.getDate()+7);
            dateRelance=date.toISOString().split("T")[0];
        }
        // TODO 4 : construire l'objet candidature (entreprise, statut, dateEnvoi, dateRelance)
        //          avec les dates en texte AAAA-MM-JJ

        const candidature = {
            entreprise: corps.entreprise,
            statut: statut,
            dateEnvoi: dateEnvoi,
            dateRelance: dateRelance
        };
        const client = await clientPromise;
        const collection = client.db("stagetracker").collection("candidatures");
        // TODO 5 : insérer le document avec insertOne
         await collection.insertOne(candidature);
        return Response.json(candidature, { status: 201 });
    } catch (erreur) {
        return Response.json({ erreur: erreur.message }, { status: 400 });
    }
}