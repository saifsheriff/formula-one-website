  function checkStrength() {
      const pass = document.getElementById("newPass").value;
      const strengthBar = document.getElementById("strengthBar");

      const strongRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;
      const mediumRegex = /^(?=.*[a-zA-Z])(?=.*\d).{6,}$/;

      if (strongRegex.test(pass)) {
        strengthBar.style.backgroundColor = "green";
      } else if (mediumRegex.test(pass)) {
        strengthBar.style.backgroundColor = "orange";
      } else if (pass.length > 0) {
        strengthBar.style.backgroundColor = "red";
      } else {
        strengthBar.style.backgroundColor = "gray";
      }
    }

    function createAccount() {
      alert("Account created Successful.");
    }

function createAccount() {
  const username = document.getElementById("newUser").value;
  const password = document.getElementById("newPass").value;

  if (username && password) {
    localStorage.setItem("username", username);
    localStorage.setItem("password", password);

    alert("Account created successfully!");

  
    window.location.href = "homepage.html";
  } else {
    alert("Please enter a username and password.");
  }
}
