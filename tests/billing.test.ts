import { describe, expect, it } from "bun:test";
import { requireAdmin, type Request, type Response } from "../src/middleware/auth";

function createResponse() {
  let statusCode = 200;
  let payload: unknown = null;
  const res: Response = {
    status(code: number) {
      statusCode = code;
      return {
        json(body: unknown) {
          payload = body;
        },
      };
    },
  };
  return {
    res,
    get statusCode() {
      return statusCode;
    },
    get payload() {
      return payload;
    },
  };
}

describe("billing admin authorization", () => {
  it("rejects non-admin users with 403", () => {
    const req: Request = {
      headers: { authorization: "Bearer valid-token" },
      user: { id: "u_1", role: "member" },
    };
    const mock = createResponse();
    let calledNext = false;

    requireAdmin(req, mock.res, () => {
      calledNext = true;
    });

    expect(calledNext).toBe(false);
    expect(mock.statusCode).toBe(403);
    expect(mock.payload).toEqual({ error: "forbidden" });
  });
});
