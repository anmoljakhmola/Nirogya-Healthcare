# Nirogya Healthcare website: launch guide

Do the parts in order. Each step is one action.

The old website stays live until Part 5. You can test everything before that.

---

## Part 1. Put the files on GitHub

1. Right-click the zip file on your computer. Choose **Extract All** (Windows) or double-click it (Mac).
2. Open the extracted folder. You should see about 48 files and no folders, including `Dockerfile`, `build.js` and `server.js`.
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

**Permanent storage for leads and website edits**

1. In the left menu click **Persistent Storage**.
2. Click **+ Add**. Choose **Volume Mount**.
3. In **Name** type `nirogya-leads`.
4. In **Destination Path** type `/data`.
5. Click **Add** or **Save**.

Without this storage, all leads, SEO changes, blog articles and uploaded pictures are deleted each time you deploy. If you forget it, the admin panel shows a red warning on the Leads page.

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

Easier way: put the IDs in the admin panel under **Settings** → **Tracking**, then click **Publish** (Part 11). The steps below do the same through GitHub.

Use **either** Google Tag Manager **or** the direct IDs below, not both. Using both counts every lead twice.

**Option A: Google Tag Manager**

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

| `booking_submit` | A slot was requested on the booking page |
| `price_lead` | Someone asked for the exact price in the cost tool |
| `price_calc` | Someone started using the cost tool (not a lead) |
| `map_pick` | Someone picked their area on the map |
| `map_unknown` | Someone searched for a place we have no page for |

For Google Ads, count `lead_form_submit`, `booking_submit`, `price_lead` and `call_click` as conversions. Do not count `callback_open`, `price_calc` or `map_pick`.

**Option B: direct IDs, without Tag Manager**

1. In GitHub open `site-config.json` and click the **pencil** icon.
2. Find the `"tracking"` block.
3. GA4: in Google Analytics open **Admin**, then **Data streams**, then your website. Copy the **Measurement ID** (starts with `G-`). Paste it in `"ga4_id"`.
4. Google Ads: in Google Ads open **Goals**, then **Conversions**, then **Summary**. Create one website conversion action for each of: Form, Call tap, WhatsApp tap, Booking, Price enquiry. Choose **Set up manually** and **Use Google tag**.
5. Each action shows a code line like `send_to: 'AW-123456789/AbCdEfGh'`. Paste the part before the slash (`AW-123456789`) in `"google_ads_id"`. Paste the part after the slash into the matching label: `"form"`, `"call"`, `"whatsapp"`, `"booking"`, `"price"`.
6. Meta: in **Events Manager** copy your **Pixel ID** (only numbers). Paste it in `"meta_pixel_id"`.
7. Click **Commit changes**. In Coolify click **Redeploy**.

Leave any line empty that you do not use. If `"booking"` or `"price"` is empty, those leads are counted under `"form"`. The tags load only after the visitor first taps or scrolls, so the website stays fast.

**Search Console**

1. Open **search.google.com/search-console** and add `nirogyacareathome.com`.
2. Click **Sitemaps**.
3. Type `sitemap.xml` and click **Submit**.

## Part 8. Instant alerts on your phone

Every new enquiry and booking can arrive on your phone within seconds. Telegram is free and official, so start with it.

**Telegram (recommended)**

