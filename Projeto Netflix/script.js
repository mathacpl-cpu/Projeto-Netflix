

/*
botão - clicar para ativar/desativar o som do vídeo
*/

const botaoSom = document.querySelector('.botao-som');
const video = document.querySelector('.video');
const audios = document.querySelectorAll('audio'); // <--- adicionada seleção de áudio
// ...existing code...

if (botaoSom && video) {
    botaoSom.addEventListener('click', ligaSom);
}

function ligaSom() {
    if (!video) return;
    video.muted = !video.muted;
    if (botaoSom) {
        botaoSom.textContent = video.muted ? '🔇' : '🔊'; // Ícone atualizado
    }

    // Sincroniza todos os elementos <audio> com o estado do vídeo.
    audios.forEach(a => {
        a.muted = video.muted;
        if (!a.muted) {
            a.play().catch(() => { /* play pode ser bloqueado por autoplay; ignorar erro */ });
        } else {
            a.pause();
        }
    });
}

// Inicializa o estado dos audios conforme o vídeo (ao carregar a página)
if (audios.length && video) {
    audios.forEach(a => {
        a.muted = video.muted;
        if (!a.muted) a.play().catch(() => {});
    });
}



const info = document.querySelector('.info');
const modal = document.querySelector('.modal');

if (info && modal) {
    info.addEventListener('click', abrirModal);
}

function abrirModal() {
    if (!modal) return;
    // Preferir classe para controlar apresentação; também atualiza style.display como fallback
    modal.classList.toggle('open');
    const isOpen = modal.classList.contains('open');
    modal.style.display = isOpen ? 'block' : 'none';
}

// Fecha a modal: usado por clique fora e Esc
function fecharModal() {
    if (!modal) return;
    modal.classList.remove('open');
    modal.style.display = 'none';
}

// fechar ao clicar fora do conteúdo
if (modal) {
    modal.addEventListener('click', (e) => {
        // se o clique for no próprio backdrop (modal), fecha
        if (e.target === modal) {
            fecharModal();
        }
    });
}

// fechar com Esc
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        fecharModal();
    }
});
