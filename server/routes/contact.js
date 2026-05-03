import express from "express";
import { readContacts, writeContacts } from "../db/init.js";

const router = express.Router();

router.post("/", (req, res) => {
  const { firstName, lastName, email, company, message } = req.body;

  if (!firstName || !lastName || !email || !message) {
    return res.status(400).json({ message: "Name, email, and project details are required" });
  }

  const contacts = readContacts();
  const contact = {
    id: Date.now().toString(),
    firstName,
    lastName,
    email,
    company: company || "",
    message,
    status: "new",
    createdAt: new Date().toISOString(),
  };

  contacts.push(contact);
  writeContacts(contacts);
  res.status(201).json({ message: "Message received", contact });
});

export default router;
