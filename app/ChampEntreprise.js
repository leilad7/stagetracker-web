"use client";
import { useState, useEffect } from "react";
export default function ChampEntreprise({ entreprise, setEntreprise }) {

    const [suggestions, setSuggestions] = useState([]);//contient lst des entreprises proposées par l'api selon ce que l'user tape
    const [choisi, setChoisi] = useState(false); //indique si l'user a cliqué sur une entreprise proposee (true false)
//ces usestate permettent de mémoriser des informations dans mon composant
//on les utilise pour afficher les informations en cas de changement


    useEffect(() => { //300ms après que l'user ait clique dessus
        if (choisi || entreprise.length < 2) {
            setSuggestions([]);
            return  }

        const minuteur = setTimeout(async () => {
            //envoyer requete à l'api
            try {const reponse = await fetch(`/api/entreprises?q=${encodeURIComponent(entreprise)}`);
                if (reponse.ok) {
                    setSuggestions(await reponse.json());  } else {
                    setSuggestions([]);}
            } catch {
                setSuggestions([]);
            }
        }, 300);return () => clearTimeout(minuteur);
    }, [entreprise, choisi]);

        return (
        <div style={{ position: "relative" }}>
            <input
                value={entreprise}
                onChange={(e) => { setEntreprise(e.target.value); setChoisi(false); }}
                placeholder="Rechercher une entreprise"
            />

            {suggestions.length > 0 && (
                <ul style={{
                    position: "absolute", top: "100%", left: 0, zIndex: 10,
                    margin: 0, padding: 0, listStyle: "none", minWidth: "100%",
                    background: "white", color: "#222", border: "1px solid #ccc"
                }}>
                    {suggestions.map((e) => (
                        <li
                            key={e.siren}
                            style={{ padding: "6px 10px", cursor: "pointer" }}
                            onClick={() => {
                                setEntreprise(e.nom_complet);
                                setChoisi(true);
                                setSuggestions([]);
                            }}
                        >
                            {e.nom_complet}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}