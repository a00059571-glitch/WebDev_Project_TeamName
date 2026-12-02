function validateForm() {
 event.preventDefault();   // Stop page reload
  let x = document.getElementById("firstname").value;
  let y = document.getElementById("email").value;
  let a = document.getElementById("tel").value;
  let z = document.getElementById("message").value;

  if (x === "") {
    alert("Name required");
  }

  if (y === "") {
    alert("Email required");
  }

  if (a === "") {
    alert("Phone number required");
  }

  if (z === "") {
    alert("Message required");
  }
  
  else{
    // validating email format using a simple regular expression
    let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert("Please enter a valid email address");
    }
  }
}