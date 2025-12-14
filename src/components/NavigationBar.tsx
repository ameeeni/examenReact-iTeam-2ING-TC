import { Link } from "react-router-dom";

const NavigationBar = () => {
  return (
    <nav
      style={{
        width: "100%",
        backgroundColor: "#282c34",
        color: "white",
        padding: "16px 0",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          margin: 0,
          marginBottom: "12px",
        }}
      >
        Examen React
      </h2>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "16px",
        }}
      >
        <Link
          to="/posts"
          style={{
            minWidth: "140px",
            textAlign: "center",
            padding: "8px 16px",
            borderRadius: "6px",
            backgroundColor: "#61dafb",
            color: "#000",
            textDecoration: "none",
            fontWeight: 500,
          }}
        >
          Posts
        </Link>

        <Link
          to="/add-post"
          style={{
            minWidth: "140px",
            textAlign: "center",
            padding: "8px 16px",
            borderRadius: "6px",
            backgroundColor: "#61dafb",
            color: "#000",
            textDecoration: "none",
            fontWeight: 500,
          }}
        >
          Add new Post
        </Link>
      </div>
    </nav>
  );
};

export default NavigationBar;
