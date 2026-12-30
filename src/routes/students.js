const express = require("express");
const prisma = require("../prisma");
const authenticateToken = require("../middleware/auth");

const router = express.Router();
router.use(authenticateToken);

function validStudent(data, partial = false) {
  const required = ["name", "email", "age", "course"];
  if (!partial && required.some((field) => data[field] === undefined)) return false;
  if (data.name !== undefined && (typeof data.name !== "string" || !data.name.trim())) return false;
  if (data.email !== undefined && (typeof data.email !== "string" || !data.email.includes("@"))) return false;
  if (data.age !== undefined && (!Number.isInteger(Number(data.age)) || Number(data.age) < 1 || Number(data.age) > 100)) return false;
  if (data.course !== undefined && (typeof data.course !== "string" || !data.course.trim())) return false;
  return true;
}

router.post("/", async (req, res, next) => {
  try {
    if (!validStudent(req.body)) return res.status(400).json({ message: "Valid name, email, age and course are required" });
    const student = await prisma.student.create({
      data: {
        name: req.body.name.trim(),
        email: req.body.email.trim().toLowerCase(),
        age: Number(req.body.age),
        course: req.body.course.trim(),
        userId: req.user.userId
      }
    });
    res.status(201).json({ message: "Student created successfully", student });
  } catch (error) { next(error); }
});

router.get("/", async (req, res, next) => {
  try {
    const students = await prisma.student.findMany({
      where: { userId: req.user.userId },
      orderBy: { createdAt: "desc" }
    });
    res.json(students);
  } catch (error) { next(error); }
});

router.get("/:id", async (req, res, next) => {
  try {
    const student = await prisma.student.findFirst({
      where: { id: req.params.id, userId: req.user.userId }
    });
    if (!student) return res.status(404).json({ message: "Student not found" });
    res.json(student);
  } catch (error) { next(error); }
});

router.put("/:id", async (req, res, next) => {
  try {
    if (!validStudent(req.body, true) || Object.keys(req.body).length === 0) {
      return res.status(400).json({ message: "Provide valid student details to update" });
    }
    const existing = await prisma.student.findFirst({
      where: { id: req.params.id, userId: req.user.userId }
    });
    if (!existing) return res.status(404).json({ message: "Student not found" });

    const data = { ...req.body };
    if (data.name !== undefined) data.name = data.name.trim();
    if (data.email !== undefined) data.email = data.email.trim().toLowerCase();
    if (data.course !== undefined) data.course = data.course.trim();
    if (data.age !== undefined) data.age = Number(data.age);

    const student = await prisma.student.update({ where: { id: existing.id }, data });
    res.json({ message: "Student updated successfully", student });
  } catch (error) { next(error); }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const existing = await prisma.student.findFirst({
      where: { id: req.params.id, userId: req.user.userId }
    });
    if (!existing) return res.status(404).json({ message: "Student not found" });

    await prisma.student.delete({ where: { id: existing.id } });
    res.json({ message: "Student deleted successfully" });
  } catch (error) { next(error); }
});

module.exports = router;
