document.querySelectorAll('nav ul li a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault(); // Impede o comportamento padrão do link
        const targetId = this.getAttribute('href'); // Obtém o ID 
        document.querySelector(targetId).scrollIntoView({
            behavior: 'smooth' // Rola suavemente até a seção
        });
    });
});

let position = 0; // Posição inicial da imagem
let direction = 1; // 1 para direita, -1 para esquerda
const image = document.getElementById('foto');
const containerWidth = document.querySelector('.image-container').clientWidth;
const imageWidth = image.clientWidth;

// mover a imagem
function moveImage() {
    // Atualiza a posição da imagem
    position += direction * 2; // Muda a posição com base na direção

    // Verifica se a imagem atingiu o limite
    if (position + imageWidth > containerWidth || position < 0) {
        direction *= -1; // Inverte a direção
    }

    // Aplica a nova posição à imagem
    image.style.left = position + 'px';

    requestAnimationFrame(moveImage); // Chama a função novamente para criar a animação
}

// Inicia a animação
moveImage();