# Job Application Tracker - Chrome Extension

## Setup Instructions

### 1. Load Extension in Chrome

1. Open Chrome and go to `chrome://extensions/`
2. Enable **Developer mode** (top-right toggle)
3. Click **"Load unpacked"**
4. Select this `Extension` folder
5. Extension should appear in your Chrome toolbar

### 2. Configure Backend URL (Optional)

1. Click extension icon → Click options
2. Enter your backend URL (default: `http://localhost:5000`)
3. Click Save

### 3. Features

✅ **Auto-detect Job Info**
- LinkedIn: Extracts company, position, location, salary
- Indeed: Auto-fills job details
- Generic sites: Fallback detection

✅ **One-Click Save**
- Opens popup when clicking extension icon
- Auto-fills detected job info
- User selects source (LinkedIn/Indeed/etc)
- Saves to backend with status "Applied"

✅ **Authentication**
- Login/Signup integrated
- JWT token saved locally
- Secure API calls

## How It Works

1. **Browse Job** → Open job posting on LinkedIn/Indeed
2. **Click Extension** → Icon appears in toolbar
3. **Popup Opens** → Shows auto-detected job info
4. **Review & Save** → User can edit fields
5. **Saved!** → Synced to backend immediately

## File Structure

```
Extension/
├── manifest.json          - Extension configuration
├── popup.html             - Popup UI
├── popup.js               - Popup logic & API calls
├── content-script.js      - Page detection script
├── background.js          - Background service worker
├── options.html           - Settings page
└── README.md             - This file
```

## Testing

1. Navigate to a LinkedIn or Indeed job posting
2. Click the extension icon in Chrome toolbar
3. If first time: Sign up / Login
4. Job info should auto-fill
5. Click "Save Application"
6. Check backend to verify it was saved
