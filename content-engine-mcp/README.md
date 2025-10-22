# Content Engine MVP

Automatically capture development sessions and transform them into social media comedy content (AI narrator voice).

## Quick Start

### What Claude Code Built
✅ MCP server files
✅ Prompt templates
✅ Apps Script backend code
✅ This documentation

### What You Need To Do (45 min total)

**1. Create Google Sheet (15 min)**
- Go to Google Sheets
- Create new spreadsheet named "Content Engine"
- Rename Sheet1 to "Sessions"
- Add headers in Row 1:
  ```
  Session ID | Date | Project | Duration | Source | Content | Comedy Score | Tech Score | Biz Score | Key Quotes | Energy Arc | Status | Script Text | Posted Date | Platform
  ```
- Format headers: Bold, blue background (#4285f4), white text
- Set column widths: A=120px, B=100px, C=150px, D=80px, E=100px, F=400px, rest=100px
- Enable text wrapping for columns F, J, M
- Freeze row 1 (View → Freeze → 1 row)
- Copy Spreadsheet ID from URL: `https://docs.google.com/spreadsheets/d/SPREADSHEET_ID/edit`

**2. Deploy Apps Script (20 min)**
- In Google Sheet: Extensions → Apps Script
- Rename project to "Content Engine API"
- Delete sample code
- Copy contents of `apps-script/Code.js`
- **Update line 5:** Replace `PLACEHOLDER_FOR_SPREADSHEET_ID` with your Spreadsheet ID
- Save (Ctrl+S)
- Deploy → New deployment → Web app
  - Execute as: Me
  - Who has access: Anyone
- Click Deploy
- Authorize access (click through warnings - it's your app!)
- **Copy Web App URL** (looks like: `https://script.google.com/macros/s/AKfycbw.../exec`)

**3. Update MCP Config (5 min)**
- Open `index.js`
- **Update line 11:** Replace `PLACEHOLDER_FOR_APPS_SCRIPT_URL` with your Web App URL
- Save file

**4. Configure Claude Desktop (5 min)**
- Find config: `%APPDATA%\Claude\claude_desktop_config.json`
- Add content-engine entry:
  ```json
  {
    "mcpServers": {
      "content-engine": {
        "command": "node",
        "args": ["C:\\Users\\Node1\\content-engine-mcp\\index.js"]
      }
    }
  }
  ```
- Save config
- Quit Claude Desktop completely (system tray → Exit)
- Wait 5 seconds
- Reopen Claude Desktop

**5. Test It! (5 min)**

In Claude Desktop chat:
```
Can you see content-engine tools?
```

Should show: capture_session, get_sessions, update_session

Test capture:
```
Capture a test session:
Project: "MVP Test"
Duration: "5m"
Content: "Built the content engine system"
Source: "Claude Chat"
Comedy: 5, Tech: 8, Biz: 7
```

Check your Google Sheet - should see the test entry!

## Usage

### Capture Sessions from Claude Code

After a Claude Code session:

1. **In Claude Code:**
   ```
   Format this session using prompts/session-formatter.md
   Include timeline, quotes, and assessment scores.
   ```

2. **Claude Code returns formatted session**

3. **In Claude Desktop (Chat):**
   ```
   Capture this session:
   [paste formatted content]
   ```

4. **Verify in Google Sheets**

### Generate Comedy Scripts

1. **Find good sessions:**
   ```
   Get sessions with status "New" and comedy score >= 7
   ```

2. **Pick one and transform:**
   ```
   Transform this session into comedy script using prompts/comedy-transformer.md:

   [paste session content]
   ```

3. **Review the script**

4. **Save it back:**
   ```
   Update session [ID]:
   - Status: "Scripted"
   - Script text: [paste script]
   ```

5. **Post manually, then mark posted:**
   ```
   Update session [ID]:
   - Status: "Posted"
   - Posted date: 2025-10-21
   - Platform: "Twitter"
   ```

## Troubleshooting

### "Could not attach to content-engine"
- Check path in Claude Desktop config
- Restart Claude Desktop completely
- Check logs: `%APPDATA%\Claude\logs\mcp-server-content-engine.log`

### "Unknown action: captureSession"
- Apps Script not deployed or old version
- Re-deploy: Manage deployments → Edit → New version
- Update API_URL in index.js with new deployment URL
- Restart Claude Desktop

### "Sessions sheet not found"
- Sheet tab must be named exactly "Sessions" (capital S)
- Spreadsheet ID must be correct in Code.js

## Architecture

```
Claude Code Session
       ↓
session-formatter.md (prompt)
       ↓
Claude Desktop (capture_session tool)
       ↓
Apps Script Backend
       ↓
Google Sheets (Sessions tab)
       ↓
Claude Desktop (read session + comedy-transformer.md)
       ↓
Comedy Script (ready to post)
```

## Next Steps

After validating this works:
- Add automation (auto-capture at session end)
- Add platform APIs (Twitter, LinkedIn posting)
- Add analytics tracking
- Build tech playbook transformer
- Build revenue insights transformer
