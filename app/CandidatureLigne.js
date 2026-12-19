import Image from "next/image";
import styles from "./page.module.css";
import candidatures from "./page.js";
import StatutSelect from "./StatutSelect";
import BoutonSupprimer from "./BoutonSupprimer";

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
            <td>
            <StatutSelect
        id={props.candidature.id}
        statut={props.candidature.statut}
    />
            </td>
            <td>{props.candidature.dateEnvoi}</td>
            <td>{props.candidature.dateRelance ?? "Aucune relance"}</td>
            <BoutonSupprimer id={props.candidature.id} />
        </tr>
    );
}