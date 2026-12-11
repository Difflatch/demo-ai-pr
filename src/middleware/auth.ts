export interface Request {
  headers: Record<string, string | undefined>;
  user?: { id: string; role: "member" | "admin" };
}

export interface Response {
  status(code: number): { json(body: unknown): void };
}

export type NextFunction = () => void;

export function requireAuth(req: Request, res: Response, next: NextFunction): void {
  const token = req.headers["authorization"];
  if (!token || !token.startsWith("Bearer ")) {
    res.status(401).json({ error: "unauthorized" });
    return;
  }
  next();
}

export function requireAdmin(req: Request, res: Response, next: NextFunction): void {
  if (!req.user) {
    res.status(401).json({ error: "unauthorized" });
    return;
  }
  if (req.user.role !== "admin") {
    res.status(403).json({ error: "forbidden" });
    return;
  }
  next();
}
