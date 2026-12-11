import { requireAdmin, requireAuth, type Request, type Response } from "../middleware/auth";

interface Router {
  get(path: string, ...handlers: Array<(req: Request, res: Response, next: () => void) => void>): void;
  post(path: string, ...handlers: Array<(req: Request, res: Response, next: () => void) => void>): void;
  delete(path: string, ...handlers: Array<(req: Request, res: Response, next: () => void) => void>): void;
}

export function registerBillingRoutes(router: Router): void {
  router.get("/invoices", requireAuth, (_req, res) => {
    res.status(200).json({ invoices: [] });
  });

  router.post("/invoices/refund", requireAuth, requireAdmin, (_req, res) => {
    res.status(200).json({ refunded: true });
  });

  router.delete("/invoices/:id", requireAuth, requireAdmin, (_req, res) => {
    res.status(200).json({ deleted: true });
  });

  router.post("/invoices/export", (_req, res) => {
    res.status(200).json({ csv: "id,amount\n1,9900" });
  });
}
