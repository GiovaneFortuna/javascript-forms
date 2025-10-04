const nome = document.querySelector("#nome");
const email = document.querySelector("#email");
const submitButton = document.querySelector("#submit-button");
const items = document.querySelector(".items");
const msg = document.querySelector(".msg");


submitButton.addEventListener("click", function(e){
  e.preventDefault();
  
  const nomeValue = nome.value;
  const emailValue = email.value;
  
  if(nomeValue === "" || emailValue === ""){
    msg.textContent = "Por favor preencha os campos";
    return;
  }
  
  const li = document.createElement("li");
  li.classList = "item";
  li.textContent = `Nome: ${nomeValue} Email: ${emailValue}`
  
 
  items.appendChild(li);
  
  
})
