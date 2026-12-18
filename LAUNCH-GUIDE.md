# Nirogya Healthcare website: launch guide

Do the parts in order. Each step is one action.

The old website stays live until Part 5. You can test everything before that.

---

## Part 1. Put the files on GitHub

1. Right-click the zip file on your computer. Choose **Extract All** (Windows) or double-click it (Mac).
2. Open the extracted folder. You should see about 38 files and no folders, including `Dockerfile`, `build.js` and `server.js`.
3. Open **github.com** and log in.
4. Click the **+** at the top right. Click **New repository**.
5. In **Repository name** type `nirogya-website`.
6. Select **Public**. There are no passwords in these files.
7. Click **Create repository**.
8. On the next page click the link **uploading an existing file**.
9. Go back to the extracted folder. Press **Ctrl + A** (Mac: **Cmd + A**) to select everything inside it.
10. Drag the selected files into the GitHub page. Drag what is inside the folder, not the folder itself.
11. Wait until the list stops growing. Check that `Dockerfile`, `style.css`, `app.js` and `logo.webp` are in the list.
12. Scroll down and click **Commit changes**.

## Part 2. Create the app in Coolify

1. Open your Coolify dashboard and log in.
2. Click **Projects**, then open your project.
3. Click **production**.
4. Click **+ New**.
5. Click **Public Repository**.
6. If it asks for a server, choose **localhost**.
7. Paste your GitHub link, for example `https://github.com/YOUR-NAME/nirogya-website`.
8. Click **Check repository**.
9. In **Build Pack** choose **Dockerfile**. Do not choose Static or Nixpacks.
10. In **Base Directory** keep `/`.
11. Click **Continue**.
12. On the app page find **Ports Exposes**. Type `3000`.
13. Click **Save**.

Do not click Deploy yet. Do Part 3 first.

## Part 3. Password and storage (before the first deploy)

**Password for your lead page**

1. In the app's left menu click **Environment Variables**.
2. Click **+ Add**.
3. In **Name** type `ADMIN_PASSWORD`.
4. In **Value** type a strong password of your own. Do not share it in chat or email.
5. Click **Save**.

**Permanent storage for leads**

1. In the left menu click **Persistent Storage**.
2. Click **+ Add**. Choose **Volume Mount**.
3. In **Name** type `nirogya-leads`.
4. In **Destination Path** type `/data`.
5. Click **Add** or **Save**.

Without this storage, all leads are deleted each time you deploy. If you forget it, the lead page shows a red warning.

## Part 4. Deploy and test

1. Click **Deploy** at the top right.
2. Wait until the status turns green and says **Running**. This takes one to three minutes.
3. Click **Links** at the top, then click the test link that ends in `sslip.io`. Google is told to ignore this link, so it is safe to test.
4. Open the same link on your phone.
5. Fill in the form with your own name and number.
6. Add `/admin` to the end of the link and open it.
7. Log in with the password from Part 3. Your test lead should be there.
8. Click **Delete** on the test lead.

Ask the client to check the website on this link before Part 5.

## Part 5. Move the real domain

Do this only after the client says yes. It replaces the old website.

1. Ask the client for a full backup of the old WordPress website.
2. In Coolify open the app. Click **Configuration**, then **General**.
3. In **Domains** type `https://nirogyacareathome.com,https://www.nirogyacareathome.com`.
4. Click **Save**.
5. Log in to the website where the domain's DNS is managed.
6. Find the **A** record with the name `@`. Change its value to your Coolify server's IP address.
7. Find the record with the name `www`. Change it to an **A** record with the same IP address. If it is a CNAME to `nirogyacareathome.com`, leave it.
8. Do not touch the MX or TXT records.
9. Save. Wait 10 to 60 minutes.
10. In Coolify click **Redeploy**. This also creates the free SSL certificate.
11. Open `https://nirogyacareathome.com` and send one test lead.

Links from the old website, including the old `/landing-page/` used by ads, go to the matching new page on their own.

## Part 6. Get an email for every lead (recommended)

