MILLION PIXEL — FINAL CODE PACKAGE

Files:
- Code.gs: Google Apps Script backend, Google Sheet storage, Drive uploads, private admin authentication and approval.
- index.html: Public website, filters, 100-pixel grid, automatic 40-second slide rotation, free business registration.
- admin.html: Separate private admin dashboard.

IMPORTANT SETUP:
1. Create a NEW Google Sheet for MILLION PIXEL.
2. Open Extensions > Apps Script.
3. Replace Code.gs with the supplied Code.gs.
4. Add two HTML files named exactly: index and admin. Paste the matching HTML.
5. Save. Run setupDatabase() once and grant Google permissions.
6. Run setupAdminPassword() once from the Apps Script editor. Choose a strong password (12+ characters). Do not put the password in HTML.
7. Deploy > New deployment > Web app. Execute as: Me. Access: Anyone (public registration needs this).
8. Public URL is the deployment URL. Private Admin URL is the same URL with ?page=admin.
9. After changing code, deploy a new version.

FUNCTIONAL NOTES:
- Public site displays approved businesses only.
- Each selected filter result is split into slides of up to 100 pixels. Slides change automatically every 40 seconds.
- A district can have up to 1,000 approved businesses (approval is blocked after that).
- Logo and ad image are required; MP4 video is optional, max 60 seconds and 30 MB.
- Images are limited to 5 MB each.
- Uploaded media is stored in a Google Drive folder; its view link is saved in the sheet.
- AdSense is not activated by this code. Add your real AdSense publisher/slot code only after Google approves your site.
- This is a starter implementation. Test with sample registrations before public launch. For production-scale large video uploads, use resumable/chunked uploads rather than a single Apps Script request.
