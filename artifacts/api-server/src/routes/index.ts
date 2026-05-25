import { Router, type IRouter } from "express";
import healthRouter from "./health";
import productsRouter from "./products";
import categoriesRouter from "./categories";
import heroSlidesRouter from "./hero-slides";
import cartRouter from "./cart";
import ordersRouter from "./orders";
import customRequestsRouter from "./custom-requests";
import newsletterRouter from "./newsletter";

const router: IRouter = Router();

router.use(healthRouter);
router.use(productsRouter);
router.use(categoriesRouter);
router.use(heroSlidesRouter);
router.use(cartRouter);
router.use(ordersRouter);
router.use(customRequestsRouter);
router.use(newsletterRouter);

export default router;
