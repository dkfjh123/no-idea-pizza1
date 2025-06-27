# Google Sheets Integration Setup Guide

## Step 1: Create a Google Sheet

1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new spreadsheet
3. Name it "노아이디어피자 문의접수"
4. In the first row, add these column headers:
   - A1: 접수시간
   - B1: 이름
   - C1: 연락처
   - D1: 관심분야
   - E1: 문의내용
   - F1: 개인정보동의
   - G1: 마케팅동의

## Step 2: Create Google Apps Script

1. In your Google Sheet, go to `Extensions` → `Apps Script`
2. Delete the default code and paste the script below:

```javascript
function doPost(e) {
  try {
    // Get the active spreadsheet
    const sheet = SpreadsheetApp.getActiveSheet();
    
    // Get form data
    const data = e.parameter;
    
    // Create row data
    const rowData = [
      new Date(), // timestamp
      data.name || '',
      data.phone || '',
      data.interest || '',
      data.message || '',
      data.privacyConsent || 'N',
      data.marketingConsent || 'N'
    ];
    
    // Append to sheet
    sheet.appendRow(rowData);
    
    // Return success response
    return ContentService
      .createTextOutput(JSON.stringify({success: true}))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    // Return error response
    return ContentService
      .createTextOutput(JSON.stringify({success: false, error: error.toString()}))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
```

## Step 3: Deploy the Script

1. Click `Deploy` → `New deployment`
2. Click the gear icon next to "Type" and select `Web app`
3. Set the following:
   - Description: "노아이디어피자 문의접수 API"
   - Execute as: "Me"
   - Who has access: "Anyone"
4. Click `Deploy`
5. Copy the web app URL (it will look like: `https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec`)

## Step 4: Update the Contact Form

Replace `YOUR_SCRIPT_ID` in the contact form code with your actual script ID from the URL.

## Testing

1. Submit a test form on your website
2. Check your Google Sheet to see if the data appears
3. The data should appear in a new row with timestamp

## Troubleshooting

- Make sure the Google Apps Script is deployed as a web app
- Ensure "Anyone" has access to the web app
- Check that the column headers match exactly
- Test the webhook URL directly if needed