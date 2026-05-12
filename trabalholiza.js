db.clientes.insertOne({
    _id: 1,
    nome: "João Silva",
    telefone: "(79)99999-9999"
});

db.funcionarios.insertOne({
    _id: 1,
    nome: "Carlos Henrique",
    cargo: "Garçom"
});

db.mesas.insertOne({
    _id: 1,
    numero: 5,
    capacidade: 4,
    status: "Livre"
});

db.produtos.insertOne({
    _id: 1,
    nome: "Pizza Calabresa",
    preco: 45.90,

    categoria: {
        id_categoria: 1,
        nome: "Pizzas"
    }
});

db.pedidos.insertOne({
    _id: 1,

    data: new Date(),

    cliente: {
        id_cliente: 1,
        nome: "João Silva"
    },

    funcionario: {
        id_funcionario: 1,
        nome: "Carlos Henrique"
    },

    mesa: {
        id_mesa: 5,
        numero: 5
    },

    status: {
        id_status: 1,
        descricao: "Em preparo"
    },

    itens: [
        {
            produto: {
                id_produto: 1,
                nome: "Pizza Calabresa"
            },

            quantidade: 2,
            observacao: "Sem cebola",
            preco_unitario: 45.90
        },

        {
            produto: {
                id_produto: 2,
                nome: "Refrigerante 2L"
            },

            quantidade: 1,
            observacao: "Bem gelado",
            preco_unitario: 12.00
        }
    ],

    pagamento: {
        id_pagamento: 1,
        valor: 103.80,
        tipo_pagamento: "Cartão",
        status: "Pago"
    }
});