import Image from "next/image";
import styles from "./page.module.css";
import CandidatureLigne from "./CandidatureLigne";
const candidatures = [
  {
    id: 1,
    entreprise: "Atos",
    statut: "envoyee",
    dateEnvoi: "2026-12-01",
    dateRelance: "2026-12-07"
  },
  {
    id: 2,
    entreprise: "Safran",
    statut: "refus",
    dateEnvoi: "2026-12-01",
    dateRelance: null
  },
  {
    id: 3,
    entreprise: "Doordash",
    statut: "refus",
    dateEnvoi: "2026-11-20",
    dateRelance: null
  },
  {
    id: 4,
    entreprise: "Cryostar",
    statut: "refus",
    dateEnvoi: "2026-11-20",
    dateRelance: null
  }
];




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

export default function Home() {
	return (
  <div>
    <h1>StageTracker</h1>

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