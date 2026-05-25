import { Router } from "express";
import { db } from "@workspace/db";
import { customRequestsTable } from "@workspace/db";
import { CreateCustomRequestBody } from "@workspace/api-zod";

const router = Router();

router.post("/custom-requests", async (req, res) => {
  try {
    const body = CreateCustomRequestBody.safeParse(req.body);
    if (!body.success) {
      res.status(400).json({ error: "Invalid request data" });
      return;
    }

    const [request] = await db
      .insert(customRequestsTable)
      .values({
        name: body.data.name,
        email: body.data.email,
        phone: body.data.phone ?? null,
        description: body.data.description,
        budget: body.data.budget ?? null,
        metalType: body.data.metalType ?? null,
        stoneType: body.data.stoneType ?? null,
        status: "pending",
      })
      .returning();

    res.status(201).json({
      ...request,
      createdAt: request.createdAt.toISOString(),
    });
  } catch (err) {
    req.log.error({ err }, "Error creating custom request");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/custom-requests", async (req, res) => {
  try {
    const requests = await db
      .select()
      .from(customRequestsTable)
      .orderBy(customRequestsTable.createdAt);

    res.json(
      requests.map((r) => ({ ...r, createdAt: r.createdAt.toISOString() }))
    );
  } catch (err) {
    req.log.error({ err }, "Error listing custom requests");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
