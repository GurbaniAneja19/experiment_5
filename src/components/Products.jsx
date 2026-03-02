import { useSelector } from "react-redux";

const Products = () => {
  const { products } = useSelector((state) => state.products);

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
        gap: "30px",
        padding: "40px",
      }}
    >
      {products.map((item) => (
        <div
          key={item.id}
          style={{
            background: "#ffffff",
            borderRadius: "20px",
            overflow: "hidden",
            boxShadow: "0 15px 35px rgba(255, 105, 180, 0.2)",
            transition: "0.3s ease",
          }}
        >
          {/* PRODUCT IMAGE */}
          <img
            src={`${item.image}?auto=format&fit=crop&w=600&q=80`}
            alt={item.title}
            style={{
              width: "100%",
              height: "350px",
              objectFit: "cover",
            }}
          />

          {/* PRODUCT DETAILS */}
          <div style={{ padding: "20px", textAlign: "center" }}>
            <h3
              style={{
                color: "#d63384",
                fontSize: "20px",
                marginBottom: "10px",
              }}
            >
              {item.title}
            </h3>

            <p
              style={{
                fontSize: "22px",
                fontWeight: "bold",
                color: "#ff1493",
                marginBottom: "15px",
              }}
            >
              ₹{item.price}
            </p>

            <button
              style={{
                background: "linear-gradient(45deg, #ff69b4, #ff1493)",
                border: "none",
                padding: "12px 25px",
                borderRadius: "30px",
                color: "white",
                cursor: "pointer",
                fontWeight: "bold",
                fontSize: "14px",
                transition: "0.3s",
              }}
              onMouseOver={(e) =>
                (e.target.style.transform = "scale(1.05)")
              }
              onMouseOut={(e) =>
                (e.target.style.transform = "scale(1)")
              }
            >
              Add to Cart 💖
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Products;