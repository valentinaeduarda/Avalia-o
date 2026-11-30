const form = document.getElementById("form-pedido");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const cliente = document.getElementById("cliente").value.trim();
    const cpf = document.getElementById("cpf").value.trim();
    const produto = document.getElementById("produto").value.trim();
    const precoTexto = document.getElementById("preco").value.trim();
    const quantidade = Number(document.getElementById("quantidade").value);

    const erro = document.getElementById("erro");
    const resultado = document.getElementById("resultado");

    erro.textContent = "";
    resultado.innerHTML = "";

    if (!cliente || !cpf || !produto || !precoTexto) {
        erro.textContent = "Preencha todos os campos.";
        return;
    }

    if (cpf.length !== 14 || !cpf.includes("-")) {
        erro.textContent = "CPF inválido.";
        return;
    }

    if (quantidade <= 0 || !Number.isInteger(quantidade)) {
        erro.textContent = "A quantidade deve ser maior que zero.";
        return;
    }

    const preco = Number(
        precoTexto.replace("R$", "").trim().replace(/\./g, "").replace(",", ".")
    );

    if (isNaN(preco) || preco <= 0) {
        erro.textContent = "Preço inválido.";
        return;
    }

    const nomeCliente = cliente.toUpperCase();
    const subtotal = preco * quantidade;
    const desconto = quantidade >= 10 ? subtotal * 0.10 : 0;
    const frete = (subtotal - desconto) >= 200 ? 0 : 15;
    const total = subtotal - desconto + frete;

    function formatarReal(valor) {
        return valor.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });
    }

    const hoje = new Date();
    const vencimento = new Date();
    vencimento.setDate(vencimento.getDate() + 30);

    function formatarData(data) {
        return data.toLocaleDateString("pt-BR");
    }

    const textoFrete = frete === 0 ? "Grátis" : formatarReal(frete);

    resultado.innerHTML = `
        <h2>Resumo do Pedido</h2>
        <p><strong>Cliente:</strong> ${nomeCliente}</p>
        <p><strong>CPF:</strong> ${cpf}</p>
        <p><strong>Produto:</strong> ${produto}</p>
        <p><strong>Quantidade:</strong> ${quantidade}</p>
        <hr>
        <p><strong>Subtotal:</strong> ${formatarReal(subtotal)}</p>
        <p><strong>Desconto:</strong> ${formatarReal(desconto)}</p>
        <p><strong>Frete:</strong> ${textoFrete}</p>
        <h3>Total a pagar: ${formatarReal(total)}</h3>
        <hr>
        <p><strong>Emissão:</strong> ${formatarData(hoje)}</p>
        <p><strong>Vencimento:</strong> ${formatarData(vencimento)}</p>
    `;
});
