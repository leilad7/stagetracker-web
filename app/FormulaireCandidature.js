
"use client"; //dit à next que composant doit fonctionner cote navi

import { useState } from "react";
import { useRouter } from "next/navigation";
import { STATUTS } from "../lib/statuts";
import ChampEntreprise from "./ChampEntreprise";

export default function FormulaireCandidature() { //composant qui affiche formulaire
    const router = useRouter();
    const [entreprise, setEntreprise] = useState(""); 
    const [statut, setStatut] = useState("a_contacter");
    const [dateEnvoi, setDateEnvoi] = useState("");
    const [erreur, setErreur] = useState("");

    async function envoyer(e) {
        e.preventDefault();

        const response = await fetch("/api/candidatures", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({
                entreprise: entreprise,
                statut: statut,
                dateEnvoi: dateEnvoi
            })
        });

        const donnees = await response.json();

        if (!response.ok) {
            setErreur(donnees.erreur);
            return;
        }
        else {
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

            <ChampEntreprise
                entreprise={entreprise}
                setEntreprise={setEntreprise}
            />

            <select
                value={statut}
                onChange={(e) => setStatut(e.target.value)}
            >
                {STATUTS.map((s) => (
                    <option key={s} value={s}>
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

            <button type="submit">Ajouter</button>
        </form>
    );
}
