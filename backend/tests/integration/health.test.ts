import request from 'supertest';
import {createApp} from '../../src/app';
import { describe, expect, it } from 'vitest';

describe(" GET /api/health",() => {
  it("should return 200 OK with health status", async () => {
    const app = createApp();
    const res = await request(app).get("/api/health");


    expect(res.status).toBe(200);
    expect(res.body.data.status).toBe("ok");
    expect(res.body.data.time).toBeDefined();
  });
});