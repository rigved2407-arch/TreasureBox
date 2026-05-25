import { Router } from "express";
import { db } from "@workspace/db";
import { heroSlidesTable } from "@workspace/db";
import { asc } from "drizzle-orm";

const router = Router();

router.get("/hero-slides", async (req, res) => {
  try {
    const slides = await db
      .select()
      .from(heroSlidesTable)
      .orderBy(asc(heroSlidesTable.order));
    res.json(slides);
  } catch (err) {
    req.log.error({ err }, "Error fetching hero slides");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
