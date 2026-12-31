const BUSINESS_EMAIL = "shananasha78@gmail.com";

    const menuBtn = document.getElementById("menuBtn");
    const navLinks = document.getElementById("navLinks");

    menuBtn.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });

    document.getElementById("year").textContent = new Date().getFullYear();

    document.getElementById("enquiryForm").addEventListener("submit", function(event) {
      event.preventDefault();
      if (!this.reportValidity()) return;

      const data = new FormData(this);
      const subject = `ZORVIX project enquiry - ${data.get("business")}`;
      const body = [
        "Hello ZORVIX Technologies, I have a project enquiry.", "",
        `Name: ${data.get("name")}`,
        `Business: ${data.get("business")}`,
        `Phone: ${data.get("phone")}`,
        `Email: ${data.get("email") || "Not provided"}`,
        `Service: ${data.get("service")}`,
        `Project details: ${data.get("details")}`
      ].join("\n");

      document.getElementById("formStatus").textContent = "Opening your email app. Review the enquiry and press Send.";
      window.location.href = `mailto:${BUSINESS_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });
