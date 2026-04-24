document.addEventListener("DOMContentLoaded", () => {
  const sections = {
    home: document.getElementById("home"),
    destinations: document.getElementById("destinations"),
    services: document.getElementById("services"),
    contact: document.getElementById("contact")
  };

  const navLinks = {
    home: document.getElementById("home-link"),
    destinations: document.getElementById("destinations-link"),
    services: document.getElementById("services-link"),
    contact: document.getElementById("contact-link")
  };

  const showSection = (name) => {
    Object.values(sections).forEach(s => {
      s.classList.remove("active");
      void s.offsetWidth; // reset CSS animation
      s.classList.add("fade-in");
    });
    sections[name].classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  Object.keys(navLinks).forEach(key => {
    navLinks[key].addEventListener("click", (e) => {
      e.preventDefault();
      showSection(key);
    });
  });

  // Search Function
  document.getElementById("searchBtn").addEventListener("click", () => {
    const query = document.getElementById("searchInput").value.toLowerCase();
    if (!query) return alert("Please type a destination name!");
    showSection("destinations");
    const cards = document.querySelectorAll(".destination-card");
    let found = false;
    cards.forEach(card => {
      const city = card.querySelector("h3").textContent.toLowerCase();
      if (city.includes(query)) {
        card.scrollIntoView({ behavior: "smooth", block: "center" });
        card.style.border = "2px solid #004aad";
        found = true;
      } else card.style.border = "none";
    });
    if (!found) alert(`No destination found for "${query}"`);
  });

  // Contact Form
  document.getElementById("contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;
    window.location.href = `mailto:your-email@example.com?subject=Feedback from ${name}&body=${message} (${email})`;
  });

  // LIVE WAVE FOOTER
  const canvas = document.getElementById("waveCanvas");
  const ctx = canvas.getContext("2d");
  let wave = { y: 80, length: 0.02, amplitude: 15, frequency: 0.03 };
  let increment = wave.frequency;

  function animateWave() {
    canvas.width = window.innerWidth;
    canvas.height = 160;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.beginPath();
    ctx.moveTo(0, canvas.height / 2);

    for (let x = 0; x < canvas.width; x++) {
      ctx.lineTo(x, wave.y + Math.sin(x * wave.length + increment) * wave.amplitude);
    }

    ctx.lineTo(canvas.width, canvas.height);
    ctx.lineTo(0, canvas.height);
    ctx.closePath();
    ctx.fillStyle = "#001f4d";
    ctx.fill();

    increment += wave.frequency;
    requestAnimationFrame(animateWave);
  }

  animateWave();
});
