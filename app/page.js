import Image from "next/image";
import styles from "./page.module.css";
import CandidatureLigne from "./CandidatureLigne";
import { getCandidatures } from "@/lib/candidatures";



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
  const resultat=await getCandidatures(); // recupere la response : tableau json + code http
  const candidatures=await resultat.json(); // prend uniquement tableau
	return (
  <div>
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
          key={candidature.id}
          candidature={candidature}
                        />
        ))}
      </tbody>
    </table>
  </div>
);

}