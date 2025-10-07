import { useState } from "react";

function App() {
  const [firstname, setFirstname] = useState("sokhna lala");
  const handleChange = (e) => {
    e.preventDefault();

    console.log(new FormData(e.target));
  };
  return;
  <form onSubmit={handleChange}>
    <input type="text" name="fisrttname" />
    {firstname}
    <button>Envoyer</button>
  </form>;
}
export default App;
