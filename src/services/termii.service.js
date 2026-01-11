const axios = require("axios");

class TermiiService {
  constructor() {
    this.apiKey = process.env.TERMII_API_KEY || "";
    this.senderId = process.env.TERMII_SENDER_ID || "DEFAULT";
    this.smsUrl = process.env.TERMII_SMS_URL 
      || "https://v3.api.termii.com/api/sms/otp/send";
    this.verifyUrl = process.env.TERMII_VERIFY_URL 
      || "https://v3.api.termii.com/api/sms/otp/verify";
  }

  async sendOtp(phone, otp) {
    if (!this.apiKey) throw new Error("TERMII_API_KEY not set");

    const payload = {
      api_key: this.apiKey,
      message_type: "NUMERIC",
      to: phone,
      from: this.senderId,
      channel: "generic",
      pin_attempts: 3,
      pin_time_to_live: 300,
      pin_length: otp.length,
      pin_placeholder: `<${otp}>`,
      message_text: `Your verification code is <${otp}>`,
    };

    try {
  const { data } = await axios.post(this.smsUrl, payload);
  console.log("TERMII RESPONSE:", data);
  return data;
} catch (err) {
  console.log("TERMII ERROR:", err.response?.data || err.message);
  throw err;
}

  }

  async verifyOtp(pinId, code) {
    if (!this.apiKey) throw new Error("TERMII_API_KEY not set");

    const payload = {
      api_key: this.apiKey,
      pin_id: pinId,
      pin: code,
    };

    const { data } = await axios.post(this.verifyUrl, payload);
    return data;
  }
}

module.exports = TermiiService;
