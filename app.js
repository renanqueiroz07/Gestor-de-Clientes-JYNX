async function get() {
  
  let endpoint = "http://127.0.0.1:3000/users/get";
  let resp = await fetch(endpoint);
  let data = await resp.json();

  for (let i = 0; i < data.length; i++){
    let user = data[i];
    let row = `
      <tr>
        <td>${user.id}</td>
        <td>${user.first_name}</td>
        <td>${user.last_name}</td>
        <td>${user.age}</td>
        <td>${user.email}</td>
        <td>${user.cpf}</td>
        <td>
          <button class="btn-edit" onclick="atualizarUsuario(${user.id})">Editar</button>
          <button class="btn-danger" onclick="deletarUsuario(${user.id})">Excluir</button>
        </td>
      </tr>
    `
    let container = document.querySelector("#tbody");
    container.innerHTML += row
  }
  
}
get();

// POST
async function criarUsuario() {

  let endpoint = "http://127.0.0.1:3000/users/post";

  let nome = document.querySelector("#first_name").value
  let sobrenome = document.querySelector("#last_name").value
  let idade = document.querySelector("#age").value
  let email = document.querySelector("#email").value
  let senha = document.querySelector("#password").value
  let cpf = document.querySelector("#cpf").value

  let body = {
    "first_name": nome,
    "last_name": sobrenome,
    "age": idade,
    "email": email,
    "password": senha,
    "cpf": cpf
  }

  let resp = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  })

  window.location.reload()
  
}

// DELETE
async function deletarUsuario(id) {

  let endpoint = "http://127.0.0.1:3000/users/delete/" + id;

  let resp = await fetch(endpoint, {
    method: "DELETE"
  })

  window.location.reload();
  
}

// PUT
async function atualizarUsuario(id) {

  let endpoint = "http://127.0.0.1:3000/users/put/" + id;

  let nome = document.querySelector("#first_name").value
  let sobrenome = document.querySelector("#last_name").value
  let idade = document.querySelector("#age").value
  let email = document.querySelector("#email").value
  let senha = document.querySelector("#password").value
  let cpf = document.querySelector("#cpf").value

  let body = {
    "first_name": nome,
    "last_name": sobrenome,
    "age": idade,
    "email": email,
    "password": senha,
    "cpf": cpf
  }

  let resp = await fetch(endpoint, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  })

  window.location.reload();
  
}