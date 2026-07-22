
const otpEmailTemplate = (otp) => {
  return `
  <!DOCTYPE html>
  <html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>OTP Verification</title>
    <style>
      body {
        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        background-color: #f4f6f8;
        margin: 0;
        padding: 0;
      }
      .container {
        max-width: 600px;
        margin: 50px auto;
        background-color: #ffffff;
        border-radius: 12px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        overflow: hidden;
        text-align: center;
      }
      .header {
        background-color: #4a90e2;
        color: #ffffff;
        padding: 25px 20px;
        font-size: 26px;
        font-weight: bold;
      }
      .content {
        padding: 30px 20px;
        color: #333333;
      }
      .otp {
        font-size: 36px;
        font-weight: bold;
        color: #4a90e2;
        margin: 20px 0;
        letter-spacing: 6px;
      }
      .message {
        font-size: 16px;
        margin-bottom: 25px;
      }
      .footer {
        font-size: 14px;
        color: #777777;
        padding: 20px;
        background-color: #f4f6f8;
      }
    </style>
  </head>
  <body>
    <div class="container">
      <div class="header">
        OTP Verification
      </div>
      <div class="content">
        <p class="message">Use the following OTP to verify your email address:</p>
        <div class="otp">${otp}</div>
        <p class="message">This OTP will expire in <strong>5 minutes</strong>.</p>
      </div>
      <div class="footer">
        &copy; ${new Date().getFullYear()}. All rights reserved.
      </div>
    </div>
  </body>
  </html>
  `;
};

module.exports = otpEmailTemplate;