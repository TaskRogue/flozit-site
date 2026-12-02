## 2026-12-01: privacy policy, the AI footer and Google's Limited Use sentence (Chris approved the wording)

From the app session, for the website session. Chris approved this wording on 2026-12-01 (app repo docs/decisions.md). It **bumps with the other agreement versions at beta launch**: prepare it on `site/rebuild`, and set the policy's "Last updated" date to the beta launch date when Chris launches, together with the app's Terms and builder agreement. Do not change the date now.

**Why.** The app now puts "Written by [business]'s AI assistant" only on emails the AI drafted (weekly and Client updates, replies the AI wrote), including ones the builder edited, and takes it off emails the builder typed and system emails (selections, change orders, signing codes, proposals, date moves). The policy's sentence promised it on every homeowner email. Separately, Google's verification of the gmail.send scope requires the policy to state Limited Use (app repo docs/builder/google-verification.md, gate 2).

### 1. privacy/index.html, "Email and Gmail", replace one paragraph

Now:

> Every homeowner email ends with your business name and address, then "Written by [your business]'s AI assistant. Sent with Flozit." Reminders and weekly updates carry a link to stop them.

New, exactly:

> Every homeowner email ends with your business name and address, then "Powered by Flozit." An email your AI assistant drafted, such as a weekly update or a reply it wrote, also says "Written by [your business]'s AI assistant.", even if you edited it before it went. Reminders and weekly updates carry a link to stop them.

### 2. privacy/index.html, "Email and Gmail", add after the paragraph about connecting Gmail (the one that says Flozit can't read, change or delete anything in your Gmail)

New sentence, exactly:

> Flozit's use and transfer of information received from Google APIs adheres to the Google API Services User Data Policy, including the Limited Use requirements.

Link "Google API Services User Data Policy" to https://developers.google.com/terms/api-services-user-data-policy (it opens Google's page; the site has no other outside links in the policy, so give it the same link style as the policy's support@flozit.com link).

**Correction, 2026-12-02:** the credit is "Powered by Flozit.", not "Sent with Flozit.": one credit everywhere (Chris, 2026-11-02, confirmed 2026-11-17), and it is what every email says. The live policy's "Sent with Flozit." was out of date; the approved paragraph above now matches the emails.

### Check after the change

- Search the site for "Written by" and "AI assistant": no other page may still promise the AI line on every homeowner email (the FAQ and the home page included).
- The policy's section anchors (#privacy-1 to #privacy-9) stay the same; the app links to #privacy-7.
