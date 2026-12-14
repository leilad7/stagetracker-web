import clientPromise from "./mongodb";

export async function getCandidatures() {
    const client=await clientPromise;
    const collection=client.db("stagetracker").collection("candidatures");

     let candidatures=await collection.find({}, {projection: {_id: 0}})
    candidatures=await candidatures.toArray();

    return Response.json(candidatures);
}