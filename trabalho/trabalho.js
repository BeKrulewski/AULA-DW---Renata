
function myFunction() {
  var element = document.body;
  element.classList.toggle("escuro");
  localStorage.setItem("tema", element.classList.contains("escuro") ? "escuro" : "claro");
}
if (localStorage.getItem("tema") === "escuro") {
  document.body.classList.add("escuro");
}
document.getElementById("menu").innerHTML +=
  '<li><button class="btn-tema" onclick="myFunction()" title="Modo escuro" aria-label="Modo escuro">🌓</button></li>';
