function Card({ children }) {
  return <div style={cardStyle}>{children}</div>;
}

export default Card;

const cardStyle = {
  border: "1px solid #000",
  padding: "10px",
  boxShadow: "0 0 10px 0 rgba(0, 0, 0, 0.1)",
  borderRadius: "5px",
  margin: "10px",
  width: "300px",
  height: "200px",
};
