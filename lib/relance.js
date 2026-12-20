function formaterDate(date) {
    return date.toLocaleDateString("fr-CA"); // "AAAA-MM-JJ"
}


export function estARelancer(c) {
    let ajd=formaterDate(new Date());
    let aRelancer=false;
    if (c.statut === "envoyee" && c.dateRelance !== null && c.dateRelance <= ajd){
        aRelancer=true;
    }
    return aRelancer;
}