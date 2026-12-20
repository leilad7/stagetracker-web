"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { STATUTS } from "../lib/statuts";

export default function StatutSelect({ id, statut }) {
    const router = useRouter();
    const [erreur, setErreur] = useState("");

    async function changer(e) { //2 'e 'est un évenement
        // TODO 1 : envoyer un PATCH vers /api/candidatures/${id}
        //          avec le nouveau statut (e.target.value) dans le corps JSON

        const response=await fetch(`/api/candidatures/${id}`, { // quand l'user soumet le formulaire, cette ligne déclenche une requête POST vers API
    method: "PATCH",
    headers: {"Content-Type": "application/json"}, //les donnes seront en JSON
    body: JSON.stringify({
        statut: e.target.value})});
        // TODO 2 : si reponse.ok est faux : setErreur(message de l'API) ;
        //          sinon : setErreur("") puis router.refresh()

         const donnees=await response.json();
         if (!response.ok) {setErreur(donnees.erreur);
            return;
         }
         else{
            setErreur("");
            router.refresh();
    }
    }
    return (
        <>
            <select value={statut} onChange={changer}> //1 onchange detecte le changement et appelle changer(e)
                {/* TODO 3 : une <option> par statut de STATUTS (map + key) */}
                {STATUTS.map((s) => (
    <option value={s} key={s}>
        {s}
    </option>
))}
            </select>
            {erreur && <span style={{ color: "red" }}> {erreur}</span>}
        </>
    );
}