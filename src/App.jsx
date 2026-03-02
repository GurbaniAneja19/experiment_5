import Products from "./components/Products";

function App() {
  return (
    <div
      style={{
        background: "linear-gradient(to right, #ffe6f0, #ffd6eb)",
        minHeight: "100vh",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          paddingTop: "30px",
          color: "#c2185b",
          fontSize: "40px",
        }}
      >
        💖 My Luxury Fashion Store 💖
      </h1>

      <Products />
    </div>
  );
}

export default App;