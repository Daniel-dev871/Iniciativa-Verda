
const botaoVoltar = document.getElementById('voltarInicio');

// Mostra ou esconde o botão dependendo da rolagem
window.addEventListener('scroll', () => {
    const alturaTotal = document.documentElement.scrollHeight;
    const alturaViewport = window.innerHeight;
    const posicaoScroll = window.scrollY;

    // Quando estiver a 100px do final da página
    if (posicaoScroll + alturaViewport >= alturaTotal - 100) {
        botaoVoltar.style.opacity = '1';
        botaoVoltar.style.pointerEvents = 'auto';
    } else {
        botaoVoltar.style.opacity = '0';
        botaoVoltar.style.pointerEvents = 'none';
    }
});

// Função para voltar ao topo
botaoVoltar.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});
//------------------------------------------------------------------------------------------------------//
// Função para modo escuro 
let dia = true

function mudarModo(){

    if(dia){
        document.querySelector("#tema").href="src/css/homenoite.css"
        dia = false
    }else{
        document.querySelector("#tema").href="src/css/homedia.css"
        
        dia = true
    }

}




