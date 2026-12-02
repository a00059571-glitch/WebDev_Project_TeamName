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
  console.log(x);
}