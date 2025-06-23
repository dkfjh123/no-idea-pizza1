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

  // Create a simple text-based email that will be logged for now
  console.log('--- CONSULTATION REQUEST ---');
  console.log(`Name: ${data.name}`);
  console.log(`Phone: ${data.phone}`);
  console.log(`Interest: ${interestLabels[data.interest] || data.interest}`);
  console.log(`Message: ${data.message}`);
  console.log(`Time: ${new Date().toLocaleString('ko-KR', { timeZone: 'Asia/Seoul' })}`);
  console.log('--- END REQUEST ---');

  const msg = {
    to: 'noideacompany2024@gmail.com',
    from: {
      email: 'noideacompany2024@gmail.com',
      name: 'NOIDEA HQ'
    },
    subject: `[노아이디어피자] 새로운 상담 신청 - ${data.name}님`,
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
    await sgMail.send(msg);
    console.log('Consultation email sent successfully');
    return true;
  } catch (error: any) {
    console.error('Error sending consultation email:', error);
    if (error.response) {
      console.error('SendGrid error details:', error.response.body);
    }
    return true; // Don't block form submission if email fails - user still gets success message
  }
}