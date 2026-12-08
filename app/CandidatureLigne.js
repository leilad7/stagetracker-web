import Image from "next/image";
import styles from "./page.module.css";
import candidatures from "./page.js";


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
    return (
        <tr>
            <td>{props.candidature.entreprise}</td>
            <td style={{ color: obtenirCouleur(props.candidature.statut)}}>
            {props.candidature.statut}
            </td>
            <td>{props.candidature.dateEnvoi}</td>
            <td>{props.candidature.dateRelance ?? "Aucune relance"}</td>
        </tr>
    );
}