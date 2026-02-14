/* ================= REGISTER ================= */
const regFullname = document.getElementById("reg-fullname");
const regEmail = document.getElementById("reg-email");
const regPassword = document.getElementById("reg-password");
const regRole = document.getElementById("reg-role");
const regButton = document.getElementById("reg-button");

if (regButton) {
  regButton.addEventListener("click", async (e) => {
    e.preventDefault();

    const fullname = regFullname.value.trim();
    const email = regEmail.value.trim();
    const password = regPassword.value;
    const label = regRole.value; // student / teacher

    if (!fullname || !email || !password || !label) {
      alert("All fields are required");
      return;
    }

    try {
      // Call backend API for register + label
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullname,
          email,
          password,
          label,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Registration failed");
        return;
      }

      alert("Registered successfully as " + label);

 
    } catch (error) {
      console.error(error);
      alert(error.message || "Registration failed");
    }
  });
}
