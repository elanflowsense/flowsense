import { LegalLayout } from '@/components/legal-layout'

export const metadata = {
  title: 'End-User License Agreement',
  description:
    'End-User License Agreement for the FlowSense CFO Dashboard, a QuickBooks Online connected application by FlowSense Solutions.',
}

export default function Eula() {
  return (
    <LegalLayout
      title="End-User License Agreement"
      effectiveDate="August 10, 2026"
    >
      <p>
        This End-User License Agreement (&ldquo;Agreement&rdquo;) is a binding
        agreement between you (&ldquo;you&rdquo; or &ldquo;Customer&rdquo;) and
        FlowSense Solutions (&ldquo;FlowSense,&rdquo; &ldquo;we,&rdquo; or
        &ldquo;us&rdquo;) governing your use of the FlowSense CFO Dashboard,
        including any connected application, web interface, and related
        documentation (the &ldquo;App&rdquo;).
      </p>
      <p>
        <strong>
          By installing, connecting, or using the App, you agree to this
          Agreement. If you do not agree, do not connect or use the App.
        </strong>{' '}
        If you are entering into this Agreement on behalf of a company, you
        represent that you have authority to bind that company.
      </p>

      <h2>1. License grant</h2>
      <p>
        Subject to your compliance with this Agreement, FlowSense grants you a
        limited, non-exclusive, non-transferable, non-sublicensable, revocable
        license to access and use the App for your internal business purposes
        during the term of this Agreement.
      </p>

      <h2>2. Restrictions</h2>
      <p>You may not, and may not permit anyone else to:</p>
      <ul>
        <li>
          Copy, modify, translate, or create derivative works of the App
        </li>
        <li>
          Reverse engineer, decompile, or disassemble the App, or attempt to
          derive its source code, except where that restriction is prohibited by
          law
        </li>
        <li>
          Rent, lease, sell, sublicense, distribute, or otherwise provide the App
          to any third party
        </li>
        <li>
          Remove or obscure any proprietary notices, or use FlowSense marks
          without written permission
        </li>
        <li>
          Use the App to violate any law, infringe any right, or transmit
          malicious code
        </li>
        <li>
          Circumvent or interfere with the App&rsquo;s security, rate limits, or
          access controls, or use it to gain unauthorized access to any system or
          data
        </li>
      </ul>

      <h2>3. QuickBooks connection</h2>
      <p>
        The App connects to Intuit QuickBooks Online (&ldquo;QuickBooks&rdquo;)
        using OAuth 2.0 with read-only accounting scope. By authorizing the
        connection, you represent that you are permitted to grant access to the
        QuickBooks company you connect and to the data within it.
      </p>
      <p>
        Intuit is not a party to this Agreement. Your use of QuickBooks is
        governed by your own agreement with Intuit. FlowSense is not responsible
        for QuickBooks availability, accuracy, or any change Intuit makes to its
        APIs. You may revoke the App&rsquo;s access at any time from within
        QuickBooks, which will terminate the App&rsquo;s ability to retrieve your
        data.
      </p>

      <h2>4. Your data</h2>
      <p>
        As between you and FlowSense, you retain all right, title, and interest
        in the data the App retrieves from your QuickBooks company
        (&ldquo;Customer Data&rdquo;). You grant FlowSense a limited license to
        access, process, store, and display Customer Data solely to provide the
        App to you. Our handling of Customer Data is described in our{' '}
        <a href="/privacy">Privacy Policy</a>, which is incorporated into this
        Agreement.
      </p>

      <h2>5. No financial, accounting, or tax advice</h2>
      <p>
        The App presents figures derived from your QuickBooks data for
        informational purposes only. It does not constitute financial,
        accounting, tax, investment, or legal advice, and it is not a substitute
        for professional judgment or for your books of record. Reported figures
        depend entirely on the accuracy and completeness of the data in your
        QuickBooks company. You are solely responsible for verifying any figure
        before relying on it, and for all decisions you make.
      </p>

      <h2>6. Availability and support</h2>
      <p>
        The App is provided as a demonstration and client dashboard. FlowSense
        does not commit to any uptime, service level, or support response time
        unless separately agreed in a signed written contract. We may modify,
        suspend, or discontinue the App at any time.
      </p>

      <h2>7. Intellectual property</h2>
      <p>
        The App, including all software, design, and content other than Customer
        Data, is owned by FlowSense and protected by intellectual property laws.
        This Agreement grants a license only; no ownership rights transfer to
        you. Any feedback you provide may be used by FlowSense without
        restriction or obligation.
      </p>

      <h2>8. Disclaimer of warranties</h2>
      <p>
        THE APP IS PROVIDED &ldquo;AS IS&rdquo; AND &ldquo;AS AVAILABLE,&rdquo;
        WITHOUT WARRANTY OF ANY KIND. TO THE MAXIMUM EXTENT PERMITTED BY LAW,
        FLOWSENSE DISCLAIMS ALL WARRANTIES, EXPRESS OR IMPLIED, INCLUDING
        MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, TITLE, AND
        NON-INFRINGEMENT. FLOWSENSE DOES NOT WARRANT THAT THE APP WILL BE
        UNINTERRUPTED, ERROR-FREE, OR THAT ANY FIGURE IT DISPLAYS WILL BE
        ACCURATE OR COMPLETE.
      </p>

      <h2>9. Limitation of liability</h2>
      <p>
        TO THE MAXIMUM EXTENT PERMITTED BY LAW, FLOWSENSE WILL NOT BE LIABLE FOR
        ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR
        FOR ANY LOST PROFITS, REVENUE, DATA, OR BUSINESS, ARISING OUT OF OR
        RELATED TO THE APP, EVEN IF ADVISED OF THE POSSIBILITY. FLOWSENSE&rsquo;S
        TOTAL AGGREGATE LIABILITY ARISING OUT OF OR RELATED TO THIS AGREEMENT
        WILL NOT EXCEED THE GREATER OF (A) THE AMOUNTS YOU PAID FLOWSENSE FOR THE
        APP IN THE TWELVE MONTHS PRECEDING THE CLAIM, OR (B) ONE HUNDRED U.S.
        DOLLARS ($100).
      </p>

      <h2>10. Indemnification</h2>
      <p>
        You will indemnify and hold harmless FlowSense from any claim, damage, or
        expense arising from your misuse of the App, your violation of this
        Agreement, or your violation of any law or third-party right, including
        any claim that you lacked authority to connect a QuickBooks company.
      </p>

      <h2>11. Term and termination</h2>
      <p>
        This Agreement takes effect when you first connect or use the App and
        continues until terminated. You may terminate at any time by
        disconnecting the App in QuickBooks and ceasing use. We may suspend or
        terminate your access at any time, with or without notice, if you breach
        this Agreement or if we discontinue the App. Sections 4, 5, and 7 through
        12 survive termination.
      </p>

      <h2>12. General</h2>
      <p>
        This Agreement is governed by the laws of the State of New York, without
        regard to its conflict of laws rules, and the state and federal courts
        located in New York County, New York will have exclusive jurisdiction. If
        any provision is held unenforceable, the remainder stays in effect. This
        Agreement, together with the Privacy Policy, is the entire agreement
        between the parties regarding the App and supersedes prior
        understandings. Our failure to enforce a provision is not a waiver. You
        may not assign this Agreement without our written consent.
      </p>
      <p>
        We may update this Agreement; material changes take effect when we post
        the revised version with a new effective date, and your continued use
        constitutes acceptance.
      </p>

      <h2>13. Contact</h2>
      <p>
        FlowSense Solutions
        <br />
        <a href="mailto:info@flowsensesolutions.com">info@flowsensesolutions.com</a>
      </p>
    </LegalLayout>
  )
}
