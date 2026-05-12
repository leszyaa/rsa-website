function scrollPage(){

  window.scrollTo({
    top:700,
    behavior:"smooth"
  });

}

const buttons =
document.querySelectorAll(".toggle-btn");

buttons.forEach(button => {

  button.addEventListener("click", () => {

    const content =
    button.nextElementSibling;

    if(content.style.display === "block"){

      content.style.display = "none";

    }

    else{

      content.style.display = "block";

    }

  });

});
function encryptRSA(){

  let m = parseInt(document.getElementById("inputNumber").value);

  if(isNaN(m)){
    document.getElementById("resultBox").innerHTML =
    "Bitte eine Zahl eingeben!";
    return;
  }

  // einfacher RSA Beispiel (wie in deiner Erklärung)
  let e = 3;
  let d = 7;
  let n = 33;

  // Verschlüsselung
  let c = Math.pow(m, e) % n;

  // Entschlüsselung
  let m2 = Math.pow(c, d) % n;

  document.getElementById("resultBox").innerHTML =
  "🔒 Verschlüsselt: " + c + "<br>" +
  "🔓 Entschlüsselt: " + m2;
}