1. Open **sheets.new** in the Google account that should hold the leads.
2. Name the sheet `Nirogya website leads`.
3. Click **Extensions**, then **Apps Script**.
4. Delete everything in the code box.
5. Open the file `google-sheet-alerts.txt` from the extracted folder. Copy all of it. Paste it into the code box.
6. Near the top, change the email in `ALERT_EMAILS` if needed. For two people write `'one@gmail.com, two@gmail.com'`.
7. Click the **Save** icon.
8. In the function dropdown choose **sendTestLead**. Click **Run**.
9. Google asks for permission. Click **Review permissions**, choose your account, click **Advanced**, click **Go to (project name)**, click **Allow**.
10. Check that a test row is in the sheet and a test email has arrived.
11. Click **Deploy**, then **New deployment**.
12. Click the gear icon and choose **Web app**.
13. Set **Execute as** to **Me**. Set **Who has access** to **Anyone**.
14. Click **Deploy**. Copy the **Web app URL**.
15. In Coolify open **Environment Variables** and click **+ Add**.
16. In **Name** type `NOTIFY_WEBHOOK_URL`. In **Value** paste the URL. Click **Save**.
17. Click **Redeploy**.

Keep the Web app URL private. Anyone who has it can add rows to the sheet.

## Part 7. Google tracking and Search Console

**Google Tag Manager**

1. In GitHub open the repository and click `site-config.json`.
2. Click the **pencil** icon.
3. Find `"gtm_id": ""`. Type your ID between the quotes, like `"gtm_id": "GTM-ABC1234"`.
4. Click **Commit changes**.
5. In Coolify click **Redeploy**.

The website sends these events to Tag Manager. Use them as triggers:

| Event name | When it fires |
|---|---|
| `lead_form_submit` | A form was sent and saved |
| `call_click` | Someone tapped the phone number |
| `whatsapp_click` | Someone tapped WhatsApp |
| `callback_open` | Someone opened the call back box |

For Google Ads, count `lead_form_submit` and `call_click` as conversions. Do not count `callback_open`.

**Search Console**

1. Open **search.google.com/search-console** and add `nirogyacareathome.com`.
2. Click **Sitemaps**.
3. Type `sitemap.xml` and click **Submit**.

---

## Changing things later

All basic details are in `site-config.json`: phone, WhatsApp, email, address, hours, the 5,000+ and 100+ figures, and social links. Edit the file on GitHub, commit, then click **Redeploy** in Coolify.

| What | File |
|---|---|
| Home care service text | `services-home.js` |
| Physiotherapy, tests and therapies text | `services-rest.js` |
| Sectors, villages, landmarks | `locations.js` |
| General questions, conditions, guides | `pages.js` |
| Doctors and team: names, roles, qualifications | `team.js` |

### Uploading a new version of the website

Use this when you get a new zip file. Your leads and password are not affected.

1. Extract the new zip file and open the extracted folder.
2. Open your repository on GitHub.
3. Click **Add file**, then **Upload files**.
4. Press **Ctrl + A** in the extracted folder to select everything. Drag it into the GitHub page.
5. Wait until the list stops growing. Click **Commit changes**.
6. Open the app in Coolify. Click **Redeploy**.

### Which pages Google can see

Every page is live and linked. People can open all of them. Google is shown a part of them first, because thousands of similar new pages at once on a small domain can be treated as spam.

The services whose area pages are open to Google are listed in `google_indexed_services` in `site-config.json`. When those pages start getting impressions in Search Console, add one or two more services to the list and redeploy. Example:

    "google_indexed_services": ["nursing-care", "elderly-care", "ecg-at-home"]

To open everything at once, write:

    "google_indexed_services": "all"

## If something goes wrong

| Problem | What to do |
|---|---|
| Deploy fails | Check that Build Pack is **Dockerfile** and Base Directory is `/` |
| "No available server" or "Bad gateway" | Check that Ports Exposes is `3000`, then Redeploy |
| Login says the password is not set | Add `ADMIN_PASSWORD` in Environment Variables, then Redeploy |
| Red storage warning on the lead page | Do the storage steps in Part 3, then Redeploy |
| No lead emails | Open the app's **Logs** and look for "Notification failed" |

Map data: OpenStreetMap contributors (ODbL). Keep the small credit line in the footer.
