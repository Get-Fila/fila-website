import {
  HelpLayout,
  h1,
  lede,
  sectionTitle,
  body,
  list,
  steps,
} from "./HelpLayout";

const platformTitle: React.CSSProperties = {
  ...body,
  fontWeight: 400,
  color: "#102a45",
  margin: "0 0 8px",
};

export function HelpDeleteAccount() {
  return (
    <HelpLayout>
      <h1 style={h1}>Delete Your My Fila Account</h1>
      <p style={lede}>
        You can permanently delete your My Fila account and all of its data from
        the My Fila app on iPhone or Android, or from My Fila on the web.
      </p>

      <h2 style={sectionTitle}>To delete your account</h2>
      <h3 style={platformTitle}>In the iPhone or Android app</h3>
      <ol style={steps}>
        <li>Open My Fila and sign in.</li>
        <li>
          Tap the menu icon (☰) at the top left of the screen to open the
          menu.
        </li>
        <li>
          Tap <strong>My Account</strong>.
        </li>
        <li>
          Tap <strong>Delete account</strong>.
        </li>
        <li>Enter your password.</li>
        <li>
          Tap <strong>Delete account</strong>.
        </li>
      </ol>

      <h3 style={platformTitle}>On the web</h3>
      <ol style={steps}>
        <li>Sign in to My Fila in your web browser.</li>
        <li>
          Open the account menu:
          <ul style={{ ...list, margin: "8px 0 0" }}>
            <li>
              On a computer: in the left sidebar, click{" "}
              <strong>Account</strong> (just below your name).
            </li>
            <li>
              On a phone or small window: tap the menu icon (☰) in the top
              bar, then tap <strong>Account</strong>.
            </li>
          </ul>
        </li>
        <li>
          Select <strong>Delete account</strong>.
        </li>
        <li>Enter your password.</li>
        <li>
          Click <strong>Delete my account</strong>.
        </li>
      </ol>

      <h2 style={sectionTitle}>What gets deleted</h2>
      <p style={body}>
        Wherever you delete it from, My Fila immediately and permanently deletes
        your account and all of its data. There is no waiting period, and
        deleted data cannot be recovered. This includes:
      </p>
      <ul style={list}>
        <li>Your login and profile information</li>
        <li>Every health record you uploaded (the original PDF files)</li>
        <li>
          Health information read from those records or added by you: test
          results, conditions and treatments, medications, and family history
        </li>
        <li>Your appointments and care team</li>
        <li>Reports you generated</li>
        <li>Any links you shared, which stop working</li>
      </ul>
      <p style={body}>
        Afterwards you are signed out. To use My Fila again you
        would need to create a new account.
      </p>
    </HelpLayout>
  );
}
