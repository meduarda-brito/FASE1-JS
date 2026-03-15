//Para formatação do preço (R$)


const form = document.querySelector("#form");
const nameInput = document.querySelector("#name");
const marcaInput = document.querySelector("#marca");
const linhaInput = document.querySelector("#linha");
const codigoInput = document.querySelector("#codigo");
const precoInput = document.querySelector("#preco");
const estoqueInput = document.querySelector("#estoque");
const pesoInput = document.querySelector("#peso");
const fabricacaoInput = document.querySelector("#fabricacao");
const vencimentoInput = document.querySelector("#vencimento");
const CategoriasSelect = document.querySelector("#categorias");
const veganoSelect = document.querySelector("#vegano");
const messageTextarea = document.querySelector("#descricao");

//evita que a página dê refresh no form.
form.addEventListener("submit", (event) => {
    event.preventDefault();
    //valida nome do produto
    if(nameInput.value === ""){
        alert("Por favor, preencha o nome do produto");
        return;
    }

    //valida marca
    else if(marcaInput.value === ""){
        alert("Por favor, preencha a marca do produto");
        return;
    }

    //valida linha
    else if(linhaInput.value === ""){
        alert("Por favor, preencha a linha do produto");
        return;
    }

    //valida código
    else if(codigoInput.value === ""){
        alert("Por favor, preencha o código do produto");
        return;
    }

    //valida preço
    else if(precoInput.value === ""){
        alert("Por favor, informe o preço do produto");
        return;
    }

    //valida estoque
    else if(estoqueInput.value === ""){
        alert("Por favor, informe a quantidade em estoque");
        return;
    }

    //valida peso
    else if(pesoInput.value === ""){
        alert("Por favor, informe o peso ou volume do produto");
        return;
    }

    //valida data de fabricação
    else if(fabricacaoInput.value === ""){
        alert("Por favor, informe a data de fabricação");
        return;
    }

    //valida data de vencimento
    else if(vencimentoInput.value === ""){
        alert("Por favor, informe a data de vencimento");
        return;
    }

    //valida categoria
    else if(CategoriasSelect.value === ""){
        alert("Por favor, selecione uma categoria");
        return;
    }

    //valida se é vegano
    else if(veganoSelect.value === ""){
        alert("Por favor, informe se o produto é vegano");
        return;
    }

    //valida descrição/mensagem
    else if(messageTextarea.value === ""){
        alert("Por favor, preencha a descrição do produto");
        return;
    }
    else{
        alert("Produto Cadastrado com Sucesso!");
    }
    form.submit();
});


