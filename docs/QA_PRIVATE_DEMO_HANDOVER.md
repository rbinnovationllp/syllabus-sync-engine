# Syllabus Synk private guided-demo handover

**Status:** READY FOR GUIDED DEMO — not a production release.

## Meeting URL

Use the current temporary URL: `https://travelling-facilities-obviously-employee.trycloudflare.com`.

This is an ephemeral Cloudflare Quick Tunnel to the isolated local QA demo. It is available only while the local demo server and tunnel remain running. Share it only with meeting attendees. The application requires a demo sign-in to reach school data.

## Secure sign-in retrieval

On the demonstration computer, from `C:\Users\HP\Syllabus-Synk`, retrieve the dedicated demo account locally:

```powershell
(Get-Content .qa-test-credentials.json -Raw | ConvertFrom-Json).demo_school_admin
```

Do not paste the resulting password into chat, email, slides, or notes. The credentials file is Git-ignored and contains fictional QA-only data.

## Recommended walkthrough

1. Sign in with the dedicated demo school administrator; confirm the dashboard loads.
2. Open **Programme** and point out the draft-only Class 3–12 catalogue notice.
3. Choose **Class 6** and use section **Demo 6A** to show the saved April–March timetable.
4. Explain that the saved scenario was deliberately regenerated at zero availability to demonstrate capacity reporting: the page shows all 36 unscheduled periods.
5. Open **AI Classes** to show the server-provisioned demo access and disabled online-payment state.
6. Open **Ask Synk AI** and ask about a Class 6 activity or the demonstration payment policy.

## Verified safeguards

- Only the isolated QA Supabase project and fictional schools are used.
- School B is denied direct access to School A timetable records under a real QA JWT.
- Checkout, trials, renewals, cancellation, and webhook settlement are disabled for this demo.
- No Razorpay credentials are present in the demo environment.
- Curriculum is labelled **Draft** pending academic approval.

## Deferred after the meeting

Razorpay Test Mode settlement and webhook lifecycle, paid entitlement expiry/renewal, production migration compatibility, final production release gates, and any production deployment.
