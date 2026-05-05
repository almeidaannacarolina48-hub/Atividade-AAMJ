class PedidoDTO {
  constructor(cliente, telefone, sabor, bebida, preco) {
    this.cliente = cliente;
    this.telefone = telefone; 
    this.sabor = sabor;
    this.bebida = bebida;
    this.preco = preco;
  }

  validar() {
    if (!this.cliente) throw new Error("Nome obrigatório");
    if (!this.telefone) throw new Error("Telefone obrigatório");
    if (!this.sabor) throw new Error("Doce obrigatório");
    if (!this.bebida) throw new Error("Bebida obrigatória");
    if (isNaN(this.preco) || this.preco <= 0) throw new Error("Preço inválido");
    return true;
  }
}

let pedidos = [];

const precos = {
  "Brigadeiro": 10,
  "Bolo de Cenoura": 25,
  "Bolo de Laranja": 25,
  "Palha Italiana": 12,
  "Copo da Felicidade": 35,
  "Água": 4,
  "Coca-cola": 8,
  "Sprite": 8
};

document.getElementById("sabor").addEventListener("change", function () {
  document.getElementById("preco").value = precos[this.value] || "";
});

function adicionarPedido() {
  try {
    const cliente = document.getElementById("cliente").value;
    const telefone = document.getElementById("telefone").value;
    const sabor = document.getElementById("sabor").value;
    const bebida = document.getElementById("bebida").value;

   
    const precoDoce = precos[sabor] || 0;
    const precoBebida = precos[bebida] || 0;
    const precoTotal = precoDoce + precoBebida;

    const pedido = new PedidoDTO(cliente, telefone, sabor, bebida, precoTotal);
    pedido.validar();

    pedidos.push(pedido);

    atualizarLista();

    document.getElementById("cliente").value = "";
    document.getElementById("telefone").value = "";
    document.getElementById("sabor").value = "";
    document.getElementById("bebida").value = "";
    document.getElementById("preco").value = "";

  } catch (erro) {
    alert(erro.message);
  }
}

function atualizarLista() {
  const lista = document.getElementById("listaPedidos");
  lista.innerHTML = "";

  pedidos.forEach((p) => {
    const li = document.createElement("li");

    li.innerHTML = `
      Cliente: ${p.cliente} <br>
      Telefone: ${p.telefone} <br>
      Bebida: ${p.bebida} <br>
      Doce: ${p.sabor} <br>
      Preço: R$ ${p.preco.toFixed(2)}
      <hr>
    `;

    lista.appendChild(li);
  });

  const total = pedidos.reduce((soma, p) => soma + p.preco, 0);
  document.getElementById("totalPedidos").innerText =
    "Total: R$ " + total.toFixed(2);
}