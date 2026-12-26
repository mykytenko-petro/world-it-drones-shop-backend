import type { Config } from "../../config";
import type { EmailSenderContract, EmailServiceContract } from "./email.types";

export function createEmailService(
	emailSender: EmailSenderContract,
	config: Config,
): EmailServiceContract {
	return {
		async sendVerificationEmail(to, verificationToken) {
			const redirectUrl = `${config.corsOrigin}/auth/callback/${verificationToken}`;
			const html = `
				<!DOCTYPE html>
<html lang="uk" xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <title>Підтвердження паролю</title>
  <!--[if mso]>
  <noscript>
    <xml>
      <o:OfficeDocumentSettings>
        <o:PixelsPerInch>96</o:PixelsPerInch>
      </o:OfficeDocumentSettings>
    </xml>
  </noscript>
  <![endif]-->
  <style type="text/css">
    body, table, td, a { -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }
    table, td { mso-table-lspace: 0pt; mso-table-rspace: 0pt; }
    img { -ms-interpolation-mode: bicubic; border: 0; height: auto; line-height: 100%; outline: none; text-decoration: none; }
    table { border-collapse: collapse !important; }
    body { height: 100% !important; margin: 0 !important; padding: 0 !important; width: 100% !important; background-color: #f4f6f8; }
    @media screen and (max-width: 600px) {
      .email-container { width: 100% !important; }
      .content-padding { padding: 32px 20px !important; }
    }
  </style>
</head>
<body style="margin: 0; padding: 0; background-color: #f4f6f8; font-family: Arial, Helvetica, sans-serif;">

  <div style="display: none; font-size: 1px; line-height: 1px; max-height: 0px; max-width: 0px; opacity: 0; overflow: hidden; mso-hide: all;">
    Натисніть кнопку всередині листа, щоб підтвердити ваш пароль.
  </div>

  <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #f4f6f8;">
    <tr>
      <td align="center" style="padding: 40px 16px;">
        <!--[if (gte mso 9)|(IE)]>
        <table role="presentation" align="center" border="0" cellspacing="0" cellpadding="0" width="560">
        <tr>
        <td align="center" valign="top" width="560">
        <![endif]-->
        <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" class="email-container" style="max-width: 560px; background-color: #ffffff; border: 1px solid #e5e7eb; border-radius: 8px;">
          <tr>
            <td align="center" class="content-padding" style="padding: 40px 36px; font-family: Arial, Helvetica, sans-serif;">
              <h1 style="margin: 0 0 16px 0; font-size: 24px; line-height: 32px; font-weight: bold; color: #111827; mso-line-height-rule: exactly;">
                Підтвердження паролю
              </h1>
              <p style="margin: 0 0 28px 0; font-size: 16px; line-height: 24px; color: #4b5563; mso-line-height-rule: exactly;">
                Ми отримали запит на підтвердження вашого облікового запису. Натисніть кнопку нижче, щоб продовжити:
              </p>

              <table role="presentation" border="0" cellpadding="0" cellspacing="0" align="center" style="margin: 0 auto 28px auto;">
                <tr>
                  <td align="center">
                    <!--[if mso]>
                    <v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" xmlns:w="urn:schemas-microsoft-com:office:word" href="${redirectUrl}" style="height:48px;v-text-anchor:middle;width:240px;" arcsize="13%" stroke="f" fillcolor="#2563eb">
                      <w:anchorlock/>
                      <center style="color:#ffffff;font-family:Arial, Helvetica, sans-serif;font-size:16px;font-weight:bold;">
                        Підтвердити пароль
                      </center>
                    </v:roundrect>
                    <![endif]-->
                    <!--[if !mso]><!-->
                    <a href="${redirectUrl}" target="_blank" style="display: inline-block; background-color: #0C122A; border-radius: 6px; color: #ffffff; font-family: Arial, Helvetica, sans-serif; font-size: 16px; font-weight: bold; line-height: 48px; text-align: center; text-decoration: none; width: 240px; -webkit-text-size-adjust: none;">
                      Підтвердити пароль
                    </a>
                    <!--<![endif]-->
                  </td>
                </tr>
              </table>

              <p style="margin: 0 0 12px 0; font-size: 14px; line-height: 20px; color: #6b7280; mso-line-height-rule: exactly;">
                Якщо кнопка не працює, скопіюйте та вставте це посилання у ваш браузер:
              </p>
              <p style="margin: 0 0 24px 0; font-size: 13px; line-height: 20px; word-break: break-all; mso-line-height-rule: exactly;">
                <a href="${redirectUrl}" target="_blank" style="color: #2563eb; text-decoration: underline;">${redirectUrl}</a>
              </p>

              <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%">
                <tr>
                  <td style="border-top: 1px solid #e5e7eb; padding-top: 20px; font-family: Arial, Helvetica, sans-serif; font-size: 13px; line-height: 20px; color: #9ca3af; text-align: center;">
                    Якщо ви не робили цей запит, просто проігноруйте цей лист.
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
        <!--[if (gte mso 9)|(IE)]>
        </td>
        </tr>
        </table>
        <![endif]-->
      </td>
    </tr>
  </table>

</body>
</html>
			`;

			await emailSender.sendEmail({
				to,
				subject: "Пiдтвердження email",
				html,
			});
		},
	};
}
