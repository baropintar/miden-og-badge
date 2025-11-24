import { ImageResponse } from "@vercel/og";

export const config = {
  runtime: "edge",
};

// daftar X handle yang eligible
const eligibleHandles = [
  "seta",
  "listenmin",
  "midenalpha",
  "triaog",
  "zeroknowledgepro",
  // tambahkan handle lain di sini
];

export default function handler(req) {
  const { searchParams } = new URL(req.url);
  let handle = searchParams.get("name") || "";

  // hapus @ kalau user input @seta
  handle = handle.replace("@", "").toLowerCase();

  const isEligible = eligibleHandles.includes(handle);

  // ❌ Jika TIDAK eligible
  if (!isEligible) {
    return new ImageResponse(
      (
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            background: "#2B1346",
            color: "white",
            fontSize: 40,
            fontWeight: 700,
          }}
        >
          ❌ Not Eligible for Miden OG Badge
        </div>
      ),
      { width: 1200, height: 630 }
    );
  }

  // ✅ Jika eligible → munculkan badge
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          background: "#2B1346",
          color: "white",
          fontSize: 48,
          fontWeight: 700,
        }}
      >
        <div
          style={{
            fontSize: 24,
            marginBottom: 20,
            opacity: 0.8,
          }}
        >
          Miden Special Badge
        </div>

        <div
          style={{
            padding: "20px 40px",
            borderRadius: "20px",
            background: "#6B31FF",
            fontSize: 40,
            boxShadow: "0 0 20px #944dff",
          }}
        >
          @{handle}
        </div>

        <p style={{ fontSize: 20, marginTop: 30, opacity: 0.7 }}>
          Verified OG Member
        </p>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
