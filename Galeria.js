// Obtém o modal
var modal = document.getElementById("meuModal");

// Obtém a imagem e insere dentro do modal
var modalImg = document.getElementById("img01");

// Função para abrir o modal
function abrirModal(srcDaImagem) {
  modal.style.display = "block";
  modalImg.src = srcDaImagem;
}

// Função para fechar o modal
function fecharModal() {
  modal.style.display = "none";
}

// Opcional: fechar o modal clicando fora da imagem (no fundo preto)
window.onclick = function(event) {
  if (event.target == modal) {
    fecharModal();
  }
}

function menuShow() {
    const button = document.getElementById('mybutton');
    const iconAbre = document.getElementById('abre');
    const iconfecha = document.getElementById('fecha');
    let menuMobile = document.querySelector('.mobile-menu');
    if(menuMobile.classList.contains('open')){
        menuMobile.classList.remove('open');
        iconAbre.style.display = 'inline';
        iconfecha.style.display = 'none';
    }else{
        menuMobile.classList.add('open');
        iconAbre.style.display = 'none';
        iconfecha.style.display = 'inline';
    }
}