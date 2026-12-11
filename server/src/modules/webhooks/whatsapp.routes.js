import { createHmac, timingSafeEqual } from "crypto";
import { Router } from "express";
import prisma from "../../config/database.js";
import { asyncHandler } from "../../middleware/errorHandler.js";

const router = Router();

const DEMO_LINKS_REPLY = [
  "Thanks for contacting Orbitex Technologies!",
  "Check out our live demos:",
  "RestaurantOS: https://restaurant-os-pi-nine.vercel.app/",
  "CoachingOS: https://coaching-os-xi.vercel.app/",
  "Reply with your business requirements and our team will be happy to help."
].join("\n");

const DEMO_TRIGGER_MESSAGES = new Set([
  "hello orbitex technologies, i would like to discuss software or digital solutions for my business.",
  "hello orbitex technologies, i would like to discuss a software/website solution for my business."
]);

function constantTimeStringEqual(left, right) {
  if (typeof left !== "string" || typeof right !== "string") return false;
  const leftBuffer = Buffer.from(left);
  const rightBuffer = Buffer.from(right);
  return leftBuffer.length === rightBuffer.length && timingSafeEqual(leftBuffer, rightBuffer);
}

export function isDemoLinksTrigger(text) {
  if (typeof text !== "string") return false;
  const normalized = text.trim().replace(/\s+/g, " ").toLowerCase();
  return DEMO_TRIGGER_MESSAGES.has(normalized);
}

export function isValidMetaSignature(rawBody, signatureHeader, appSecret) {
  if (!Buffer.isBuffer(rawBody) || typeof signatureHeader !== "string" || !appSecret) {
    return false;
  }

  const prefix = "sha256=";
  if (!signatureHeader.startsWith(prefix)) return false;

  const signatureHex = signatureHeader.slice(prefix.length);
  if (!/^[a-f\d]{64}$/i.test(signatureHex)) return false;

  const received = Buffer.from(signatureHex, "hex");
  const expected = createHmac("sha256", appSecret).update(rawBody).digest();
  return received.length === expected.length && timingSafeEqual(received, expected);
}

function getWhatsAppConfig() {
  const config = {
    accessToken: process.env.META_WHATSAPP_ACCESS_TOKEN,
    phoneNumberId: process.env.META_WHATSAPP_PHONE_NUMBER_ID,
    graphApiVersion: process.env.META_WHATSAPP_GRAPH_API_VERSION
  };

  if (!config.accessToken || !config.phoneNumberId) {
    throw new Error("Meta WhatsApp sending credentials are not configured.");
  }
  if (!/^v\d+\.\d+$/.test(config.graphApiVersion || "")) {
    throw new Error("META_WHATSAPP_GRAPH_API_VERSION must be set to a supported Graph API version.");
  }

  return config;
}

async function sendDemoReply(message) {
  if (
    !message ||
    typeof message.id !== "string" ||
    typeof message.from !== "string" ||
    !/^\d{6,20}$/.test(message.from) ||
    message.type !== "text" ||
    !isDemoLinksTrigger(message.text?.body)
  ) {
    return;
  }

  const { accessToken, phoneNumberId, graphApiVersion } = getWhatsAppConfig();
  let reservation;
  try {
    reservation = await prisma.whatsAppAutoReply.create({
      data: { messageId: message.id }
    });
  } catch (error) {
    if (error.code === "P2002") return;
    throw error;
  }

  try {
    const response = await fetch(
      `https://graph.facebook.com/${graphApiVersion}/${phoneNumberId}/messages`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          messaging_product: "whatsapp",
          recipient_type: "individual",
          to: message.from,
          type: "text",
          text: { preview_url: true, body: DEMO_LINKS_REPLY }
        }),
        signal: AbortSignal.timeout(10000)
      }
    );

    if (!response.ok) {
      throw new Error(`Meta WhatsApp API request failed with status ${response.status}.`);
    }
  } catch (error) {
    await prisma.whatsAppAutoReply.delete({ where: { id: reservation.id } });
    throw error;
  }
}

router.get("/", (req, res) => {
  const verifyToken = process.env.META_WHATSAPP_VERIFY_TOKEN;
  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];

  if (!verifyToken) {
    return res.status(503).send("WhatsApp webhook verification is not configured.");
  }
  if (mode !== "subscribe" || !constantTimeStringEqual(token, verifyToken) || typeof challenge !== "string") {
    return res.sendStatus(403);
  }

  return res.type("text/plain").send(challenge);
});

router.post(
  "/",
  asyncHandler(async (req, res) => {
    const appSecret = process.env.META_WHATSAPP_APP_SECRET;
    if (!appSecret) {
      return res.status(503).json({ success: false, message: "WhatsApp webhook signature validation is not configured." });
    }
    if (!isValidMetaSignature(req.rawBody, req.get("x-hub-signature-256"), appSecret)) {
      return res.status(401).json({ success: false, message: "Invalid webhook signature." });
    }

    if (req.body?.object === "whatsapp_business_account" && Array.isArray(req.body.entry)) {
      for (const entry of req.body.entry) {
        for (const change of entry.changes || []) {
          for (const message of change.value?.messages || []) {
            await sendDemoReply(message);
          }
        }
      }
    }

    return res.sendStatus(200);
  })
);

export default router;
