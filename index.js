const formulario = {
  cep: document.getElementById("cep"),
  endereco: document.getElementById("endereco"),
  bairro: document.getElementById("bairro"),
  cidade: document.getElementById("cidade"),
  estado: document.getElementById("estado"),
};

async function buscarCEP(cep) {
  const url = `https://cdn.apicep.com/file/apicep/${cep}.json`;

  const urlResponse = (await fetch(url)).json();

  let resposta = { ...(await urlResponse) };

  console.log(resposta);

  preencherCampos(resposta.address, resposta.district, resposta.city, resposta.state);
}

formulario.cep.addEventListener("change", () => {
  let novoCEP = String(formulario.cep.value);

  if (novoCEP.includes("-")) {
    buscarCEP(novoCEP);
  } else {
    novoCEP = novoCEP.slice(0, 5) + "-" + novoCEP.slice(5, 9);
    console.log(novoCEP);
    buscarCEP(novoCEP);
  }
});

function preencherCampos(endereco, bairro, cidade, estado) {
  formulario.endereco.value = endereco;
  formulario.bairro.value = bairro;
  formulario.cidade.value = cidade;
  formulario.estado.value = estado;
}
