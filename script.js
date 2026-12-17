// Mobile navigation
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");

if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.textContent = isOpen ? "×" : "☰";
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.textContent = "☰";
    });
  });
}

// Booking: email the studio, then open a pre-filled SMS for the owner.
const bookingForm = document.querySelector("#booking-form");
if (bookingForm) {
  bookingForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!bookingForm.reportValidity()) return;

    const data = new FormData(bookingForm);
    const details = [
      "New Grand Pictures appointment request",
      `Name: ${data.get("name")}`,
      `Customer phone: ${data.get("phone")}`,
      `Service: ${data.get("service")}`,
      `Preferred date: ${data.get("date") || "Not specified"}`,
      `Message: ${data.get("message") || "No additional details"}`
    ].join("\n");
    const status = document.querySelector("#booking-status");
    const submitButton = bookingForm.querySelector('button[type="submit"]');
    submitButton.disabled = true;
    submitButton.textContent = "Sending request…";
    if (status) status.textContent = "Sending your booking request to Grand Pictures…";

    try {
      const response = await fetch("https://formsubmit.co/ajax/grandpictures93@gmail.com", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          phone: data.get("phone"),
          service: data.get("service"),
          preferred_date: data.get("date") || "Not specified",
          message: data.get("message") || "No additional details",
          _subject: "New Grand Pictures Appointment Request",
          _template: "table"
        })
      });
      const result = await response.json();
      if (!response.ok || result.success === "false" || result.success === false) {
        throw new Error(result.message || "Email service could not accept the request.");
      }
      if (status) status.textContent = "Booking request emailed successfully. Opening your SMS app so you can also send a copy to 0993624171…";
      bookingForm.reset();
      window.location.href = `sms:0993624171?body=${encodeURIComponent(details)}`;
    } catch (error) {
      console.error("Booking email error:", error);
      if (status) status.textContent = "We couldn't send the email right now. Please email grandpictures93@gmail.com or call 0993624171 directly.";
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = "Send Booking Request ↗";
    }
  });
}

// Current year in footer
document.querySelectorAll("[data-year]").forEach(el => {
  el.textContent = new Date().getFullYear();
});
