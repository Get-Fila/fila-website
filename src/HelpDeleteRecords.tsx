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
  whiteSpace: "nowrap",
};

// Every row but Test results is deleted the same way: open the Chart section,
// tap the entry, then Delete in the ⋮ menu (see "Delete one entry").
const ROWS: { data: string; where: React.ReactNode }[] = [
  {
    data: "Conditions & treatments",
    where: (
      <>
        Chart → <strong>Conditions &amp; Treatments</strong>. This includes
        allergies, surgeries and vaccinations.
      </>
    ),
  },
  {
    data: "Medications & supplements",
    where: (
      <>
        Chart → <strong>Medications</strong>. If you&rsquo;re still taking it,
        Fila asks whether you stopped taking it: tap{" "}
        <strong>Discontinue</strong> to keep it in your history as a past
        medication, or <strong>Delete</strong> to remove it.
      </>
    ),
  },
  {
    data: "Family history",
    where: (
      <>
        Chart → <strong>Family History</strong>.
      </>
    ),
  },
  {
    data: "Appointments",
    where: (
      <>
        Chart → <strong>Appointments</strong>.
      </>
    ),
  },
  {
    data: "Care team members",
    where: (
      <>
        Chart → <strong>Care Team</strong>. Their records stay in your chart. A
        provider with appointments can&rsquo;t be deleted, because every
        appointment needs a provider; Fila offers to archive them instead.
      </>
    ),
  },
  {
    data: "Reports",
    where: (
      <>
        Chart → <strong>Reports</strong>.
      </>
    ),
  },
  {
    data: "Test results",
    where: (
      <>
        Lab results, vitals and imaging can&rsquo;t be deleted one at a time.
        They&rsquo;re removed when you delete the record they came from with{" "}
        <strong>Delete record and data</strong> (above).
      </>
    ),
  },
];

export function HelpDeleteRecords() {
  return (
    <HelpLayout>
      <h1 style={h1}>Delete Individual Records and Data in Fila</h1>
      <p style={lede}>
        You don&rsquo;t have to delete your whole account to remove information
        from Fila. You can delete an individual health record, and you can
        delete individual entries in your chart (a medication, condition,
        appointment, report and so on). Deletions are permanent.
      </p>

      <h2 style={sectionTitle}>Delete a health record</h2>
      <p style={body}>
        A record is a document you uploaded, such as a lab report or visit
        summary. When you upload a record, Fila also reads health information
        from it: test results, conditions, medications, imaging, and providers.
      </p>
      <ol style={steps}>
        <li>
          Open Fila and tap <strong>Chart</strong> at the bottom of the screen.
        </li>
        <li>
          Tap <strong>Records</strong>, then tap the record you want to delete.
        </li>
        <li>
          Tap the ⋮ menu at the top right, then tap <strong>Delete</strong>.
        </li>
        <li>
          Choose what to remove:
          <ul style={{ ...list, margin: "8px 0 0" }}>
            <li>
              <strong>Delete record only</strong> deletes the document.
              Anything already read from it stays in your chart.
            </li>
            <li>
              <strong>Delete record and data</strong> deletes the document and
              the test results, conditions, medications and imaging that came
              from it, along with any provider Fila added from it that
              isn&rsquo;t linked to another record.
            </li>
          </ul>
        </li>
      </ol>

      <h2 style={sectionTitle}>Delete one entry in your chart</h2>
      <p style={body}>
        Deleting an entry removes only that entry. The record it came from and
        other entries stay in place. To delete one:
      </p>
      <ol style={steps}>
        <li>
          Open Fila and tap <strong>Chart</strong> at the bottom of the screen.
        </li>
        <li>Tap the section the entry is in (see the table below).</li>
        <li>Tap the entry to open it.</li>
        <li>
          Tap the ⋮ menu at the top right, then tap <strong>Delete</strong>.
        </li>
        <li>
          Tap <strong>Delete</strong> again to confirm.
        </li>
      </ol>
      <p style={note}>
        Conditions, treatments, medications and family history also open from
        the <strong>History</strong> tab. If an entry came from one of your
        records, deleting it also stops Fila from adding it back the next time
        your records are read.
      </p>

      <div style={{ overflowX: "auto", margin: "0 0 18px" }}>
        <table
          style={{
            borderCollapse: "collapse",
            width: "100%",
            minWidth: 460,
          }}
        >
          <thead>
            <tr>
              <th style={th}>Data</th>
              <th style={th}>Where to find it</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map((r) => (
              <tr key={r.data}>
                <td style={tdLabel}>{r.data}</td>
                <td style={td}>{r.where}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p style={note}>
        Deletions take effect immediately and can&rsquo;t be undone, so make
        sure you have the right entry open before you confirm.
      </p>

      <h2 style={sectionTitle}>Links you shared to a report</h2>
      <p style={body}>
        A link you shared to a report opens a PDF of it for 7 days, then stops
        working. Deleting your account turns off every link straight away.
      </p>
    </HelpLayout>
  );
}
