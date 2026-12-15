export const STATUTS = ["a_contacter", "envoyee", "entretien", "refus", "accepte"];
import clientPromise from "@/lib/mongodb";

export async function getCandidatures() {
    const client=await clientPromise; // const clientPromise = new MongoClient(uri).connect(); dans l'autre fichier
    const collection=client.db("stagetracker").collection("candidatures");
    const docs=await collection.find({}).toArray();
    return docs.map(({ _id, ...reste }) => ({ ...reste, id: _id.toString() }));
}