const { phoneOTP } = require("../lib/schema");
const { db } = require("../lib/db");
const TermiiService = require("../services/termii.service");

const termii = new TermiiService();

// SEND OTP
async function sendOtpController(req, res) {
  const { phone } = req.body;
  if (!phone) return res.status(400).json({ msg: "Phone number is required" });

  try {
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000);

    const response = await termii.sendOtp(phone, otp);

    await db.insert(phoneOTP).values({
      id: require("crypto").randomUUID(),
      phone,
      otp,
      pinId: response.pin_id,
      expiresAt,
      used: false,
      createdAt: new Date(),
    });

    res.status(200).json({
      msg: "OTP sent",
      pinId: response.pin_id
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: error.message || "Failed to send OTP" });
  }
}

// VERIFY OTP
async function verifyOtpController(req, res) {
  const { phone, code } = req.body;

  if (!phone || !code)
    return res.status(400).json({ msg: "phone and code are required" });

  try {
    const [record] = await db
      .select()
      .from(phoneOTP)
      .where(phoneOTP.phone.eq(phone))
      .orderBy(phoneOTP.createdAt.desc())
      .limit(1);

    if (!record) return res.status(400).json({ msg: "OTP not found" });
    if (record.used) return res.status(400).json({ msg: "OTP already used" });

    const termiiResponse = await termii.verifyOtp(record.pinId, code);

    if (termiiResponse.verified === "false")
      return res.status(400).json({ msg: "Invalid or expired OTP" });

    await db
      .update(phoneOTP)
      .set({ used: true })
      .where(phoneOTP.id.eq(record.id));

    res.status(200).json({ msg: "OTP verified" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: error.message || "Failed to verify OTP" });
  }
}

module.exports = { sendOtpController, verifyOtpController };
