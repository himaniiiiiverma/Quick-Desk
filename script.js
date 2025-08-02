// Make the assistant avatar draggable
const assistant = document.getElementById("assistant");

let isDragging = false;
let offsetX, offsetY;

assistant.addEventListener("mousedown", (e) => {
  isDragging = true;
  offsetX = e.clientX - assistant.getBoundingClientRect().left;
  offsetY = e.clientY - assistant.getBoundingClientRect().top;
  assistant.style.transition = "none";
});

document.addEventListener("mousemove", (e) => {
  if (isDragging) {
    assistant.style.left = `${e.clientX - offsetX}px`;
    assistant.style.top = `${e.clientY - offsetY}px`;
    assistant.style.right = "auto";
    assistant.style.bottom = "auto";
    assistant.style.position = "fixed";
  }
});

document.addEventListener("mouseup", () => {
  isDragging = false;
});

document.querySelector("form").addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.querySelector('input[placeholder="Your Name"]').value;
  const email = document.querySelector('input[placeholder="Your Email"]').value;
  const subject = document.querySelector('input[placeholder="Subject"]').value;
  const message = document.querySelector("textarea").value;

  const response = await fetch("/submit-ticket", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ name, email, subject, message }),
  });

  const result = await response.json();
  if (result.success) {
    alert(`Ticket submitted! Your ticket ID is #${result.ticketId}`);
    e.target.reset();
  } else {
    alert("Failed to submit ticket. Try again.");
  }
});


