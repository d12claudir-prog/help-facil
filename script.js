let profissionais = JSON.parse(localStorage.getItem("profissionais")) || [];

function cadastrar() {
  let nome = document.getElementById("nomeProf").value;
  let servico = document.getElementById("servicoProf").value;
  let telefone = document.getElementById("telefoneProf").value;

  if(nome === "" || servico === "" || telefone === "") {
    alert("Preencha todos os campos");
    return;
  }

  let novo = { nome, servico, telefone };

  profissionais.push(novo);

  localStorage.setItem("profissionais", JSON.stringify(profissionais));

  mostrar();

  alert("Cadastrado com sucesso!");
}

function mostrar() {
  let lista = document.getElementById("lista");
  lista.innerHTML = "";

  profissionais.forEach((p) => {
    lista.innerHTML += `
      <div class="card">
        <h3>${p.nome}</h3>
        <p>${p.servico}</p>
        <button onclick="chamar('${p.telefone}')">Chamar</button>
      </div>
    `;
  });
}

function chamar(telefone) {
  let url = `https://wa.me/${telefone}`;
  window.open(url, "_blank");
}

mostrar();