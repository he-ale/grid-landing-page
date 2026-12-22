const button= document.querySelector('#button-menu');
const iconButtonMenu= document.querySelector('#icon-button-menu');
const menuOverlay = document.querySelector('#menu-overlay');
const menuPanel = document.querySelector('#menu-panel');

function closeMenu() {
    menuOverlay.classList.remove('open');
    menuPanel.classList.remove('open');

    iconButtonMenu.src = './assets/images/icon-menu.svg';
    iconButtonMenu.alt = 'Abrir menú';
}

button.addEventListener('click', (event)=>{
    const isOpen= menuPanel.classList.toggle('open');
    menuOverlay.classList.toggle('open', isOpen)
    iconButtonMenu.src= isOpen
        ? './assets/images/icon-close.svg'
        : './assets/images/icon-menu.svg';
    
    iconButtonMenu.alt= isOpen ? 'Cerrar menú' : 'Abrir menú';
});

menuOverlay.addEventListener('click', (event) => {
    if (event.target === menuOverlay) {
        closeMenu();
    }
});

