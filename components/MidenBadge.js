export default function MidenBadge({ handle }) {
  const cleanHandle = handle.replace("@", "");

  // gunakan unavatar yang stabil
  const pfpUrl = `https://unavatar.io/x/${cleanHandle}`;

  return (
    <div
      style={{
        marginTop: "20px",
        padding: "20px",
        background: "#1a1a1a",
        borderRadius: "12px",
        border: "1px solid #333",
        width: "300px",
        textAlign: "center",
        boxShadow: "0 0 15px rgba(255,122,0,0.3)",
      }}
    >
      <img
        src={pfpUrl}
        onError={(e) => {
          e.target.src = "/default.png";
          console.log("ERROR PFP:", pfpUrl);
        }}
        alt="pfp"
        style={{
          width: "110px",
          height: "110px",
          borderRadius: "50%",
          border: "4px solid #ff7a00",
          marginBottom: "10px",
          objectFit: "cover",
        }}
      />

      <h2 style={{ color: "#ff7a00", marginBottom: "8px" }}>Miden OG Badge</h2>
      <p style={{ color: "#bbb" }}>@{cleanHandle}</p>
    </div>
  );
}
