class VooSeguro {
    // 1. Atributos privados (Segurança da Caixa-Preta)
    #codigo;
    #combustivel;
    #posicaoVisual; // Nova variável para controlar o movimento

    constructor(codigoPassado) {
        this.#codigo = codigoPassado;
        this.#combustivel = 100; // Começa cheio
        this.#posicaoVisual = 50; // Posição 'left' inicial em pixels
    }

    // GETTERS
    get lerCombustivel() {
        return `Combustível ${this.#codigo}: ${this.#combustivel}%`;
    }

    get lerPosicao() {
        return this.#posicaoVisual;
    }

    // SETTER Seguro para Abastecer
    set abastecer(quantidade) {
        if (quantidade < 0) {
            console.warn("Segurança: Bloqueada tentativa de roubo de combustível.");
        } else if (this.#combustivel + quantidade > 100) {
            this.#combustivel = 100; // Enche até o limite
            console.log("Tanque cheio (100%).");
        } else {
            this.#combustivel += quantidade;
            console.log(`Abastecido. Novo nível: ${this.#combustivel}%`);
        }
    }

    // Método Seguro para Gastar (Voar)
    gastar(quantidade) {
        if (this.#combustivel - quantidade < 0) {
            alert("❌ ERRO CRÍTICO: Combustível insuficiente para decolar ou manter voo!");
            return false; // Retorna falso para avisar que a ação falhou
        } else {
            this.#combustivel -= quantidade;
            
            // Move o avião para a direita (aumenta o 'left')
            this.#posicaoVisual += 40; 
            
            // Se o avião sair da tela, resgata ele de volta no início
            if (this.#posicaoVisual > 400) {
                this.#posicaoVisual = -50; // Reaparece na esquerda
            }

            console.log(`Voo em progresso. Combustível: ${this.#combustivel}%`);
            return true; // Ação concluída com sucesso
        }
    }
}

// ==========================================
// INTEGRAÇÃO COM O DOM E VISUAL
// ==========================================

// Criando a instância do Voo
let vooVip = new VooSeguro("VIP-001");

// Capturando os elementos da tela
const painel = document.getElementById("painelCombustivel");
const btnGastar = document.getElementById("btnGastar");
const btnAbastecer = document.getElementById("btnAbastecerSeguro");
const aviaoElemento = document.getElementById("aviaoVisual"); // O aviãozinho

// Inicializa a tela
painel.innerText = vooVip.lerCombustivel;
aviaoElemento.style.left = vooVip.lerPosicao + "px"; // Define posição inicial


// Evento 1: Clicar em "Voar" (Gastar)
btnGastar.addEventListener("click", function() {
    // Tenta gastar. Se der certo (true), movemos o avião visualmente.
    if (vooVip.gastar(15)) {
        // Atualiza o texto
        painel.innerText = vooVip.lerCombustivel;
        
        // Atualiza a posição visual (a classe CSS 'transition' fará o movimento suave)
        aviaoElemento.style.left = vooVip.lerPosicao + "px";
        
        // Garante que a rotação esteja normal (caso tenha vindo de um abastecimento)
        aviaoElemento.style.transform = "rotate(0deg)";
    }
});


// Evento 2: Clicar em "Abastecer"
btnAbastecer.addEventListener("click", function() {
    // Executa a lógica segura do Setter
    vooVip.abastecer = 10;
    
    // Atualiza o texto
    painel.innerText = vooVip.lerCombustivel;

    // EFECT VISUAL: Tremer o avião (simulando a vibração da bomba de combustível)
    // Adicionamos a classe CSS que contém a animação '@keyframes tremer'
    aviaoElemento.classList.add("animacao-abastecer");

    // Removemos a classe após a animação acabar (0.5s ou 500ms) para poder usar de novo no próximo clique
    setTimeout(function() {
        aviaoElemento.classList.remove("animacao-abastecer");
    }, 500);
});