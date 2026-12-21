import Image from "next/image";
import styles from "./page.module.css";
import candidatures from "./page.js";
import StatutSelect from "./StatutSelect";
import BoutonSupprimer from "./BoutonSupprimer";
import { estARelancer } from "../lib/relance";

function obtenirCouleur(statut) {
    if (statut==="accepte") {
        return "green";
    }
    else if (statut==="refus") {
        return "red";
    }
    else if (statut==="envoyee") {
        return "blue";
    }
    else if (statut==="entretien") {
        return "orange";
    }

    return "black";
}

export default function CandidatureLigne(props) {
     const aRelancer = estARelancer(props.candidature);
    return (
        <tr
             style={{ backgroundColor: aRelancer ? "#fff3cd" : "transparent" }}>
            <td>{props.candidature.entreprise}</td>
            <td>
            <StatutSelect statut={props.candidature.statut}/></td>
            <td>{props.candidature.dateEnvoi}</td>
            <td>{props.candidature.dateRelance ?? "Aucune relance"}</td>
            <td>{aRelancer && <strong style={{ color: "#b45309" }}>À relancer</strong>}</td>
            <td><BoutonSupprimer id={props.candidature.id} /></td>
            </tr>
            
    );
}