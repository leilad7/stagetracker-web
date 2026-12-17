"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { STATUTS } from "../lib/statuts";

export default function FormulaireCandidature() {
    const router = useRouter();
    const [entreprise, setEntreprise] = useState("");
    const [statut, setStatut] = useState("a_contacter");
    const [dateEnvoi, setDateEnvoi] = useState("");
    const [erreur, setErreur] = useState("");

    async function envoyer(e) {
        e.preventDefault();   // empêche le rechargement de la page
        // TODO 1 : envoyer un POST vers /api/candidatures avec fetch
        //          (method, headers Content-Type, body = JSON.stringify de entreprise, statut, dateEnvoi)

        const response = await fetch("/api/candidatures", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({
        entreprise: entreprise,
        statut: statut,
        dateEnvoi: dateEnvoi
    })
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
        <form onSubmit={envoyer}>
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
            {/* TODO 4 : un <input type="date"> pour dateEnvoi, sur le même modèle que l'entreprise */}
            <button type="submit">Ajouter</button>
            {erreur && <p style={{ color: "red" }}>{erreur}</p>}
            <input
    type="date"
    value={dateEnvoi}
    onChange={(e) => setDateEnvoi(e.target.value)}
/>   
        </form>
    );
}