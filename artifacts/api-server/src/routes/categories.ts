import { Router } from "express";
import { db } from "@workspace/db";
import { categoriesTable, productsTable } from "@workspace/db";
import { eq, sql } from "drizzle-orm";
import { GetCategoryParams } from "@workspace/api-zod";

const router = Router();

router.get("/categories", async (req, res) => {
  try {
    const categories = await db.select().from(categoriesTable);
    const result = await Promise.all(
      categories.map(async (cat) => {
        const [{ count }] = await db
          .select({ count: sql<number>`count(*)` })
          .from(productsTable)
          .where(eq(productsTable.category, cat.slug));
        return { ...cat, productCount: Number(count) };
      })
    );
    res.json(result);
  } catch (err) {
    req.log.error({ err }, "Error listing categories");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/categories/:slug", async (req, res) => {
  try {
    const params = GetCategoryParams.safeParse({ slug: req.params.slug });
    if (!params.success) {
      res.status(400).json({ error: "Invalid slug" });
      return;
    }

    const [category] = await db
      .select()
      .from(categoriesTable)
      .where(eq(categoriesTable.slug, params.data.slug));

    if (!category) {
      res.status(404).json({ error: "Category not found" });
      return;
    }

    const products = await db
      .select()
      .from(productsTable)
      .where(eq(productsTable.category, category.slug));

    res.json({ ...category, products });
  } catch (err) {
    req.log.error({ err }, "Error fetching category");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
