// Alternative email solution using nodemailer with Gmail SMTP
import nodemailer from 'nodemailer';

interface ConsultationData {
  name: string;
  phone: string;
  interest: string;
  message: string;
}

export async function sendEmailViaGmail(data: ConsultationData): Promise<boolean> {
  // Gmail SMTP 설정 (App Password 필요)
  const transporter = nodemailer.createTransporter({
    service: 'gmail',
    auth: {
      user: 'noideacompany2024@gmail.com',
      pass: process.env.GMAIL_APP_PASSWORD // Gmail 앱 비밀번호 필요
    }
  });

  const interestLabels: Record<string, string> = {
    franchise: "가맹점 창업",
    delivery: "배달 서비스", 
    catering: "케이터링",
    other: "기타 문의"
  };

  const mailOptions = {
    from: 'noideacompany2024@gmail.com',
    to: 'noideacompany2024@gmail.com',
    subject: `[노아이디어피자] 새로운 상담 신청 - ${data.name}님`,
    html: `
      <h2 style="color: #1446A0;">노아이디어피자 상담 신청</h2>
      <p><strong>이름:</strong> ${data.name}</p>
      <p><strong>연락처:</strong> ${data.phone}</p>
      <p><strong>관심 분야:</strong> ${interestLabels[data.interest] || data.interest}</p>
      <p><strong>문의 내용:</strong></p>
      <p>${data.message}</p>
      <hr>
      <p><small>접수 시간: ${new Date().toLocaleString('ko-KR')}</small></p>
    `
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log('Gmail SMTP 이메일 발송 성공');
    return true;
  } catch (error) {
    console.error('Gmail SMTP 이메일 발송 실패:', error);
    return false;
  }
}