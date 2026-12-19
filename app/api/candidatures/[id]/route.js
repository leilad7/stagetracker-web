import { ObjectId } from "mongodb";
import clientPromise from "@/lib/mongodb";
import { STATUTS } from "@/lib/statuts";
/*
on a d'abord une fonction, par ex modifierCa,di, qui envoie la demande au serveur
async function modifierCandidature(id, nouveauStatut) {
    await fetch(`/api/candidatures/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ statut: nouveauStatut })
    });
}

le serveur recoit ensuite la demande avec PATCH et la traite
(recupere l'id et le nouveau statut, verifie les infos, puis demande à mongoDB de modifier le doc avec updateOne)
*/
export async function PATCH(request, { params }) {
    try {
        const { id }=await params; // par ex id=123
        const corps=await request.json();//par ex corps.statut=entretien

        // TODO 1 : si id n'est pas un identifiant valide, lancer une erreur
        if (!ObjectId.isValid(id)) {throw new Error("Identifiant invalide");
}
        // TODO 2 : si corps.statut n'est pas dans STATUTS, lancer une erreur
        if(!STATUTS.includes(corps.statut)){throw new Error("statut invalide");}
        const client=await clientPromise;
        const collection = client.db("stagetracker").collection("candidatures");

        // TODO 3 : modifier UN document : celui dont _id correspond à l'id reçu,
        //          en changeant seulement son statut
        //le nouveau statut est envoyé par modifierCandidature(dans le fetch)
        
       const resultat=await collection.updateOne({_id: new ObjectId(id)}, {$set: {statut:corps.statut}
});

if (resultat.matchedCount === 0) {
    return Response.json(
        { erreur: "Candidature introuvable" },
        { status: 404 });}

        // TODO 4 : si aucun document ne correspond, répondre 404 avec un message

        return Response.json({ id, statut: corps.statut });
    } catch (erreur) {
        return Response.json({ erreur: erreur.message }, { status: 400 });
    }
}

/*
pr tester
$corps = @{ statut = "entretien" } | ConvertTo-Json; Invoke-RestMethod -Uri "http://localhost:3000/api/candidatures/TON_ID" -Method PATCH -ContentType "application/json" -Body $corps


*/

export async function DELETE(request, { params }){
        const { id }=await params; // c'est comme ecrire params.id,  par ex id=123
       
        //si id n'est pas un identifiant valide, lancer une erreur
        if (!ObjectId.isValid(id)) {return Response.json(
        { erreur: "Candidature introuvable" },
        { status: 400 }); }
        const client=await clientPromise;
        const collection = client.db("stagetracker").collection("candidatures");
        const resultat=await collection.deleteOne({_id: new ObjectId(id)} );

        if (resultat.deletedCount === 0) {
    return Response.json(
        { erreur: "Aucune candidature n'a été supprimée" },
        { status: 404 });}
        else{
            return Response.json({message: "candidature supprimée"}, { status: 200})
        }
        }

    
