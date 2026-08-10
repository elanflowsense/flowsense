import { LegalLayout } from '@/components/legal-layout'

export const metadata = {
  title: 'Privacy Policy',
  description:
    'How FlowSense Solutions collects, uses, stores, and deletes data in the FlowSense CFO Dashboard, including data accessed from QuickBooks Online.',
}

export default function PrivacyPolicy() {
  return (
    <LegalLayout title="Privacy Policy" effectiveDate="August 10, 2026">
      <p>
        This Privacy Policy explains how FlowSense Solutions (&ldquo;FlowSense,&rdquo;
        &ldquo;we,&rdquo; &ldquo;us&rdquo;) collects, uses, stores, shares, and
        deletes information in connection with the FlowSense CFO Dashboard (the
        &ldquo;App&rdquo;), including information we access from Intuit
        QuickBooks Online (&ldquo;QuickBooks&rdquo;) when you connect your
        QuickBooks company to the App.
      </p>
      <p>
        The App is provided to FlowSense clients and prospective clients as a
        financial reporting dashboard. It is not a consumer product and is not
        directed to children.
      </p>

      <h2>1. Information we collect</h2>

      <h3>QuickBooks data</h3>
      <p>
        When you authorize the connection, Intuit issues us an access token
        scoped to <code>com.intuit.quickbooks.accounting</code> with read-only
        access. Using that token, we read accounting data from your QuickBooks
        company, which may include:
      </p>
      <ul>
        <li>Chart of accounts, journal entries, and trial balance data</li>
        <li>
          Profit &amp; loss, balance sheet, cash flow, and other standard
          QuickBooks reports
        </li>
        <li>Invoices, bills, payments, credit memos, and related transactions</li>
        <li>
          Customer and vendor records, including business contact details stored
          in QuickBooks
        </li>
        <li>Company profile information, such as legal name and fiscal year</li>
      </ul>
      <p>
        We request read-only access. The App does not create, modify, or delete
        records in your QuickBooks company. We do not request or access
        QuickBooks Payroll or QuickBooks Payments data.
      </p>

      <h3>Authentication and account data</h3>
      <p>
        We store the OAuth 2.0 access token, refresh token, and QuickBooks
        company ID (realm ID) issued by Intuit, along with the name and email
        address of the person who authorized the connection. We never receive or
        store your Intuit username or password.
      </p>

      <h3>Technical and usage data</h3>
      <p>
        We collect standard server and application logs, including IP address,
        browser type, timestamps, pages viewed, and errors encountered. These
        logs are used for security monitoring and troubleshooting.
      </p>

      <h2>2. How we use information</h2>
      <p>We use the information described above only to:</p>
      <ul>
        <li>
          Authenticate your connection to QuickBooks and keep it active through
          token refresh
        </li>
        <li>
          Retrieve, calculate, and display financial metrics, charts, and reports
          in the dashboard
        </li>
        <li>
          Cache retrieved data so the dashboard loads quickly and can show
          period-over-period comparisons
        </li>
        <li>Diagnose errors, monitor security, and support you when you ask for help</li>
        <li>Comply with legal obligations</li>
      </ul>
      <p>
        <strong>
          We do not sell your data, rent it, or share it with advertisers. We do
          not use your QuickBooks data to train machine learning or AI models,
          and we do not use it for any purpose unrelated to providing the
          dashboard to you.
        </strong>
      </p>

      <h2>3. Storage and retention</h2>
      <p>
        The App stores OAuth tokens and a cached copy of the QuickBooks data
        needed to render your dashboard. Data is held in our cloud-hosted
        application database in the United States.
      </p>
      <ul>
        <li>
          <strong>Cached QuickBooks data</strong> is refreshed on an ongoing
          basis and retained for as long as your connection remains active.
        </li>
        <li>
          <strong>OAuth tokens</strong> are retained until you disconnect the App
          or the tokens expire or are revoked by Intuit.
        </li>
        <li>
          <strong>Application logs</strong> are retained for up to 90 days.
        </li>
      </ul>
      <p>
        When you disconnect the App, we revoke the refresh token with Intuit and
        delete your cached QuickBooks data and stored tokens within 30 days,
        except where we are required to retain records to comply with law.
      </p>

      <h2>4. Security</h2>
      <p>
        We protect your information using measures appropriate to its
        sensitivity, including:
      </p>
      <ul>
        <li>TLS encryption for all data in transit</li>
        <li>Encryption at rest for stored tokens and cached financial data</li>
        <li>
          OAuth tokens held in encrypted secret storage, never exposed to the
          browser or committed to source control
        </li>
        <li>
          Access limited to FlowSense personnel who need it to operate or support
          the App
        </li>
      </ul>
      <p>
        No method of transmission or storage is completely secure, and we cannot
        guarantee absolute security. If we become aware of a breach affecting
        your data, we will notify you without undue delay.
      </p>

      <h2>5. Sharing and disclosure</h2>
      <p>We share information only in these circumstances:</p>
      <ul>
        <li>
          <strong>Service providers.</strong> Cloud hosting, database, and email
          delivery vendors that process data on our behalf under contractual
          confidentiality and security obligations.
        </li>
        <li>
          <strong>Intuit.</strong> API requests necessary to retrieve your data
          and manage the connection.
        </li>
        <li>
          <strong>Legal requirements.</strong> Where required by law, subpoena,
          or to protect our rights, safety, or property.
        </li>
        <li>
          <strong>Business transfer.</strong> In connection with a merger,
          acquisition, or sale of assets, subject to this Policy.
        </li>
      </ul>
      <p>We do not disclose your QuickBooks data to any other third party.</p>

      <h2>6. Your choices and rights</h2>
      <p>
        You can revoke the App&rsquo;s access at any time from within QuickBooks
        Online under <em>Settings &rarr; Apps &rarr; Connected apps</em>, or by
        emailing us. Revoking access immediately stops further data retrieval.
      </p>
      <p>
        You may also request access to, correction of, or deletion of the data we
        hold about you by emailing{' '}
        <a href="mailto:info@flowsensesolutions.com">info@flowsensesolutions.com</a>
        . We will respond within 30 days. Depending on where you live, you may
        have additional rights under laws such as the CCPA or GDPR; we honor
        those rights where they apply.
      </p>

      <h2>7. Changes to this Policy</h2>
      <p>
        We may update this Policy from time to time. We will revise the effective
        date above and, for material changes, notify connected users by email.
      </p>

      <h2>8. Contact us</h2>
      <p>
        FlowSense Solutions
        <br />
        <a href="mailto:info@flowsensesolutions.com">info@flowsensesolutions.com</a>
      </p>
    </LegalLayout>
  )
}
