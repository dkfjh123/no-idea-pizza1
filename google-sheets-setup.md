# 구글폼 연결 설정 가이드

## 1단계: 구글 스프레드시트 만들기

1. [구글 스프레드시트](https://sheets.google.com)에 접속하세요
2. 새 스프레드시트를 만들어주세요
3. 이름을 "노아이디어피자 문의접수"로 변경하세요
4. 첫 번째 행에 다음 컬럼 제목들을 입력하세요:
   - A1: 접수시간
   - B1: 이름
   - C1: 연락처
   - D1: 관심분야
   - E1: 문의내용
   - F1: 개인정보동의
   - G1: 마케팅동의

## 2단계: 구글 앱스 스크립트 만들기

1. 구글 스프레드시트에서 `확장 프로그램` → `Apps Script` 클릭
2. 기본 코드를 삭제하고 아래 스크립트를 붙여넣기:

```javascript
function doPost(e) {
  try {
    // 활성 스프레드시트 가져오기
    const sheet = SpreadsheetApp.getActiveSheet();
    
    // 폼 데이터 가져오기
    const data = e.parameter;
    
    // 행 데이터 생성
    const rowData = [
      new Date(), // 접수시간
      data.name || '',
      data.phone || '',
      data.interest || '',
      data.message || '',
      data.privacyConsent || 'N',
      data.marketingConsent || 'N'
    ];
    
    // 시트에 행 추가
    sheet.appendRow(rowData);
    
    // 성공 응답 반환
    return ContentService
      .createTextOutput(JSON.stringify({success: true}))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    // 오류 응답 반환
    return ContentService
      .createTextOutput(JSON.stringify({success: false, error: error.toString()}))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
```

## 3단계: 스크립트 배포하기

1. `배포` → `새 배포` 클릭
2. "유형" 옆의 톱니바퀴 아이콘을 클릭하고 `웹 앱` 선택
3. 다음과 같이 설정:
   - 설명: "노아이디어피자 문의접수 API"
   - 다음 계정으로 실행: "나"
   - 액세스 권한이 있는 사용자: "모든 사용자"
4. `배포` 클릭
5. 웹 앱 URL을 복사하세요 (형태: `https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec`)

## 4단계: 연락처 폼 업데이트

연락처 폼 코드에서 `YOUR_SCRIPT_ID` 부분을 실제 스크립트 ID로 교체하세요.

## 테스트 방법

1. 웹사이트에서 테스트 폼을 제출해보세요
2. 구글 스프레드시트에 데이터가 나타나는지 확인하세요
3. 새 행에 시간과 함께 데이터가 추가되어야 합니다

## 문제 해결

- 구글 앱스 스크립트가 웹 앱으로 배포되었는지 확인
- "모든 사용자"가 웹 앱에 액세스할 수 있는지 확인
- 컬럼 제목이 정확히 일치하는지 확인
- 필요시 웹훅 URL을 직접 테스트해보세요

## 실제 URL 교체 방법

contact-section.tsx 파일에서 37번째 줄을 찾아서:
```javascript
const GOOGLE_SHEETS_WEBHOOK = "https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec";
```

`YOUR_SCRIPT_ID` 부분을 실제 스크립트 ID로 교체하면 됩니다.