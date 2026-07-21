import "./App.css";
import ProductList from "./components/ProductList";

function App() {
  return (
    <div className="App">
      <div className="app-wrapper">
        <h1 className="app-title">Products</h1>
      </div>
      <ProductList />
    </div>
  );
}

export default App;
