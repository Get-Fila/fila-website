import { HelpLayout, h1, lede, body } from "./HelpLayout";

const ARTICLES = [
  {
    href: "/help/delete-account/",
    title: "Delete Your My Fila Account",
    summary:
      "Permanently delete your My Fila account and all of its data from within the app.",
  },
  {
    href: "/help/delete-records/",
    title: "Delete Individual Records and Data in My Fila",
    summary:
      "Remove a single health record, or one entry in your chart, without deleting your whole account.",
  },
];

const card: React.CSSProperties = {
  display: "block",
  textDecoration: "none",
  background: "#fff",
  border: "1px solid rgba(173,204,230,0.5)",
  borderRadius: 12,
  padding: "20px 22px",
  margin: "0 0 16px",
  transition: "transform 0.25s, box-shadow 0.25s",
};

export function HelpIndex() {
  return (
    <HelpLayout showBack={false}>
      <h1 style={h1}>Help Center</h1>
      <p style={lede}>
        Guides for managing your account and your health data in My Fila.
      </p>

      {ARTICLES.map((a) => (
        <a key={a.href} href={a.href} className="fila-card" style={card}>
          <span
            style={{
              display: "block",
              fontFamily: "'Montserrat', sans-serif",
              fontWeight: 600,
              fontSize: 17,
              color: "#102a45",
              margin: "0 0 6px",
            }}
          >
            {a.title}
          </span>
          <span style={{ ...body, margin: 0 }}>{a.summary}</span>
        </a>
      ))}
    </HelpLayout>
  );
}
