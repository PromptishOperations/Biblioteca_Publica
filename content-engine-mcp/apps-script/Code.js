// Content Engine - Apps Script Backend
// This will be deployed as a Web App

// CONFIGURATION - USER UPDATES THIS AFTER CREATING GOOGLE SHEET
const SPREADSHEET_ID = 'PLACEHOLDER_FOR_SPREADSHEET_ID';

function doPost(e) {
  try {
    const params = JSON.parse(e.postData.contents);
    const action = params.action;
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);

    switch(action) {
      case 'captureSession':
        return ContentService.createTextOutput(
          JSON.stringify(captureSession(ss, params))
        ).setMimeType(ContentService.MimeType.JSON);

      case 'getSessions':
        return ContentService.createTextOutput(
          JSON.stringify(getSessions(ss, params))
        ).setMimeType(ContentService.MimeType.JSON);

      case 'updateSession':
        return ContentService.createTextOutput(
          JSON.stringify(updateSession(ss, params))
        ).setMimeType(ContentService.MimeType.JSON);

      default:
        return ContentService.createTextOutput(
          JSON.stringify({success: false, error: 'Unknown action: ' + action})
        ).setMimeType(ContentService.MimeType.JSON);
    }
  } catch (error) {
    return ContentService.createTextOutput(
      JSON.stringify({success: false, error: error.toString()})
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function captureSession(ss, data) {
  const sheet = ss.getSheetByName('Sessions');
  if (!sheet) {
    return {success: false, error: 'Sessions sheet not found. Create it first!'};
  }

  // Generate Session ID: YYYY-MM-DD-HHmm
  const now = new Date();
  const sessionId = Utilities.formatDate(now, Session.getScriptTimeZone(), 'yyyy-MM-dd-HHmm');

  // Append row
  sheet.appendRow([
    sessionId,                      // A: Session ID
    now,                            // B: Date
    data.project || '',             // C: Project
    data.duration || '',            // D: Duration
    data.source || 'Claude Code',   // E: Source
    data.content || '',             // F: Content (big text field)
    data.comedyScore || '',         // G: Comedy Score (1-10)
    data.techScore || '',           // H: Tech Score (1-10)
    data.bizScore || '',            // I: Biz Score (1-10)
    data.keyQuotes || '',           // J: Key Quotes
    data.energyArc || '',           // K: Energy Arc
    'New',                          // L: Status (default: New)
    '',                             // M: Script Text (empty initially)
    '',                             // N: Posted Date
    ''                              // O: Platform
  ]);

  return {
    success: true,
    sessionId: sessionId,
    message: 'Session captured successfully'
  };
}

function getSessions(ss, params) {
  const sheet = ss.getSheetByName('Sessions');
  if (!sheet) {
    return {success: false, error: 'Sessions sheet not found'};
  }

  const dataRange = sheet.getDataRange();
  const values = dataRange.getValues();

  // Skip header row (row 1)
  const sessions = [];
  for (let i = 1; i < values.length; i++) {
    const row = values[i];

    // Apply filters if provided
    if (params.status && row[11] !== params.status) continue;
    if (params.minComedyScore && row[6] < params.minComedyScore) continue;

    sessions.push({
      sessionId: row[0],
      date: row[1],
      project: row[2],
      duration: row[3],
      source: row[4],
      content: row[5],
      comedyScore: row[6],
      techScore: row[7],
      bizScore: row[8],
      keyQuotes: row[9],
      energyArc: row[10],
      status: row[11],
      scriptText: row[12],
      postedDate: row[13],
      platform: row[14]
    });
  }

  return {
    success: true,
    count: sessions.length,
    sessions: sessions
  };
}

function updateSession(ss, params) {
  const sheet = ss.getSheetByName('Sessions');
  if (!sheet) {
    return {success: false, error: 'Sessions sheet not found'};
  }

  const sessionId = params.sessionId;
  const dataRange = sheet.getDataRange();
  const values = dataRange.getValues();

  // Find row with matching session ID
  for (let i = 1; i < values.length; i++) {
    if (values[i][0] === sessionId) {
      const row = i + 1; // Sheet rows are 1-indexed

      // Update only provided fields
      if (params.comedyScore !== undefined) sheet.getRange(row, 7).setValue(params.comedyScore);
      if (params.techScore !== undefined) sheet.getRange(row, 8).setValue(params.techScore);
      if (params.bizScore !== undefined) sheet.getRange(row, 9).setValue(params.bizScore);
      if (params.keyQuotes !== undefined) sheet.getRange(row, 10).setValue(params.keyQuotes);
      if (params.energyArc !== undefined) sheet.getRange(row, 11).setValue(params.energyArc);
      if (params.status !== undefined) sheet.getRange(row, 12).setValue(params.status);
      if (params.scriptText !== undefined) sheet.getRange(row, 13).setValue(params.scriptText);
      if (params.postedDate !== undefined) sheet.getRange(row, 14).setValue(params.postedDate);
      if (params.platform !== undefined) sheet.getRange(row, 15).setValue(params.platform);

      return {
        success: true,
        sessionId: sessionId,
        message: 'Session updated successfully'
      };
    }
  }

  return {success: false, error: 'Session not found: ' + sessionId};
}
