import {
  HelpLayout,
  h1,
  lede,
  sectionTitle,
  body,
  list,
  steps,
} from "./HelpLayout";

export function HelpDeleteAccount() {
  return (
    <HelpLayout>
      <h1 style={h1}>Delete Your Fila Account</h1>
      <p style={lede}>
        You can permanently delete your Fila account and all of its data from
        within the Fila app on iPhone or Android.
      </p>

      <h2 style={sectionTitle}>To delete your account</h2>
      <ol style={steps}>
        <li>Open Fila and sign in.</li>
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

      <h2 style={sectionTitle}>What gets deleted</h2>
      <p style={body}>
        When you delete your account, Fila immediately and permanently deletes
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
        <li>Any links you shared to a report, which stop working</li>
      </ul>
      <p style={body}>
        Afterwards you are signed out and see a message saying your account
        and all of its data have been deleted. To use Fila again you would need
        to create a new account.
      </p>
    </HelpLayout>
  );
}
