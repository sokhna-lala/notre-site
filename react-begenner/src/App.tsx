import { useEffect, useState } from "react";

import CardProduit from "./components/CardProduit";
export default function App() {
  // const tabUser = [
  //   {
  //     id: 1,
  //     nom: "Sarr",
  //     prenom: "Sokhna lala",
  //     telephone: "+221 77 123 45 67",
  //     sexe: "Femme",
  //   },
  //   {
  //     id: 2,
  //     nom: "Diop",
  //     prenom: "Mamadou",
  //     telephone: "+221 78 234 56 78",
  //     sexe: "Homme",
  //   },
  //   {
  //     id: 3,
  //     nom: "Fall",
  //     prenom: "Awa",
  //     telephone: "+221 76 345 67 89",
  //     sexe: "Femme",
  //   },
  // ];
  // const [user, setUser] = useState({
  //   id: 0,
  //   nom: "lala",
  //   prenom: "aicha",
  // });
  // return (
  //   <div>
  //     <ul>
  //       {tabUser.map((user) => (
  //         <li key={user.id}>
  //           {user.prenom} {user.nom} {user.id}
  //         </li>
  //       ))}
  //     </ul>
  //   </div>
  // );
  const [count, setCount] = useState(0);
  const calcule = () => {
    setCount(count + 1);
  };
  //fonction pour calculer la surface
  const surface = (a: number, b: number) => {
    setResult(a * b);
  };
  //initialisation du compsant
  const [result, setResult] = useState(0);
  //au mencement calcule la surface
  useEffect(() => {
    surface(count, count + 1);
  }, [count]);
  return (
    <>
      <button onClick={calcule}>Incrémenter</button>
      <h1> {count}</h1>
      <p>surface :{result} </p>

      <CardProduit
        titre={" Chaussure"}
        description="Chaussure de sport tres confortable"
        prix={500}
        photo={
          "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIfjy0xPitoSM6kf5CGhvfY5czp4J4gAJdgA&s"
        }
      />
    </>
  );
}
