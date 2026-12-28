import Head from "next/head";

export default function Monitoring3D() {
    return (
        <div style={{
            minHeight: "100vh",
            background: "linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexDirection: "column",
            color: "#fff",
            fontFamily: "'Segoe UI', 'Roboto', 'Arial', sans-serif"
        }}>
            <Head>
                <title>Monitoring Device - HealConnect</title>
                <meta name="description" content="Monitoring Device Details - HealConnect" />
            </Head>
            <div style={{
                background: "rgba(255,255,255,0.1)",
                borderRadius: "32px",
                boxShadow: "0 16px 48px rgba(0,0,0,0.3)",
                padding: "48px 32px",
                maxWidth: "700px",
                width: "100%",
                textAlign: "center",
                position: "relative"
            }}>
                <h1 style={{
                    fontSize: "2.8rem",
                    fontWeight: 800,
                    marginBottom: "24px",
                    letterSpacing: "1px",
                    textShadow: "0 2px 8px #2575fc"
                }}>
                    Monitoring Device Details
                </h1>
                <div style={{
                    background: "linear-gradient(135deg, #f7971e 0%, #ffd200 100%)",
                    borderRadius: "24px",
                    boxShadow: "0 8px 24px rgba(247,151,30,0.2)",
                    padding: "32px 24px",
                    color: "#fff",
                    marginBottom: "24px",
                    transform: "perspective(600px) rotateX(8deg) scale(1.03)",
                    transition: "transform 0.3s"
                }}>
                    <h2 style={{ fontSize: "1.5rem", fontWeight: 700 }}>Monitoring Device</h2>
                    <ul style={{ textAlign: "left", marginTop: "16px", fontSize: "1.1rem" }}>
                        <li>Device ID: <b>HC-2025-001</b></li>
                        <li>Status: <b>Online</b></li>
                        <li>Location: <b>Room 302, Apollo Hospital</b></li>
                        <li>Last Sync: <b>2 min ago</b></li>
                    </ul>
                </div>
                <div style={{ marginTop: "32px" }}>
                    <button
                        style={{
                            background: "linear-gradient(90deg, #ee0979 0%, #ff6a00 100%)",
                            color: "#fff",
                            fontWeight: 700,
                            fontSize: "1.1rem",
                            padding: "16px 32px",
                            border: "none",
                            borderRadius: "16px",
                            boxShadow: "0 4px 16px rgba(238,9,121,0.2)",
                            cursor: "pointer",
                            transition: "background 0.3s"
                        }}
                        onClick={() => window.close()}
                    >
                        Close Model
                    </button>
                </div>
            </div>
        </div>
    );
}
