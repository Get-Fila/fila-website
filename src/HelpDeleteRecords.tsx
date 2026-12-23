import {
  HelpLayout,
  h1,
  lede,
  sectionTitle,
  body,
  list,
  steps,
  note,
} from "./HelpLayout";

const th: React.CSSProperties = {
  textAlign: "left",
  fontFamily: "'Montserrat', sans-serif",
  fontWeight: 600,
  fontSize: 13,
  color: "#102a45",
  padding: "10px 14px",
  borderBottom: "2px solid rgba(69,122,171,0.35)",
};

const td: React.CSSProperties = {
  fontWeight: 300,
  fontSize: 14.5,
  lineHeight: 1.6,
  color: "#244a73",
  padding: "12px 14px",
  borderBottom: "1px solid rgba(69,122,171,0.18)",
  verticalAlign: "top",
};

const tdLabel: React.CSSProperties = {
  ...td,
  fontWeight: 400,
  color: "#102a45",
};

const platformTitle: React.CSSProperties = {
  ...body,
  fontWeight: 400,
  color: "#102a45",
  margin: "0 0 8px",
};

// In the app every row but Test results is deleted the same way: open the
// Chart section, tap the entry, then Delete in the ⋮ menu. On the web each
// row says where the trash icon is.
const ROWS: { data: string; app: React.ReactNode; web: React.ReactNode }[] = [
  {
    data: "Conditions & treatments",
    app: (
      <>
        Chart → <strong>Conditions &amp; Treatments</strong>. This includes
        allergies, surgeries and vaccinations.
      </>
    ),
    web: (
      <>
        Health History → <strong>Conditions</strong> tab. Click the
        entry&rsquo;s trash icon and confirm. Allergies, surgeries and
        vaccinations are on the <strong>Timeline</strong> tab: click the entry,
        then <strong>Delete</strong>.
      </>
    ),
  },
  {
    data: "Medications & supplements",
    app: (
      <>
        Chart → <strong>Medications</strong>. If you&rsquo;re still taking it,
        My Fila asks whether you stopped taking it: tap{" "}
        <strong>Discontinue</strong> to keep it in your history as a past
        medication, or <strong>Delete</strong> to remove it.
      </>
    ),
    web: (
      <>
        Health History → <strong>Medications</strong> tab. Click the
        entry&rsquo;s trash icon.
      </>
    ),
  },
  {
    data: "Family history",
    app: (
      <>
        Chart → <strong>Family History</strong>.
      </>
    ),
    web: (
      <>
        Health History → <strong>Family History</strong> tab. Click the trash
        icon and confirm.
      </>
    ),
  },
  {
    data: "Appointments",
    app: (
      <>
        Chart → <strong>Appointments</strong>.
      </>
    ),
    web: (
      <>
        <strong>Appointments</strong>. Click the appointment&rsquo;s trash
        icon, or open it and click <strong>Delete</strong>, then confirm.
      </>
    ),
  },
  {
    data: "Care team / providers",
    app: (
      <>
        Chart → <strong>Care Team</strong>.
      </>
    ),
    web: (
      <>
        <strong>Provider Directory</strong>. Select the provider and click{" "}
        <strong>Remove</strong>.
      </>
    ),
  },
  {
    data: "Reports",
    app: (
      <>
        Chart → <strong>Reports</strong>.
      </>
    ),
    web: (
      <>
        <strong>Health Intelligence</strong>. Open the report, click the trash
        icon and confirm.
      </>
    ),
  },
  {
    data: "Lab results",
    app: (
      <>
        Can&rsquo;t be deleted one at a time. Delete the record they came from
        with <strong>Delete record and data</strong>.
      </>
    ),
    web: (
      <>
        Health History → <strong>Test Results</strong> tab. Only labs you
        added yourself have a trash icon. Labs from a record are removed by
        deleting that record with <strong>Also delete extracted data</strong>{" "}
        checked.
      </>
    ),
  },
  {
    data: "Vitals & imaging",
    app: (
      <>
        Can&rsquo;t be deleted one at a time. Delete the record they came from
        with <strong>Delete record and data</strong>.
      </>
    ),
    web: (
      <>
        Health History → <strong>Test Results</strong> tab. Click the trash
        icon on the reading or study.
      </>
    ),
  },
];

