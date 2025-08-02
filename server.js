const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Read existing tickets or start fresh
const ticketsFile = path.join(__dirname, 'tickets.json');

function loadTickets() {
  if (!fs.existsSync(ticketsFile)) {
    fs.writeFileSync(ticketsFile, JSON.stringify([]));
  }
  return JSON.parse(fs.readFileSync(ticketsFile));
}

function saveTickets(tickets) {
  fs.writeFileSync(ticketsFile, JSON.stringify(tickets, null, 2));
}

// API to handle ticket submission
app.post('/submit-ticket', (req, res) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !subject || !message) {
    return res.status(400).json({ error: 'All fields are required.' });
  }

  const tickets = loadTickets();
  const newTicket = {
    id: tickets.length + 1,
    name,
    email,
    subject,
    message,
    status: "Pending",
    createdAt: new Date().toISOString()
  };

  tickets.push(newTicket);
  saveTickets(tickets);

  res.json({ success: true, ticketId: newTicket.id });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
