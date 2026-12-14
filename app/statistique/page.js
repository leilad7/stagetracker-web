import { getCandidatures } from "@/lib/candidatures.js";
import {compterStatut} from "./stats.js";
export default async function Statistique() {
    const stats= await compterStatut();
    return (
        <div>
            <h1>Statistiques</h1>
            <a href="/">Accueil</a>

    <table>
      <thead>
        <tr>
          <th> Statut </th>
          <th> Nombre </th>
        </tr>
      </thead>
      <tbody>
        
        {Object.entries(stats).map(([statut,nombre])=>(
            <tr>
          <td>{statut}</td>
          <td>{nombre}</td>
                </tr>        
        ))}
      </tbody>
    </table>
  </div>
    )};

    
    

