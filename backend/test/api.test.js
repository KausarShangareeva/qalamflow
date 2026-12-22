process.env.JWT_SECRET = "test-secret";
const { test, mock, beforeEach } = require("node:test");
const assert = require("node:assert/strict");
const jwt = require("jsonwebtoken");
const request = require("supertest");
const app = require("../app");
const Feedback = require("../models/Feedback");
const Plan = require("../models/Plan");
const User = require("../models/User");
const { escapeHtml } = require("../utils/text");

const bearer = (id) => `Bearer ${jwt.sign({ id }, process.env.JWT_SECRET)}`;
const roleOf = (role) => () => ({ select: async () => ({ role }) });

const review = (userId) => ({
  _id: "r1",
  userId,
  name: "Aisha",
  rating: 5,
  message: "Good",
  save: mock.fn(async () => {}),
  deleteOne: mock.fn(async () => {}),
});

beforeEach(() => mock.restoreAll());

test("the API answers", async () => {
  const res = await request(app).get("/");
  assert.equal(res.status, 200);
});

test("a visitor cannot delete or edit a review", async () => {
  assert.equal((await request(app).delete("/api/feedback/r1")).status, 401);
  assert.equal((await request(app).patch("/api/feedback/r1").send({ message: "x", rating: 1 })).status, 401);
});

test("a user cannot delete a review of another person", async () => {
  const entry = review("owner");
  mock.method(Feedback, "findById", async () => entry);
  mock.method(User, "findById", roleOf("user"));
  const res = await request(app).delete("/api/feedback/r1").set("Authorization", bearer("stranger"));
  assert.equal(res.status, 403);
  assert.equal(entry.deleteOne.mock.callCount(), 0);
});

test("the author can edit and an admin can delete", async () => {
  const entry = review("owner");
  mock.method(Feedback, "findById", async () => entry);
  mock.method(User, "findById", roleOf("admin"));
  const edit = await request(app)
    .patch("/api/feedback/r1")
    .set("Authorization", bearer("owner"))
    .send({ message: " Better ", rating: 4 });
  assert.equal(edit.status, 200);
  assert.equal(edit.body.message, "Better");
  const del = await request(app).delete("/api/feedback/r1").set("Authorization", bearer("boss"));
  assert.equal(del.status, 200);
  assert.equal(entry.deleteOne.mock.callCount(), 1);
});

test("a review needs a rating from 1 to 5", async () => {
  const res = await request(app).post("/api/feedback").send({ name: "A", message: "Hi", rating: 9 });
  assert.equal(res.status, 400);
});

test("login refuses an object in place of an email", async () => {
  const find = mock.method(User, "findOne", async () => null);
  const res = await request(app).post("/api/auth/login").send({ email: { $gt: "" }, password: "x" });
  assert.equal(res.status, 400);
  assert.equal(find.mock.callCount(), 0);
});

test("/auth/me returns the user id and no password", async () => {
  mock.method(User, "findById", async () => ({ _id: "u1", name: "K", email: "k@k.se", role: "user", password: "hash" }));
  const res = await request(app).get("/api/auth/me").set("Authorization", bearer("u1"));
  assert.equal(res.body.id, "u1");
  assert.equal(res.body.password, undefined);
});

test("plans need a sign-in and stop at 50", async () => {
  assert.equal((await request(app).get("/api/plans")).status, 401);
  mock.method(Plan, "countDocuments", async () => 50);
  const res = await request(app).post("/api/plans").set("Authorization", bearer("u1")).send({ id: "p" });
  assert.equal(res.status, 403);
});

test("the AI planner needs a sign-in", async () => {
  assert.equal((await request(app).post("/api/ai/chat").send({ messages: [] })).status, 401);
});

test("escapeHtml makes user text safe", () => {
  assert.equal(escapeHtml('<b a="1">&'), "&lt;b a=&quot;1&quot;&gt;&amp;");
});
