# Web Analytics events

Vercel Web Analytics is mounted once in the root layout through `WebAnalytics`.
PostHog remains unchanged. Query strings and fragments are removed from Vercel
analytics URLs, and `/dashboard` plus its child routes are excluded.

Every custom event has only two properties: `target` (a static destination or
resource label, never the actual URL/contact details) and `location` (placement).

| Event | Trigger |
| --- | --- |
| `cta_clicked` | Homepage hero/contact CTAs, header Bentley CTA, Voice AI intake/pricing CTAs, and checklist hero CTA |
| `booking_clicked` | Existing Cal.com links on assessment, ROI calculator, fleet, Voice AI, Bentley, and checklist pages |
| `contact_clicked` | Bentley phone link; `target` is `phone`, not the phone number |
| `form_started` | First change to a checklist form field, once per mounted form |
| `lead_submitted` | Checklist API returns a successful HTTP response; never on non-2xx or network failure |

The form events use `target: 'voice-ai-checklist'` and
`location: 'checklist-form'`. Names, email addresses, business selections, chat
messages, and other form contents are not passed to `track()`.

`booking_clicked` measures intent, not a confirmed calendar booking.
`lead_submitted` measures API acceptance, not confirmed CRM persistence or email
delivery. The existing API can return success even if integrations are not
configured; its integration/error-handling behavior is unchanged. The existing
form also displays its success panel on a network exception, but that path does
**not** emit `lead_submitted`.

After merging and deploying, use the project's Analytics page → Events to inspect
each event and split by `target` or `location`. No event registration is required.
Actual Vercel event ingestion must be checked on the deployed application; local
interaction checks only verify calls to the SDK.

Reference: https://vercel.com/docs/analytics/custom-events
