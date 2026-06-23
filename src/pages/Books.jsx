import { useState } from "react";
import alchemist from "../assets/alchemist.jpg";
import atomicHabits from "../assets/atomichabits.jpg";
import richDad from "../assets/richDad.jpg";

function Books() {
  const [cart, setCart] = useState(0);
  const [search, setSearch] = useState("");

  const books = [
    {
      id: 1,
      title: "The Alchemist",
      author: "Paulo Coelho",
      description: "A famous self-help novel.",
      price: "₹399",
      image: alchemist,
    },
    {
      id: 2,
      title: "Atomic Habits",
      author: "James Clear",
      description: "Learn how small habits create big results.",
      price: "₹499",
      image: atomicHabits,
    },
    {
      id: 3,
      title: "Rich Dad Poor Dad",
      author: "Robert Kiyosaki",
      description: "A book about financial education and wealth.",
      price: "₹350",
      image: richDad,
    },
  ];

  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(to right, #e3f2fd, #f8f9fa)",
        paddingBottom: "40px",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          paddingTop: "20px",
          color: "#1a237e",
        }}
      >
        📚 Books Collection
      </h1>

      <div style={{ textAlign: "center", margin: "20px" }}>
        <input
          type="text"
          placeholder="Search books..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "12px",
            width: "320px",
            borderRadius: "25px",
            border: "1px solid #ccc",
            fontSize: "16px",
          }}
        />
      </div>

      <h2 style={{ textAlign: "center", color: "#333" }}>
        🛒 Cart: {cart}
      </h2>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "25px",
          marginTop: "30px",
          flexWrap: "wrap",
        }}
      >
        {filteredBooks.map((book) => (
          <div style={cardStyle} key={book.id}>
            <img
              src={book.image}
              alt={book.title}
              style={imageStyle}
            />

            <h3>{book.title}</h3>
            <p>{book.author}</p>
            <p>{book.description}</p>
            <h3>{book.price}</h3>

            <button
              style={cartButton}
              onClick={() => setCart(cart + 1)}
            >
              Add to Cart
            </button>

            <br />
            <br />

            <button
              style={buyButton}
              onClick={() =>
                alert("Order placed successfully!")
              }
            >
              Buy Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

const cardStyle = {
  background: "white",
  borderRadius: "15px",
  padding: "20px",
  width: "260px",
  textAlign: "center",
  boxShadow: "0 4px 15px rgba(0,0,0,0.15)",
};

const imageStyle = {
  width: "100%",
  height: "250px",
  objectFit: "cover",
  borderRadius: "10px",
};

const cartButton = {
  backgroundColor: "#ff9800",
  color: "white",
  border: "none",
  padding: "10px 15px",
  borderRadius: "5px",
  cursor: "pointer",
  fontWeight: "bold",
};

const buyButton = {
  backgroundColor: "#4caf50",
  color: "white",
  border: "none",
  padding: "10px 15px",
  borderRadius: "5px",
  cursor: "pointer",
  fontWeight: "bold",
};

export default Books;