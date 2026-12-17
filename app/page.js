import Image from "next/image";
import styles from "./page.module.css";
import CandidatureLigne from "./CandidatureLigne";
import { getCandidatures } from "@/lib/candidatures";

import FormulaireCandidature from "./FormulaireCandidature";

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

	return (
  <div>
    <FormulaireCandidature />
    <h1>StageTracker</h1>
<a href="/statistique">Stat</a>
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