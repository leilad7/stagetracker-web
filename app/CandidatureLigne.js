import Image from "next/image";
import styles from "./page.module.css";
import candidatures from "./page.js";

export default function CandidatureLigne(props) {
    return (
        <tr>
            <td>{props.candidature.entreprise}</td>
            <td>{props.candidature.statut}</td>
            <td>{props.candidature.dateEnvoi}</td>
            <td>{props.candidature.dateRelance ?? "Aucune relance"}</td>
        </tr>
    );
}