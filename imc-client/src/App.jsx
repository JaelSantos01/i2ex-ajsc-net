import { useState } from "react"

import ApiController from "./controller/api.controller";

function App() {

  const[imc, setImc] = useState({
    peso: 0,
    altura:0
  });

  const[calcule, setCalcule] = useState(0);

  const handleChange = (e)=>{
    const{name, value} = e.target;
    setImc( prev => {
      return{
        ...prev,
        [name]: value
      }
    });
  }

  const handleSubmit = async() =>{
    const response = await ApiController.calculatorImc(imc);
    setCalcule(response.data);
  }

  return (
    <>
      <nav className="navbar bg-body-tertiary">
        <div className="container-fluid">
          <a className="navbar-brand" href="#">Ana Jael Santos Carbajal 10°C </a>
        </div>
      </nav>

      <div className="container mt-4">
        <h2>Calculadora de IMC</h2>
        <hr />
        <div className="row">
          <input type="number" name="altura"  placeholder="Altura" onChange={handleChange} />
          <input type="number" name="peso" id="peso"  placeholder="peso" onChange={handleChange}/>
        </div>
        <button className="btn btn-primary" onClick={handleSubmit}>Calcular</button>
        <br />
        <h3>Resultado de IMC: {calcule}</h3>
      </div>
    </>
  )
}

export default App