1. On your phone open **Telegram**. Search for **BotFather** (it has a blue tick). Tap **Start**.
2. Send `/newbot`. When asked for a name, send `Nirogya Leads`.
3. When asked for a username, send a name that ends in `bot`, for example `nirogya_leads_bot`.
4. BotFather replies with a **token** that looks like `123456789:AAH...`. Copy it. Keep it private.
5. Create a Telegram group named `Nirogya leads`. Add the new bot and the people who should get the alerts.
6. In the group, send `/start@nirogya_leads_bot` (use your bot's username).
7. On a computer open this address, with your token in place of TOKEN: `https://api.telegram.org/botTOKEN/getUpdates`
8. Find `"chat":{"id":` followed by a number that starts with a minus sign, like `-1001234567890`. Copy the number with the minus sign.
9. In Coolify open **Environment Variables**. Click **+ Add**. Name: `TELEGRAM_BOT_TOKEN`. Value: the token. Click **Save**.
10. Click **+ Add** again. Name: `TELEGRAM_CHAT_ID`. Value: the number from step 8. Click **Save**.
11. Click **Redeploy**.
12. Open your website's `/admin` page and log in. Click **Send a test alert**. The test message should arrive in the group.

To send alerts to two groups, put both numbers in `TELEGRAM_CHAT_ID` with a comma between them.

**WhatsApp (optional, through CallMeBot)**

CallMeBot is an outside service. Its free plan is for personal use only, so for a business check its paid plan first.

1. Open **callmebot.com** and open the **WhatsApp** API page. Save the bot's phone number shown there in your phone's contacts. The number changes from time to time, so always take it from that page.
2. In WhatsApp, send that contact: `I allow callmebot to send me messages`
3. Wait for the reply with your **API key**.
4. In Coolify add a variable. Name: `WHATSAPP_ALERTS`. Value: your number with country code and no plus sign, a colon, then the key. Example: `919876543210:123456`
5. For more phones, separate them with commas: `919876543210:123456,919812345678:654321`
6. Click **Save**, then **Redeploy**. Use **Send a test alert** on the `/admin` page.

The lead page shows at the top which alerts are on.

## Part 9. Google reviews on the website

The website has a "What families say" section on the home page and on every service page. It stays hidden until reviews are set up. Use only real reviews.

**Option A: automatic from Google (recommended)**

1. Open **console.cloud.google.com** and log in with the Google account that manages the business.
2. Create a project named `Nirogya website`.
3. Search for **Places API (New)** and click **Enable**. Google asks for a billing account. The website asks Google for reviews at most four times a day, about 120 times a month. Google's free allowance for this request is 1,000 a month.
4. Open **APIs & Services**, then **Credentials**. Click **Create credentials**, then **API key**. Copy the key.
5. Click the key. Under **API restrictions** choose **Restrict key** and tick only **Places API (New)**. Click **Save**.
6. Find the clinic's **Place ID**: open Google's "Place ID Finder" page (search for it), type `Nirogya Healthcare`, pick the clinic and copy the ID (it starts with `ChIJ`).
7. In Coolify add `GOOGLE_PLACES_API_KEY` with the key and `GOOGLE_PLACE_ID` with the ID. Click **Redeploy**.

The site shows the overall rating, the number of reviews and up to three of the reviews Google returns that have 4 or 5 stars, with each reviewer's name as Google shows it. To change the 4-star minimum, edit `"min_stars"` in `site-config.json`.

**Option B: typed in by hand**

1. In GitHub open `site-config.json` and click the **pencil** icon.
2. In the `"reviews"` block, type the Google rating in `"rating"` (for example `"4.9"`) and the number of reviews in `"count"`.
3. Copy up to six real reviews from the Google profile into `"list"`, word for word, like this:

        "list": [
          { "author": "Name as shown on Google", "rating": 5, "text": "The review exactly as written.", "when": "2 weeks ago" }
        ]

4. Click **Commit changes**, then **Redeploy**.

Never write or change a review yourself. Showing made-up reviews can break consumer law and Google's rules.

## Part 10. Prices and booking times

Easier way: change prices and booking times in the admin panel under **Settings**, then click **Publish** (Part 11). The steps below do the same through GitHub.

**Prices in "What will it cost?"**

The cost tool is on the home page and at `/cost/`. Without prices it shows the plan and says the exact price comes on a call, which also brings leads. To show price ranges:

1. In GitHub open `site-config.json` and click the **pencil** icon.
2. In the `"prices"` block, type the client's prices in rupees. One number like `900`, or a range like `[900, 1200]`. Example: `"Patient attendant": { "12 hours": [900, 1200], "24 hours": 1600 }`
3. Leave `""` for any price you do not want to show.
4. Click **Commit changes**, then **Redeploy**.

Shift prices are per day, `"visit"` is per visit, and `"test"` is per test. The tool multiplies them by the days or visits chosen and always adds that the final price is confirmed on a call.

**Booking page**

The booking page is at `/book/` for physiotherapy, home tests and doctor visits. In the `"booking"` block of `site-config.json` you can change:

- `"days_ahead"`: how many days ahead can be picked. 14 is set.
- `"closed_days"`: days with no bookings. 0 is Sunday and 6 is Saturday. For no Sunday bookings write `[0]`.
- `"slots"`: the time slots. `"from"` and `"to"` use the 24-hour clock.

A booking is a request. The team confirms it on WhatsApp or by phone, and the page says so.

## Part 11. The admin panel: SEO, blog and website text

Open `https://your-domain/admin` and log in with your `ADMIN_PASSWORD`. The menu on the left (at the top on a phone) has these sections:

| Section | What you do there |
|---|---|
| Leads | See and update enquiries, download them for Excel, send a test alert |
| Pages & SEO | Change the Google title, description, main heading, share picture and Google visibility of any page |
| Area page patterns | Change the titles of all service-in-area pages at once, for Chandigarh and for the other cities |
| Blog | Write articles with headings, links, pictures and questions |
| Page content | Change the text and picture of the 31 service pages, the team and the home page, in English and Hindi |
| Redirects | Send an old or wrong address to the right page |
| SEO health | See which pages have a title, description or text problem |
| Settings | Business details, website address, Search Console code, tracking IDs, prices, booking times, reviews |
| Backups & images | Go back to an earlier version, keep a copy of all edits, manage pictures |

**How saving works**

1. Type your change. It saves by itself. The top right says **All saved**.
2. The bar at the top says how many changes are not on the website yet.
3. Click **See changes** to check the list.
4. Click **Publish**.
5. Wait about 30 seconds. The bar says **Website is up to date**.

To throw away everything you have not published, click **Undo all**, then click it again to confirm.

**Change what Google shows for one page**

1. Click **Pages & SEO**.
2. Type part of the page name in the search box, for example `nursing`.
3. Click the page.
4. Change **Title on Google**. Aim for 30 to 60 characters. The counter turns green when the length is good.
5. Change **Description on Google**. Aim for 70 to 160 characters.
6. Check the preview at the top.
7. Click **Publish**.

An empty box means the website's own text is used. It is shown greyed in the box.

**Change all area pages at once**

1. Click **Area page patterns**.
2. Click in **Title on Google** under **Service in an area pages**.
3. Type the pattern. Click a word such as **{area}** to add it where the cursor is. Example: `{service} in {area} | Call {phone}`
4. Check the previews. A red note means every page would get the same title.
5. Click **Publish**.

**Put your own photo on a service or therapy**

1. Click **Page content**.
2. Click the service, for example **Craniosacral therapy**.
3. Under **Picture**, click **Change picture**.
4. Click **Upload a picture from this device** and choose the photo.
5. Type what the photo shows. Click **Use this picture**.
6. Click **Publish**.

Use photos wider than they are tall. Ask permission before showing a patient's face.

**Choose which area pages Google sees in the new cities**

1. Click **Settings**.
2. Under **Google**, find **Mohali, Panchkula, Ludhiana, Jalandhar, Amritsar**.
3. Tick or untick a service.
4. Click **Publish**.

**Write a blog article**

1. Click **Blog**.
2. Click **+ Write a new article**.
3. Type the **Title**. The address fills in by itself.
4. Type a **Short description**.
5. Click **Add a picture**. Choose a photo. Type what the picture shows. Click **Use this picture**.
6. Write the article in the big box. Click **Heading** before each main part. You can also paste from Word or Google Docs.
7. To link to a service page: select a word, click **Link**, choose the page from the list, click **Add link**.
8. Tick the services the article is about.
9. Under **SEO**, type the **Main search words**, for example `bedridden patient care`. Follow the checklist.
10. Change **Status** to **Published**.
11. Click **Publish** at the top.

The article appears at `/blog/`, in the menu, the footer, the site map and the sitemap for Google. Hindi articles appear at `/hi/blog/`.

**Move the website to nirogyahealthcare.in**

Do this only after the domain opens the website (Part 5).

1. Click **Settings**.
2. In **Main website address** type `https://nirogyahealthcare.in`
3. Click **Publish**.

Google is then told that this is the real address. Every other address, such as the test link, stays hidden from Google.

**Add the Search Console code**

1. In Google Search Console, choose **HTML tag** and copy it.
2. In the admin panel click **Settings**.
3. Paste it into **Google Search Console code**. The whole tag is fine.
4. Click **Publish**.
5. In Search Console click **Verify**.
6. In Search Console open **Sitemaps**, type `sitemap.xml`, click **Submit**.

**If you make a mistake**

1. Click **Backups & images**.
2. Under **Earlier versions**, find the version from before the mistake.
3. Click **Load this version**, then click it again to confirm.
4. Click **Publish**.

Every publish keeps the version before it. The last 30 are kept.

**Keep a copy of all your edits**

Once a month:

1. Click **Backups & images**.
2. Click **Download my edits**.
3. Keep the file safe.

To load it back, click **Load edits from a file**, choose the file, then click **Publish**.

## Hindi pages

The Hindi pages are under `/hi/`: the home page, the four service groups, all 31 services, the cost tool, booking, team and contact. Every page has a हिंदी / English switch at the top. The area pages (service in each sector) stay in English, and their switch opens the Hindi service page.

Hindi text can be changed in the admin panel (Part 11). The Hindi fonts are cut down to the letters the site uses, to keep pages fast. When new Hindi words are added in the admin panel, the website switches to the full Hindi font by itself, so every letter shows correctly.

---

## Changing things later

Use the admin panel for SEO, articles, service text, team roles, prices, booking times, reviews, tracking IDs and business details (Part 11). No GitHub or Redeploy is needed for those.

What you change in the admin panel wins over the files below. If you change the same thing in a file on GitHub, the admin panel value is still used. To go back to the file's value, press **Reset** next to that box in the admin panel.

The files are still there for bigger changes. Edit the file on GitHub, commit, then click **Redeploy** in Coolify.

| What | File |
|---|---|
| Home care service text | `services-home.js` |
| Physiotherapy, tests and therapies text | `services-rest.js` |
| Sectors, villages, landmarks | `locations.js` |
| General questions, conditions, guides | `pages.js` |
| Doctors and team: names, roles, qualifications | `team.js` |
| Areas in Mohali, Panchkula, Ludhiana, Jalandhar, Amritsar, and the Punjab towns | `cities.js` |
| Hindi text | `hi-home-care.js`, `hi-other.js`, `hi-ui.js` |
| Prices, booking days and times, reviews, ad IDs | `site-config.json` |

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
| Publish says "Last update failed" | Your live website did not change. Undo your last change and press **Publish** again. Click **Last update failed** to see the reason |
| Admin changes gone after a deploy | Persistent Storage at `/data` is missing (Part 3). Add it, then load your edits again from **Backups & images** → **Load edits from a file** |
| Deploy fails | Check that Build Pack is **Dockerfile** and Base Directory is `/` |
| "No available server" or "Bad gateway" | Check that Ports Exposes is `3000`, then Redeploy |
| Login says the password is not set | Add `ADMIN_PASSWORD` in Environment Variables, then Redeploy |
| Red storage warning on the lead page | Do the storage steps in Part 3, then Redeploy |
| No lead emails | Open the app's **Logs** and look for "Notification failed" |
| No Telegram or WhatsApp alert | On `/admin` click **Send a test alert**. It shows the reason. Check the token, chat ID or key, then Redeploy |
| Reviews do not show | The top of `/admin` says whether reviews are live, typed in or off. In **Logs** look for "Google reviews could not be loaded" |
| Wrong prices in the cost tool | Check the `"prices"` block in `site-config.json`, then Redeploy |

Map data: OpenStreetMap contributors (ODbL). Keep the small credit line in the footer.