function EntryTable({
  platform,
  heading,
}: {
  platform: "app" | "web";
  heading: string;
}) {
  return (
    <div style={{ overflowX: "auto", margin: "0 0 18px" }}>
      <table style={{ borderCollapse: "collapse", width: "100%" }}>
        <thead>
          <tr>
            <th style={th}>Data</th>
            <th style={th}>{heading}</th>
          </tr>
        </thead>
        <tbody>
          {ROWS.map((r) => (
            <tr key={r.data}>
              <td style={tdLabel}>{r.data}</td>
              <td style={td}>{r[platform]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function HelpDeleteRecords() {
  return (
    <HelpLayout>
      <h1 style={h1}>Delete Individual Records and Data in My Fila</h1>
      <p style={lede}>
        You don&rsquo;t have to delete your whole account to remove information
        from My Fila. You can delete an individual health record, and you can
        delete individual entries in your health history (a medication,
        condition, appointment, report and so on), in the iPhone or Android
        app or on the web. Deletions are permanent.
      </p>

      <h2 style={sectionTitle}>Delete a health record</h2>
      <p style={body}>
        A record is a document you uploaded, such as a lab report or visit
        summary. When you upload a record, My Fila also reads health information
        from it: test results, conditions, medications, imaging, and providers.
        When you delete a record you choose whether that information goes too:
      </p>
      <ul style={list}>
        <li>
          <strong>Record only:</strong> deletes the document. Anything already
          read from it stays in your health history.
        </li>
        <li>
          <strong>Record and data:</strong> deletes the document and the test
          results, conditions, medications and imaging that came from it, along
          with any provider My Fila added from it who isn&rsquo;t linked to
          another record or an appointment.
        </li>
      </ul>

      <h3 style={platformTitle}>In the iPhone or Android app</h3>
      <ol style={steps}>
        <li>
          Open My Fila and tap <strong>Chart</strong> at the bottom of the screen.
        </li>
        <li>
          Tap <strong>Records</strong>, then tap the record you want to delete.
        </li>
        <li>
          Tap the ⋮ menu at the top right, then tap <strong>Delete</strong>.
        </li>
        <li>
          Tap <strong>Delete record only</strong> or{" "}
          <strong>Delete record and data</strong>.
        </li>
      </ol>

      <h3 style={platformTitle}>On the web</h3>
      <ol style={steps}>
        <li>
          Sign in to My Fila in your web browser and go to{" "}
          <strong>Records</strong>.
        </li>
        <li>Find the record and click the trash icon on its row.</li>
        <li>
          Leave <strong>Also delete extracted data</strong> checked to delete
          the record and its data, or uncheck it to delete the record only.
        </li>
        <li>
          Click <strong>Delete</strong>.
        </li>
      </ol>
      <p style={note}>
        On the web, a message with an <strong>Undo</strong> button appears for
        about 5 seconds. The record isn&rsquo;t removed until it closes. To
        delete several records at once, check each one (or use{" "}
        <strong>Select all</strong>), click the trash icon in the bar that
        appears, then click <strong>Delete all</strong>.
      </p>

      <h2 style={sectionTitle}>Delete one entry in your health history</h2>
      <p style={body}>
        Deleting an entry removes only that entry. The record it came from and
        other entries stay in place. If an entry came from one of your records,
        deleting it also stops My Fila from adding it back the next time your
        records are read.
      </p>

      <h3 style={platformTitle}>In the iPhone or Android app</h3>
      <ol style={steps}>
        <li>
          Open My Fila and tap <strong>Chart</strong> at the bottom of the screen.
        </li>
        <li>Tap the section the entry is in (see the table below).</li>
        <li>
          Tap the entry to open it. Conditions, treatments, medications and
          family history also open from the <strong>History</strong> tab.
        </li>
        <li>
          Tap the ⋮ menu at the top right, then tap <strong>Delete</strong>.
        </li>
        <li>
          Tap <strong>Delete</strong> again to confirm.
        </li>
      </ol>
      <EntryTable platform="app" heading="Where to find it" />

      <h3 style={platformTitle}>On the web</h3>
      <p style={body}>
        Sign in to My Fila in your web browser. Each kind of entry is on its own
        page:
      </p>

      <EntryTable platform="web" heading="Where to delete it" />

      <p style={note}>
        Apart from deleting records on the web, deletions take effect
        immediately and can&rsquo;t be undone, so make sure you have the right
        entry before you confirm. A care team member with appointments
        can&rsquo;t be deleted, because every appointment needs a provider;
        My Fila offers to archive them instead.
      </p>

      <h2 style={sectionTitle}>Links you shared</h2>
      <p style={body}>
        A report you share from the app makes a link that works for 7 days.
        Records you share on the web make a link that lasts as long as you
        chose when you made it, from 24 hours to 30 days. On the web you can
        turn a link off sooner: on <strong>Records</strong>, check a record,
        click the share icon in the bar that appears, and click{" "}
        <strong>Revoke</strong> next to the link under{" "}
        <strong>Active Share Links</strong>. Anyone holding that link loses
        access immediately. Deleting your account turns off every link.
      </p>
    </HelpLayout>
  );
}
