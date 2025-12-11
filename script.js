// SCROLL 
const botao = document.getElementById('ofertas');
const b_right = document.querySelector('.R');
const b_left = document.querySelector('.L');

function rolarParaDireita() {
    botao.scrollLeft += 1200;
    
    b_right.style.display = 'none';
    b_left.style.display = 'block';
}

function rolarParaEsquerda() {
    botao.scrollLeft -= 1200;

    b_right.style.display = 'block';
    b_left.style.display = 'none';
}

// BARRA DE PESQUISA
const input_produto = document.getElementById("input_produto");
const sugestoes = document.getElementById("sugestoes");

const produtos = [
    "PlayStation 1",
    "PlayStation 2",
    "PlayStation 3",
    "PlayStation 4",
    "PlayStation 5",
    "Controle DualShock",
    "Controle DualSense",
    "Memory Card",
    "Xbox 360",
    'Xbox One S',
    'Xbox One X',
    'Xbox Series X',
    'Xbox Series S'
];

input_produto.addEventListener("input", () => {
    const query = input_produto.value.toLowerCase();
    sugestoes.innerHTML = "";

    if (query === "") {
        sugestoes.classList.add("hidden");
        return;
    }

    const resultados = produtos.filter(produto =>
        produto.toLowerCase().includes(query)
    );

    if (resultados.length === 0) {
        sugestoes.classList.add("hidden");
        return;
    }

    resultados.forEach(item => {
        const div = document.createElement("div");
        div.textContent = item;
        div.addEventListener("click", () => {
            input_produto.value = item;
            sugestoes.classList.add("hidden");
        });
        sugestoes.appendChild(div);
    });

      sugestoes.classList.remove("hidden");
});

// oculta sugestões ao clicar fora
document.addEventListener("click", (e) => {
    if (!e.target.closest(".search-box")) {
        sugestoes.classList.add("hidden");
    }
});

// DROPDOWN
display1 = false;
display2 = false;
display3 = false;
display4 = false;

const drop1 = document.getElementById('dropdown_conta').style;
const drop2 = document.querySelector('.notificacoes').style;
const drop3 = document.querySelector('.carrinho').style;
const drop4 = document.querySelector('.ajuda').style;

function drop_conta() {
    if (display1 == false) {
        display1 = true;
        drop1.display = 'block';

        drop2.display = 'none';
        drop3.display = 'none';
        drop4.display = 'none';

        display2 = false;
        display3 = false;
        display4 = false;
    } else if (display1 == true) {
        display1 = false;
        drop1.display = 'none';
    }
}

function drop_notif() {
    if (display2 == false) {
        display2 = true;
        drop2.display = 'block';

        drop1.display = 'none';
        drop3.display = 'none';
        drop4.display = 'none';

        display1 = false;
        display3 = false;
        display4 = false;
    } else if (display2 == true) {
        display2 = false;
        drop2.display = 'none';
    }
}

function drop_car() {
    if (display3 == false) {
        display3 = true;
        drop3.display = 'block';

        drop1.display = 'none';
        drop2.display = 'none';
        drop4.display = 'none';

        display1 = false;
        display2 = false;
        display4 = false;
    } else if (display3 == true) {
        display3 = false;
        drop3.display = 'none';
    }
}

function drop_ajuda() {
    if (display4 == false) {
        display4 = true;
        drop4.display = 'block';

        drop1.display = 'none';
        drop2.display = 'none';
        drop3.display = 'none';

        display1 = false;
        display2 = false;
        display3 = false;
    } else if (display4 == true) {
        display4 = false;
        drop4.display = 'none';
    }
}