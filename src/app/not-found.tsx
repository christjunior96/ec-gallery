import Link from "next/link";

export default function NotFound() {
  return (
    <main
      className="wrap"
      style={{
        minHeight: "80svh",
        display: "grid",
        alignContent: "center",
        gap: "1.5rem",
      }}
    >
      <p className="label">Seite nicht gefunden</p>
      <h1 style={{ fontSize: "clamp(3rem, 12vw, 11rem)" }}>
        Hier hängt <em>kein Bild</em>.
      </h1>
      <p>
        <Link className="link" href="/">
          Zurück zur Startseite
        </Link>
      </p>
    </main>
  );
}
