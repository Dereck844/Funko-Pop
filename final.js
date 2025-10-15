
function changeLogin(element) {
    if (element.innerText === "Login") {
      element.innerText = "Logout";
    } else { 
      element.innerText = "Login";
    }
  }
  
  function removeButton(elemento) {
    elemento.remove();
  }


  function likeAlert(element) {
    alert("Has dado like");
  

    let count = parseInt(element.innerText) || 0;
    element.innerText = count + 1;
  }
  

  let boton = document.getElementById("miBoton");
  let contador = document.getElementById("contador");
  let Boton1 = document.getElementById("miBoton1");
  let contador1 = document.getElementById("contador1");
  let clics1 = 0;
  let clics2 = 0;

  boton.addEventListener("click", function() {
    clics1++;
    contador.textContent = clics1 + " likes";
  });
  Boton1.addEventListener("click", function() {
    clics2++;
    contador1.textContent = clics2 + " likes"; 
  });