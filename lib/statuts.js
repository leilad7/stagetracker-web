/*
quand on importe le fichier candidatures.js (qui contient STATUTS), celui ci importe aussi mongodb.js. Or ce fichier contient const uri = process.env.MONGODB_URI;
et le navifateur ne doit jamais avoir accès aux infos de connexion de mongoDB 
*/

export const STATUTS = [
    "a_contacter",
    "envoyee",
    "entretien",
    "refus",
    "accepte"
];