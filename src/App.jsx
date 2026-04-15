import Header from "./componets/Header";
import Lista from "./componets/Lista";



function App() {
  return (
    <div className="bg-secondary min-vh-100 p-4">

      <div className="row justify-content-center">

        {/* CONTEÚDO CENTRAL */}
        <div className="col-md-8">
          <div className="bg-white p-3 rounded shadow">
            <Header />
            <Lista />
          </div>
        </div>

      </div>
    </div>
  );
}

export default App;