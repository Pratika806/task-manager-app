const request = require("supertest");
const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.send("API is running...");
});

describe("Basic API Test", () => {
  it("should return API running", async () => {
    const res = await request(app).get("/");
    expect(res.statusCode).toBe(200);
    expect(res.text).toBe("API is running...");
  });
});