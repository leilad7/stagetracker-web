/*
ce fichier crée une url accessible depuis un naviguateur :
http://localhost:3000/api/candidatures
on pourra dmd les candidatures au serveur
*/
import { getCandidatures } from "@/lib/candidatures";   

import clientPromise from "@/lib/mongodb";

export async function GET() {
    const resultat=await getCandidatures();
    return resultat;
}