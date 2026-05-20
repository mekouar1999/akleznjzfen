const intputpassword = document.getElementById("inputpassword");

const oeil = document.getElementById("oeil");

oeil.addEventListener("click", function () {
  if (intputpassword.type === "password") {
    intputpassword.type = "text";
  } else {
    intputpassword.type = "password";
  }
}
);


const seconnecterbtn = document.getElementById("seconnecterbtn");

seconnecterbtn.addEventListener("click", function () {
  const email = document.getElementById("inputemail").value;
  const password = document.getElementById("inputpassword").value;

  if (email === "   " || password === "   ") {
    alert("Veuillez remplir tous les champs.");
  } else if (email === "   ") {
    alert("Veuillez entrer votre adresse e-mail.");
  } else if (password === "   ") {
    alert("Veuillez entrer votre mot de passe.");
  } else {
    alert("Connexion réussie !"+ "\nEmail: " + email + "\nMot de passe: " + password);
  }
}
);