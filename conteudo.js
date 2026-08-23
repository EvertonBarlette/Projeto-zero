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