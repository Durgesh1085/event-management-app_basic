document.getElementById("registrationForm").addEventListener("submit", async function (e) {
  e.preventDefault(); // Prevent form from refreshing

  const formData = new FormData(this);
  const fileInput = document.getElementById("screenshot");
  if (!fileInput.files.length) {
    e.preventDefault();
    alert("Please upload a screenshot.");
  }

  try {
    const response = await fetch("http://localhost:5000/register", {
      method: "POST",
      body: formData,
    });

    const result = await response.json();
    if (response.ok) {
      alert(result.message); // Show success message
      this.reset(); // Reset the form
    } else {
      alert("Registration failed!");
    }
  } catch (err) {
    console.error(err);
    alert("Error connecting to the server!");
  }
});



