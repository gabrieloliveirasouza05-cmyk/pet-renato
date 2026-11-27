// ===== Aula 05: consumindo a API de fotos de cachorro (https://dog.ceo/) =====
async function imagemAPI() {
    // a página só existe na home: se não tiver a imagem, não faz nada
    const imagem = document.querySelector('.img-cachorro');
    if (!imagem) return;

    // await: espera a resposta da API chegar antes de continuar
    const respostaAPI = await fetch('https://dog.ceo/api/breeds/image/random');

    // transforma o JSON da resposta em objeto
    const dadosAPI = await respostaAPI.json();

    // coloca o link da foto (message) no src da imagem
    imagem.src = dadosAPI.message;
}

// já carrega uma foto quando a página abre
imagemAPI();

// ===== Aula 11: conectando com o WhatsApp =====
function enviarWhatsApp() {
    const texto = 'Olá! Vim pelo site do Pet Renato e gostaria de agendar um serviço para o meu pet.';

    // formata o texto para poder ir na URL
    const textoFormatado = encodeURIComponent(texto);

    // link do WhatsApp: número com 55 (Brasil) + DDD + número
    const url = `https://wa.me/5544999999999?text=${textoFormatado}`;

    console.log(url);

    // abre o WhatsApp em uma nova aba, sem fechar o site
    window.open(url, '_blank');
}
