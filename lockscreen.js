document.addEventListener("DOMContentLoaded", () => {
  const correctPasscode = "101023"; // your 6-digit code
  let entered = "";

  const dots = document.querySelectorAll("#passcode-dots span");
  const buttons = document.querySelectorAll(".keypad button");

  // update the dots visually
  function updateDots() {
    dots.forEach((dot, i) => {
      dot.classList.toggle("filled", i < entered.length);
    });
  }

  // live clock + date
  function updateTime() {
    const mainTime = document.getElementById("main-time");
    const dateElem = document.getElementById("date");
    const now = new Date();

    let hours = now.getHours();
    const minutes = now.getMinutes().toString().padStart(2, "0");
    const ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12 || 12;

    mainTime.textContent = `${hours}:${minutes} ${ampm}`;
    dateElem.textContent = now.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
    });
  }

  setInterval(updateTime, 1000);
  updateTime();

  // keypad logic
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const value = btn.textContent.trim();

      if (value === "Delete") {
        entered = entered.slice(0, -1);
        updateDots();
        return;
      }

      if (entered.length < 6 && !isNaN(value)) {
        entered += value;
        updateDots();
      }

      if (entered.length === 6) {
        if (entered === correctPasscode) {
          document.body.classList.add("fade-out");

          // ✅ Redirect after short delay
          setTimeout(() => {
            window.location.href = "homescreen/homescreen.html";
          }, 800);
        } else {
          entered = "";
          dots.forEach((dot) => dot.classList.remove("filled"));
          alert("Incorrect passcode. Try again!");
        }
      }
    });
  });
});
