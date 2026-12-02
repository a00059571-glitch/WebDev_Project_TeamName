function validateForm() {
 event.preventDefault();   // Stop page reload
  let x = document.getElementById("firstname").value;
  let y = document.getElementById("email").value;
  let a = document.getElementById("tel").value;
  let z = document.getElementById("message").value;

  if (x === "") {
    alert("Name required");
    return;
  }

  if (y === "") {
    alert("Email required");
    return;
  }

  if (a === "") {
    alert("Phone number required");
    return;
  }

  if (z === "") {
    alert("Message required");
    return;
  }
  console.log(x);
}