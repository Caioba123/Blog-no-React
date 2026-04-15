function Card({ titulo, preco, imagem }) {
  return (
    <div className="card shadow-sm">
      <img 
        src={imagem} 
        className="card-img-top"
        style={{ height: "150px", objectFit: "cover" }}
      />

      <div className="card-body">
        <h5>{titulo}</h5>
        <p>{preco}</p>

        <button className="btn btn-primary w-100">
          Ouvir
        </button>
      </div>
    </div>
  );
}

export default Card;