function validateForm() {
 event.preventDefault();   // Stop page reload
  let x = document.forms["myForm"]["firstname"].value;

  if (x === "") {
    alert("Name must be filled out");
    return;
  }

  console.log(x);
}