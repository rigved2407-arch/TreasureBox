import { Router } from "express";
import { db } from "@workspace/db";
import { newsletterTable } from "@workspace/db";
import { SubscribeNewsletterBody } from "@workspace/api-zod";

const router = Router();

router.post("/newsletter", async (req, res) => {
  try {
    const body = SubscribeNewsletterBody.safeParse(req.body);
    if (!body.success) {
      res.status(400).json({ error: "Invalid email" });
      return;
    }

    try {
      await db.insert(newsletterTable).values({
        email: body.data.email,
        name: body.data.name ?? null,
      });
    } catch {
      res.status(200).json({ message: "Already subscribed" });
      return;
    }

    res.status(201).json({ message: "Successfully subscribed to newsletter" });
  } catch (err) {
    req.log.error({ err }, "Error subscribing to newsletter");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
