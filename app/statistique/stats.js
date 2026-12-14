import { getCandidatures } from "@/lib/candidatures";

export async function compterStatut(){
    const resultat=await getCandidatures();
    const candis=await resultat.json();
    let lstStatut={};
    for(const candidature of candis){
        lstStatut[candidature.statut]=0};
    for(const candidature of candis){
        if (Object.hasOwn(lstStatut, candidature.statut)){
            lstStatut[candidature.statut]++;
        }
    }
    return lstStatut;
    }
    

