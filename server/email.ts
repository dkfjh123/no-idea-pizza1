import sgMail from '@sendgrid/mail';

if (!process.env.SENDGRID_API_KEY) {
  console.warn("SENDGRID_API_KEY environment variable not set. Email functionality will be disabled.");
} else {
  sgMail.setApiKey(process.env.SENDGRID_API_KEY);
}

interface ConsultationData {
  name: string;
  phone: string;
  interest: string;
  message: string;
}

export async function sendConsultationEmail(data: ConsultationData): Promise<boolean> {
  if (!process.env.SENDGRID_API_KEY) {
    console.log("SendGrid not configured, skipping email");
    return true; // Return true to not block the form submission
  }

  const interestLabels: Record<string, string> = {
    franchise: "가맹점 창업",
    delivery: "배달 서비스",
    catering: "케이터링",
    other: "기타 문의"
  };

  // Log consultation details
  console.log('=== 새로운 상담 신청 ===');
  console.log(`고객명: ${data.name}`);
  console.log(`연락처: ${data.phone}`);
  console.log(`관심분야: ${interestLabels[data.interest] || data.interest}`);
  console.log(`문의내용: ${data.message}`);
  console.log(`접수시간: ${new Date().toLocaleString('ko-KR', { timeZone: 'Asia/Seoul' })}`);
  console.log('========================');

  const msg = {
    to: 'noideacompany2024@gmail.com',
    from: {
      email: 'noideacompany2024@gmail.com',
      name: 'NOIDEA HQ'
    },
    replyTo: 'noideacompany2024@gmail.com',
    subject: `Test Email - ${data.name} consultation request`,
    text: `
새로운 상담 신청이 접수되었습니다.

고객 정보:
- 이름: ${data.name}
- 연락처: ${data.phone}  
- 관심 분야: ${interestLabels[data.interest] || data.interest}

문의 내용:
${data.message}

접수 시간: ${new Date().toLocaleString('ko-KR', { timeZone: 'Asia/Seoul' })}
    `,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <h2 style="color: #1446A0; border-bottom: 2px solid #FFE867; padding-bottom: 10px;">
          노아이디어피자 상담 신청
        </h2>
        
        <div style="background-color: #f9f9f9; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="color: #333; margin-top: 0;">고객 정보</h3>
          <p><strong>이름:</strong> ${data.name}</p>
          <p><strong>연락처:</strong> ${data.phone}</p>
          <p><strong>관심 분야:</strong> ${interestLabels[data.interest] || data.interest}</p>
        </div>
        
        <div style="background-color: #fff; padding: 20px; border: 1px solid #ddd; border-radius: 8px;">
          <h3 style="color: #333; margin-top: 0;">문의 내용</h3>
          <p style="line-height: 1.6; white-space: pre-wrap;">${data.message}</p>
        </div>
        
        <div style="margin-top: 20px; padding: 15px; background-color: #e8f4fd; border-radius: 8px;">
          <p style="margin: 0; color: #666; font-size: 14px;">
            이 메일은 노아이디어피자 웹사이트에서 자동으로 발송된 메일입니다.<br>
            접수 시간: ${new Date().toLocaleString('ko-KR', { timeZone: 'Asia/Seoul' })}
          </p>
        </div>
      </div>
    `,
  };

  try {
    const result = await sgMail.send(msg);
    console.log('✅ SendGrid 이메일 발송 성공!');
    console.log(`📧 수신자: noideacompany2024@gmail.com`);
    console.log(`👤 고객: ${data.name}님`);
    console.log(`📞 연락처: ${data.phone}`);
    console.log(`📋 관심분야: ${interestLabels[data.interest]}`);
    console.log(`⏰ 발송시간: ${new Date().toLocaleString('ko-KR')}`);
    console.log('💡 Gmail 스팸함도 확인해보세요!');
    return true;
  } catch (error: any) {
    console.error('❌ SendGrid 이메일 발송 실패:', error?.response?.body || error.message);
    console.log('📝 상담 신청은 정상 접수되어 콘솔에 기록됨');
    return false;
  }
}