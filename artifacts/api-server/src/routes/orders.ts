import { Router } from "express";
import { db } from "@workspace/db";
import { ordersTable, cartItemsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { CreateOrderBody, GetOrderParams } from "@workspace/api-zod";
import type { OrderItemData } from "@workspace/db";

const router = Router();

router.post("/orders", async (req, res) => {
  try {
    const body = CreateOrderBody.safeParse(req.body);
    if (!body.success) {
      res.status(400).json({ error: "Invalid order data" });
      return;
    }
    const { sessionId, customerName, customerEmail, shippingAddress, phone } = body.data;

    const cartItems = await db
      .select()
      .from(cartItemsTable)
      .where(eq(cartItemsTable.sessionId, sessionId));

    if (cartItems.length === 0) {
      res.status(400).json({ error: "Cart is empty" });
      return;
    }

    const total = cartItems.reduce(
      (sum, item) => sum + Number(item.price) * item.quantity,
      0
    );

    const orderItems: OrderItemData[] = cartItems.map((item) => ({
      productId: item.productId,
      productName: item.productName,
      quantity: item.quantity,
      price: Number(item.price),
    }));

    const [order] = await db
      .insert(ordersTable)
      .values({
        sessionId,
        status: "confirmed",
        total: String(total),
        customerName,
        customerEmail,
        shippingAddress,
        phone: phone ?? null,
        items: orderItems,
      })
      .returning();

    await db
      .delete(cartItemsTable)
      .where(eq(cartItemsTable.sessionId, sessionId));

    const responseOrder = {
      ...order,
      total: Number(order.total),
      items: order.items.map((item: OrderItemData, idx: number) => ({
        id: idx + 1,
        productId: item.productId,
        productName: item.productName,
        quantity: item.quantity,
        price: item.price,
      })),
      createdAt: order.createdAt.toISOString(),
    };

    res.status(201).json(responseOrder);
  } catch (err) {
    req.log.error({ err }, "Error creating order");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/orders/:id", async (req, res) => {
  try {
    const params = GetOrderParams.safeParse({ id: Number(req.params.id) });
    if (!params.success) {
      res.status(400).json({ error: "Invalid order ID" });
      return;
    }

    const [order] = await db
      .select()
      .from(ordersTable)
      .where(eq(ordersTable.id, params.data.id));

    if (!order) {
      res.status(404).json({ error: "Order not found" });
      return;
    }

    const responseOrder = {
      ...order,
      total: Number(order.total),
      items: order.items.map((item: OrderItemData, idx: number) => ({
        id: idx + 1,
        productId: item.productId,
        productName: item.productName,
        quantity: item.quantity,
        price: item.price,
      })),
      createdAt: order.createdAt.toISOString(),
    };

    res.json(responseOrder);
  } catch (err) {
    req.log.error({ err }, "Error fetching order");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
