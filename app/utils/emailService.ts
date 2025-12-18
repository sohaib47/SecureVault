import emailjs from "emailjs-com";

// send OTP email
export async function sendOtpEmail(email: string, otp: string) {
  const SERVICE_ID = "service_kbmhzfc"; // your service ID
  const TEMPLATE_ID = "template_xxxxxx"; // replace with your template ID
  const PUBLIC_KEY = "YvX8mAbCdEfGh1234"; // replace with your public key

  try {
    await emailjs.send(
      SERVICE_ID,
      TEMPLATE_ID,
      { to_email: email, otp },
      PUBLIC_KEY
    );
    console.log("✅ Email sent successfully");
    return true;
  } catch (error) {
    console.error("❌ Email send failed:", error);
    return false;
  }
}
