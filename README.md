# Our Lady of Mercy Catholic Church - Portal & Management Software

A dignified, responsive Web Application and Desktop Software engineered for **Our Lady of Mercy Catholic Church** in Ghana under Parish Priest **Rev. Fr. Oscar**.

---

## 🚀 How to Upload & Deploy on Render.com (Super Easy!)

All files (`index.html`, `manifest.json`, `sw.js`, `package.json`, `server.js`) are now placed **directly in the main root directory**. There are no folders to import!

### Step 1: Upload to GitHub
1. Create a new repository on GitHub.
2. Click **Add file > Upload files**.
3. Select and drag **all the files** from this folder directly into GitHub and click **Commit changes**.

### Step 2: Host on Render.com (Free Static Site)
Because the website connects directly to Google Cloud Firestore from the browser, you don't even need a Node.js server.
1. Log into [dashboard.render.com](https://dashboard.render.com) and click **New + > Static Site**.
2. Connect your GitHub repository.
3. Fill in these exact settings:
   * **Name**: `our-lady-of-mercy`
   * **Branch**: `main` *(or `master`)*
   * **Build Command**: *(Leave completely blank)*
   * **Publish Directory**: **`.`** *(Type a single dot `.` or leave completely blank since `index.html` sits in the main root folder!)*
4. Click **Create Static Site**. Your site will be live worldwide in 10 seconds!

---

## 🖥️ Standalone Desktop Software Launchers

Parish office computers can also run this system natively offline:
* **Windows Users**: Double-click **`OurLadyOfMercy_Software.bat`**
* **Mac / Linux Users**: Run `python launch_software.py` or `./OurLadyOfMercy_Software.sh`
* **PWA Install**: Click **"🖥️ Install Software"** inside Chrome or Edge to pin an app icon to your desktop taskbar!

---

## 🌟 Key Catholic Parish Features

* **Parish Priest**: Rev. Fr. Oscar
* **🇬🇭 Ghana Cedis Currency**: All financial ledgers and revenue summaries natively format in **`GH₵`**.
* **🔒 Password-Protected Record Deletion**:
  * Deleting any transaction, member census record, or scheduled activity pops up a password authorization modal.
  * Your starting confidential password is **`1234`** *(Customize inside Settings tab)*.
* **Holy Mother Mary Patroness Showcase**: Serene gold-framed oil painting portrait featured on the home page.

---
*Built with excellence for Catholic Parish Administration in Ghana.*
