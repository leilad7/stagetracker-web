import candidatures from "../data.js";

export function compterStatut(candis){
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
    

