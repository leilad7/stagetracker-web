"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { STATUTS } from "../lib/statuts";

export default function BoutonSupprimer({ id, statut }) {
    const router = useRouter();
    const [erreur, setErreur] = useState("");

    async function supprimer() {
        
        const response=await fetch(`/api/candidatures/${id}`, { // quand l'user clique sur le bouton, cette ligne déclenche une requête DELETE vers API
    method: "DELETE",
    headers: {"Content-Type": "application/json"}, //les donnes seront en JSON
    });
    const donnees=await response.json();
         if (!response.ok) {setErreur(donnees.erreur);
            return;
         }
         else{
            setErreur("");
            router.refresh();}
    
    
    
    }
    return (
    <>
        <button onClick={supprimer}>
            Supprimer
        </button>

        {erreur && <p>{erreur}</p>}
    </>
);
}