import Card from "./Card";
import vibes from "../assets/4M Vibes.jpg";
import ballena from "../assets/Ballena.jpg"
import banco from "../assets/Banco.jpg"
import burocracia from "../assets/Burocracia.jpg"
import horas from "../assets/Horas Iguais.jpg"
import terapia from "../assets/Terapia.jpg"

function Lista() {
  const produtos = [
    { id: 1, titulo: "4M Vibes", descricao: "Música do Sportify", img: vibes },
    { id: 2, titulo: "Ballena", descricao: "Música do Sportify", img: ballena },
    { id: 3, titulo: "Banco", descricao: "Música do Sportify", img: banco },
    { id: 4, titulo: "Burocracia", descricao: "Música do Sportify", img: burocracia },
    { id: 5, titulo: "Horas Iguais", descricao: "Música do Sportify", img: horas },
    { id: 6, titulo: "Terapia", descricao: "Música do Sportify", img: terapia },
  ];

  
  return (
    <div className="container mt-3">
      <div className="row">
        {produtos.map((p) => (
          <div key={p.id} className="col-md-4 mb-3">
            <Card 
              titulo={p.titulo} 
              preco={p.descricao} 
              imagem={p.img} 
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Lista;