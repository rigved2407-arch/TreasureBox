import { Router } from "express";
import { db } from "@workspace/db";
import { cartItemsTable, productsTable } from "@workspace/db";
import { eq, and } from "drizzle-orm";
import {
  GetCartQueryParams,
  AddToCartBody,
  UpdateCartItemParams,
  UpdateCartItemBody,
  RemoveCartItemParams,
} from "@workspace/api-zod";

const router = Router();

async function buildCart(sessionId: string) {
  const items = await db
    .select()
    .from(cartItemsTable)
    .where(eq(cartItemsTable.sessionId, sessionId));

  const total = items.reduce(
    (sum, item) => sum + Number(item.price) * item.quantity,
    0
  );

  return {
    sessionId,
    items: items.map((item) => ({
      id: item.id,
      productId: item.productId,
      quantity: item.quantity,
      price: Number(item.price),
      productName: item.productName,
      productImage: item.productImage,
    })),
    total,
    itemCount: items.reduce((sum, item) => sum + item.quantity, 0),
  };
}

router.get("/cart", async (req, res) => {
  try {
    const query = GetCartQueryParams.safeParse(req.query);
    if (!query.success || !query.data.sessionId) {
      res.status(400).json({ error: "sessionId is required" });
      return;
    }
    const cart = await buildCart(query.data.sessionId);
    res.json(cart);
  } catch (err) {
    req.log.error({ err }, "Error fetching cart");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/cart/items", async (req, res) => {
  try {
    const body = AddToCartBody.safeParse(req.body);
    if (!body.success) {
      res.status(400).json({ error: "Invalid cart item data" });
      return;
    }
    const { sessionId, productId, quantity } = body.data;

    const [product] = await db
      .select()
      .from(productsTable)
      .where(eq(productsTable.id, productId));

    if (!product) {
      res.status(404).json({ error: "Product not found" });
      return;
    }

    const [existing] = await db
      .select()
      .from(cartItemsTable)
      .where(
        and(
          eq(cartItemsTable.sessionId, sessionId),
          eq(cartItemsTable.productId, productId)
        )
      );

    if (existing) {
      await db
        .update(cartItemsTable)
        .set({ quantity: existing.quantity + quantity })
        .where(eq(cartItemsTable.id, existing.id));
    } else {
      const imageUrl =
        Array.isArray(product.images) && product.images.length > 0
          ? (product.images[0] as string)
          : "";
      await db.insert(cartItemsTable).values({
        sessionId,
        productId,
        quantity,
        price: product.price,
        productName: product.name,
        productImage: imageUrl,
      });
    }

    const cart = await buildCart(sessionId);
    res.status(201).json(cart);
  } catch (err) {
    req.log.error({ err }, "Error adding to cart");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.patch("/cart/items/:itemId", async (req, res) => {
  try {
    const params = UpdateCartItemParams.safeParse({ itemId: Number(req.params.itemId) });
    const body = UpdateCartItemBody.safeParse(req.body);
    if (!params.success || !body.success) {
      res.status(400).json({ error: "Invalid data" });
      return;
    }

    const [item] = await db
      .select()
      .from(cartItemsTable)
      .where(eq(cartItemsTable.id, params.data.itemId));

    if (!item) {
      res.status(404).json({ error: "Cart item not found" });
      return;
    }

    if (body.data.quantity <= 0) {
      await db.delete(cartItemsTable).where(eq(cartItemsTable.id, item.id));
    } else {
      await db
        .update(cartItemsTable)
        .set({ quantity: body.data.quantity })
        .where(eq(cartItemsTable.id, item.id));
    }

    const cart = await buildCart(item.sessionId);
    res.json(cart);
  } catch (err) {
    req.log.error({ err }, "Error updating cart item");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.delete("/cart/items/:itemId", async (req, res) => {
  try {
    const params = RemoveCartItemParams.safeParse({ itemId: Number(req.params.itemId) });
    if (!params.success) {
      res.status(400).json({ error: "Invalid item ID" });
      return;
    }

    const [item] = await db
      .select()
      .from(cartItemsTable)
      .where(eq(cartItemsTable.id, params.data.itemId));

    if (!item) {
      res.status(404).json({ error: "Cart item not found" });
      return;
    }

    await db.delete(cartItemsTable).where(eq(cartItemsTable.id, item.id));
    const cart = await buildCart(item.sessionId);
    res.json(cart);
  } catch (err) {
    req.log.error({ err }, "Error removing cart item");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
