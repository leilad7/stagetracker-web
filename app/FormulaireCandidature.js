"use client"; //dit à next que composant doit fonctionner cote navi

import { useState } from "react";
import { useRouter } from "next/navigation";
import { STATUTS } from "../lib/statuts";

export default function FormulaireCandidature() { //composant qui affiche formulaire
    const router = useRouter();
    const [entreprise, setEntreprise] = useState(""); //creer variable d'etat qu'il sera possible de modifier
    const [statut, setStatut] = useState("a_contacter");
    const [dateEnvoi, setDateEnvoi] = useState("");
    const [erreur, setErreur] = useState("");

    async function envoyer(e) { //fonction async car l'envoi et l'attente d'une rep prend du temps
        e.preventDefault();   // empêche le rechargement de la page
        // TODO 1 : envoyer un POST vers /api/candidatures avec fetch
        //          (method, headers Content-Type, body = JSON.stringify de entreprise, statut, dateEnvoi)

        const response=await fetch("/api/candidatures", { // quand l'user soumet le formulaire, cette ligne déclenche une requête POST vers API
    method: "POST",
    headers: {"Content-Type": "application/json"}, //les donnes seront en JSON
    body: JSON.stringify({
        entreprise: entreprise,
        statut: statut,
        dateEnvoi: dateEnvoi})

        /*
        la liaison se fait à la ligne 
        value={entreprise}
    onChange={(e) => setEntreprise(e.target.value)}
        */
});
        // TODO 2 : lire la réponse en JSON.
        //          Si reponse.ok est faux : setErreur(le message de l'API) et s'arrêter.
        //          Sinon : vider les champs, vider l'erreur, puis router.refresh()

         const donnees=await response.json();
         if (!response.ok) {setErreur(donnees.erreur);
            return;
         }
         else{
            setEntreprise("");
            setStatut("a_contacter");
            setDateEnvoi("");
            setErreur("");
            router.refresh();
            
         }
        }
    return (
        <form onSubmit={envoyer}
            style={{ display: "flex", gap: "8px", flexWrap: "wrap", alignItems: "center", margin: "16px 0" }}>
            <input
                type="text"
                placeholder="Entreprise"
                value={entreprise}
                onChange={(e) => setEntreprise(e.target.value)}
                required
            />
            {/* TODO 3 : un <select> pour le statut, avec une <option> par élément de STATUTS (map + key) */}
            <select
    value={statut}
    onChange={(e)=>setStatut(e.target.value)}
>
    {STATUTS.map((s)=>(
        <option value={s}>
            {s}
        </option>
    ))}
</select>
            
            {erreur && <p style={{ color: "red" }}>{erreur}</p>}
            <input
    type="date"
    value={dateEnvoi}
    onChange={(e) => setDateEnvoi(e.target.value)}
/>   
{/* TODO 4 : un <input type="date"> pour dateEnvoi, sur le même modèle que l'entreprise */}
            <button type="submit">Ajouter</button>
        </form>
    );
}