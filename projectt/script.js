async function github() {

let users = await fetch ("https://api.github.com/users")
let jsonn = await  users.json()
let parentt = document.getElementById("parent")
for (let data of jsonn){

  let card = document.createElement("div")
  card.classList.add("card");

  let imag = document.createElement("img")
  imag.src=data.avatar_url;

  let name = document.createElement("p")
  name.textContent=data.login;

  let link = document.createElement("a")
  link.href=data.url;
  link.textContent="Visit Profile";

  card.append(imag,name,link);
  parentt.append(card);
}

// console.log(jsonn)
}
github()
