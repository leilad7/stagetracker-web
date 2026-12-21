import Image from "next/image";
import styles from "./page.module.css";
import CandidatureLigne from "./CandidatureLigne";
import { getCandidatures } from "@/lib/candidatures";

import FormulaireCandidature from "./FormulaireCandidature";
import { estARelancer } from "../lib/relance";

/*

export default function Home() {
  return (
  <div>
   <h1> StageTracker </h1>
   {candidatures.map((candidature)=>(
		<p key={candidature.id}>
		{candidature.entreprise}-{candidature.statut}-{candidature.dateEnvoi} - {candidature.dateRelance}
		</p>
   ))}
   </div>
  );
}
*/

export default async function Home() {
  const candidatures=await getCandidatures(); // recupere un tableau de candidatures
  const nbARelancer = candidatures.filter(estARelancer).length;
	return (
  <div>
    <FormulaireCandidature />
    <h1>StageTracker</h1>

<a href="statistique/stats">VOIR PAGE DE STATISTIQUES</a>

{nbARelancer===0 ? (
    <p>Aucune candidature à relancer</p>
) : (
    <p>
        <strong>
            {nbARelancer} candidature{nbARelancer>1?"s":""} à relancer
        </strong>
    </p>
)}
    <table>
      <thead>
        <tr> 
          <th> Entreprise</th>
          <th> Statut </th>
          <th> Date Envoi</th>
          <th> Date Relance</th>
        </tr>
      </thead>
      <tbody>
        {candidatures.map((candidature)=>(
         <CandidatureLigne
         
          candidature={candidature}
                        />
        ))}
      </tbody>
    </table>
  </div>
  
);

}