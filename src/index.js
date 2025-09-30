// src/index.js
import { Router } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const router = Router();

// 1. Criar um novo Usuário (Create)
router.post("/user", async (req, res) => {
  try {
    const { name, email } = req.body;
    const user = await prisma.user.create({
      data: { name, email },
    });
    res.json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro ao criar usuário." });
  }
});

// 2. Listar todos os Usuários (Read)
router.get("/user", async (req, res) => {
  const users = await prisma.user.findMany();
  res.json(users);
});

// 3. Obter um Usuário por ID (Read One)
router.get("/user/:id", async (req, res) => {
  const { id } = req.params;
  const user = await prisma.user.findUnique({
    where: { id: Number(id) },
  });
  if (user) {
    res.json(user);
  } else {
    res.status(404).json({ error: "Usuário não encontrado." });
  }
});

// 4. Atualizar um Usuário (Update)
router.put("/user/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email } = req.body;
    const user = await prisma.user.update({
      where: { id: Number(id) },
      data: { name, email },
    });
    res.json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro ao atualizar usuário." });
  }
});

// 5. Excluir um Usuário (Delete)
router.delete("/user/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const user = await prisma.user.delete({
      where: { id: Number(id) },
    });
    res.json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro ao excluir usuário." });
  }
});

export default router;
