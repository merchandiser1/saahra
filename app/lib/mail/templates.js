const escapeHtml = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const layout = (heading, body) => `
<div style="background:#f3f3f3;padding:32px 12px;font-family:Arial,sans-serif">
  <div style="max-width:480px;margin:0 auto;background:#fff;border-radius:18px;overflow:hidden">
    <div style="background:#000;color:#fff;text-align:center;padding:24px;font-family:Georgia,serif;font-size:28px">Saahra</div>
    <div style="padding:28px;color:#222;font-size:15px;line-height:1.6">
      <h2 style="margin:0 0 14px;font-family:Georgia,serif;font-weight:500">${heading}</h2>
      ${body}
    </div>
  </div>
</div>`;

export function welcomeTemplate(username) {
  const url = process.env.APP_URL || "http://localhost:3000";
  return {
    subject: "Welcome to Saahra",
    text: `Hi ${username}, welcome to Saahra! You have just signed in. If this wasn't you, reset your password. ${url}`,
    html: layout(
      `Welcome, ${escapeHtml(username)}!`,
      `<p>You have just signed in to your Saahra account. We are happy to have you.</p>
       <p><a href="${escapeHtml(url)}" style="display:inline-block;background:#0a0a0a;color:#fff;text-decoration:none;padding:12px 22px;border-radius:10px">Start shopping</a></p>
       <p style="color:#6b7280;font-size:13px">If this wasn't you, please reset your password immediately.</p>`
    ),
  };
}

export function resetCodeTemplate(code) {
  return {
    subject: "Your Saahra password reset code",
    text: `Your Saahra password reset code is ${code}. It expires in 10 minutes.`,
    html: layout(
      "Reset your password",
      `<p>Use this verification code to set a new password:</p>
       <p style="font-size:32px;font-weight:bold;letter-spacing:8px;text-align:center;background:#f3f4f6;padding:16px;border-radius:12px">${code}</p>
       <p style="color:#6b7280;font-size:13px">The code expires in 10 minutes. If you did not ask for it, ignore this email.</p>`
    ),
  };
}