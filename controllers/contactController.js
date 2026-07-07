// In-memory store for contact messages (swap with a real DB in production)
const messages = [];

export const submitContact = (req, res) => {
  const { name, email, subject, message } = req.body;

  const errors = [];
  if (!name || name.trim().length < 2) {
    errors.push("Name must be at least 2 characters long.");
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email)) {
    errors.push("A valid email address is required.");
  }
  if (!message || message.trim().length < 10) {
    errors.push("Message must be at least 10 characters long.");
  }

  if (errors.length > 0) {
    return res.status(400).json({ success: false, errors });
  }

  const newMessage = {
    id: messages.length + 1,
    name: name.trim(),
    email: email.trim(),
    subject: subject ? subject.trim() : "New portfolio inquiry",
    message: message.trim(),
    createdAt: new Date().toISOString(),
  };

  messages.push(newMessage);

  // In a real app you'd send an email (nodemailer) or persist to a database here.
  console.log("New contact message received:", newMessage);

  return res.status(201).json({
    success: true,
    message: "Thanks for reaching out! I'll get back to you soon.",
    data: newMessage,
  });
};

export const getMessages = (req, res) => {
  res.status(200).json({ success: true, count: messages.length, data: messages });
};
