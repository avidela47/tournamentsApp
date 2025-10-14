import request from "supertest";
import app from "../server.js";
describe("Auth API", () => {
  it("/ping responde correctamente", async () => {
    const res = await request(app).get("/ping");
    expect(res.statusCode).toBe(200);
    expect(res.text).toBe("API funcionando 🚀");
  });
});
