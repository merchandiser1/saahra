import nodemailer from "nodemailer";
import { welcomeTemplate, resetCodeTemplate } from "./templates";

let transporter;

function getTransporter() {
  const user = process.env.MAIL_USER;
  const pass = process.env.MAIL_PASS;
  if (!user || !pass) throw new Error("MAIL_USER / MAIL_PASS .env.local me set nahi hai");

  if (!transporter) {
    transporter = nodemailer.createTransport({ service: "gmail", auth: { user, pass } });
  }
  return transporter;
}

const send = (to, content) =>
  getTransporter().sendMail({ from: `"Saahra" <${process.env.MAIL_USER}>`, to, ...content });

export const sendWelcomeMail = (to, username) => send(to, welcomeTemplate(username));
export const sendResetCodeMail = (to, code) => send(to, resetCodeTemplate(code));