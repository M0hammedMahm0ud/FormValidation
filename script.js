let form = document.querySelector("form");
let inputName = document.getElementById("name");
let inputEmail = document.getElementById("Email");
let inputBirthDate = document.getElementById("BD");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  console.log(inputName.value == "");
  console.log(inputEmail.value == "");
  console.log(inputBirthDate.value == "");

  if (
    inputName.value == "" &&
    inputEmail.value == "" &&
    inputBirthDate.value == ""
  ) {
    Swal.fire({
      title: " Form Validation",
      text: "Values is empty try again",
      icon: "error",
      confirmButtonText: "canel",
    });
  } else if (
    vaildateName(inputName.value) &&
    vaildateEmail(inputEmail.value) &&
    vaildateBD(inputBirthDate.value)
  ) {
    Swal.fire({
      title: "Are you sure?",
      text: "YOUR DATA IS VALID WE WILL SUBMIT IT!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, Submit it!",
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.fire({
          title: "Done!",
          text: "Your data has been submitted.",
          icon: "success",
        });
      }
    });
  } else if (!vaildateName(inputName.value)) {
    Swal.fire({
      title: " Form Validation",
      text: "Check Your Name (Must start with Capital letter)",
      icon: "error",
      confirmButtonText: "canel",
    });
  } else if (!vaildateEmail(inputEmail.value)) {
    Swal.fire({
      title: " Form Validation",
      text: "Check Your Email Ex (moseleeeem12@gmail.com)",
      icon: "error",
      confirmButtonText: "canel",
    });
  } else if (!vaildateBD(inputBirthDate.value)) {
    Swal.fire({
      title: " Form Validation",
      text: "Check Your Birth Date Ex (01/01/2000)",
      icon: "error",
      confirmButtonText: "canel",
    });
  }
});
function vaildateName(name) {
  let regexName = /^[A-Z][A-Za-z]{5,9}/;
  return regexName.test(name);
}
function vaildateEmail(Email) {
  let regexEmail = /^[a-z0-9]{5,20}@(gmail.com)$/;
  return regexEmail.test(Email);
}
function vaildateBD(BD) {
  let birthRegex = /^\d{2}\/\d{2}\/\d{4}$/;
  return birthRegex.test(BD);
}
