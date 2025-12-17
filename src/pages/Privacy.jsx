export default function Privacy() {
  return (
    <main className="legal">
      <div className="container">
        <header>
          <span className="pill">
            <span className="dot"></span> Legal
          </span>
          <h1>Privacy Policy</h1>
          <div className="meta">
            <div>
              <strong>App:</strong> FIND (SG FIND)
            </div>
            <div>
              <strong>Service Provider:</strong> SG FIND
            </div>
            <div>
              <strong>Effective date:</strong> 2025-12-17
            </div>
            <div>
              <strong>Contact:</strong>{" "}
              <a href="mailto:sgfindapp@gmail.com">sgfindapp@gmail.com</a>
            </div>
          </div>

          <div className="toc" aria-label="Table of contents">
            <a href="#summary">Summary</a>
            <a href="#data">Data we collect</a>
            <a href="#use">How we use data</a>
            <a href="#share">Sharing</a>
            <a href="#retain">Retention</a>
            <a href="#choices">Your choices</a>
            <a href="#security">Security</a>
            <a href="#children">Children</a>
            <a href="#changes">Changes</a>
          </div>
        </header>

        <div className="panel">
          <h2 id="summary">Summary</h2>
          <p>
            FIND helps people recover lost items using community collaboration
            and (optional) location-based features. This policy explains what
            information we collect, how we use it, and the controls available to
            you.
          </p>

          <h2 id="data">Data we collect</h2>
          <p>Depending on how you use FIND, we may collect:</p>
          <ul>
            <li>
              <strong>Account &amp; contact info</strong> (if provided): name /
              display name, username, email, phone number.
            </li>
            <li>
              <strong>Listings &amp; communications</strong>: item descriptions,
              location descriptions, photos/images you upload, finder/owner
              messages, verification responses.
            </li>
            <li>
              <strong>Location data</strong> (permission-based): precise GPS
              coordinates, accuracy, timestamps, movement speed, and optional
              path history for trail sharing, geofencing alerts, and search
              sessions.
            </li>
            <li>
              <strong>Search &amp; gamification data</strong>: search session
              metrics like distance walked, calories burned, searched area
              coverage/heatmap coordinates, points/score, items reported and
              recovered.
            </li>
            <li>
              <strong>Device &amp; app data</strong>: IP address, device
              identifiers, OS version, app usage diagnostics and logs.
            </li>
            <li>
              <strong>Notifications</strong>: push notification token to deliver
              alerts you enable.
            </li>
            <li>
              <strong>WhatsApp integration</strong>: if you choose to share a
              WhatsApp contact number to coordinate returns, we process that
              number to support your chosen communication flow.
            </li>
          </ul>

          <h2 id="use">How we use data</h2>
          <ul>
            <li>
              <strong>Provide the service</strong>: create and display lost/found
              listings, support verification, enable messaging and coordination.
            </li>
            <li>
              <strong>Location-based features</strong>: trails, nearby alerts,
              and search tools (heatmap, session tracking) when you opt in.
            </li>
            <li>
              <strong>Improve reliability</strong>: analytics, debugging,
              performance monitoring, and preventing abuse/fraud.
            </li>
            <li>
              <strong>Communications</strong>: service notices, important
              updates, and responses to your support requests.
            </li>
          </ul>

          <h2 id="share">Sharing</h2>
          <p>
            We share information only when necessary to run FIND, comply with
            law, or protect safety. This may include sharing with:
          </p>
          <ul>
            <li>
              <strong>Service providers</strong> that help operate the app (e.g.,
              hosting, analytics, push notifications), under contractual
              obligations.
            </li>
            <li>
              <strong>Other users</strong>, when you publish a listing or choose
              to share details (e.g., item photos, descriptions, approximate
              locations).
            </li>
            <li>
              <strong>Legal/safety requests</strong>, when required by law or to
              protect users, prevent fraud, and respond to authorities.
            </li>
          </ul>

          <h2 id="retain">Retention</h2>
          <ul>
            <li>
              <strong>Location history</strong>: we aim to automatically delete
              location history after <strong>7 days</strong> (subject to
              technical and legal requirements).
            </li>
            <li>
              <strong>Listings and account data</strong>: retained while your
              account is active and as needed to operate the service.
            </li>
            <li>
              <strong>Support requests</strong>: retained for a reasonable
              period to resolve issues and maintain records.
            </li>
          </ul>
          <p>
            If you’d like deletion of data you provided, contact us at{" "}
            <a href="mailto:sgfindapp@gmail.com">sgfindapp@gmail.com</a>.
          </p>

          <h2 id="choices">Your choices</h2>
          <ul>
            <li>
              <strong>Permissions</strong>: you can enable/disable location and
              notifications via device settings.
            </li>
            <li>
              <strong>Opt-out</strong>: you can stop collection by uninstalling
              the app.
            </li>
            <li>
              <strong>Access &amp; deletion</strong>: email us to request access,
              correction, or deletion where applicable.
            </li>
          </ul>

          <h2>Use of Artificial Intelligence (AI)</h2>
          <p>
            FIND may use AI to enhance features (for example, improving content
            quality or providing helpful suggestions). Any AI processing follows
            this policy and applicable law.
          </p>

          <h2 id="security">Security</h2>
          <p>
            We use reasonable administrative, technical, and physical safeguards
            to protect your information. No method of transmission or storage is
            100% secure, so we cannot guarantee absolute security.
          </p>

          <h2 id="children">Children</h2>
          <p>
            FIND is not intended for children under 13, and we do not knowingly
            collect personal information from them. If you believe a child
            provided personal information, contact us at{" "}
            <a href="mailto:sgfindapp@gmail.com">sgfindapp@gmail.com</a>.
          </p>

          <h2 id="changes">Changes to this policy</h2>
          <p>
            We may update this Privacy Policy from time to time. We will post
            the updated version and update the effective date. Your continued
            use of FIND after changes means you accept the updated policy.
          </p>
        </div>
      </div>
    </main>
  );
}


