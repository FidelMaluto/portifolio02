function show(id) {
    const mos = document.querySelectorAll('.mos-content');
    mos.forEach(sho => sho.style.display = 'none');
    document.getElementById(id).style.display = 'block';
};

// Ativando e desativando o border azul nas li
const items = document.querySelectorAll('.li-a');

items.forEach(item => {
    item.addEventListener('click', () => {
        items.forEach(i => i.classList.remove('activo')); // Removendo dos outros
        item.classList.add('activo'); // Ativando no clicado
    });
});

// HORAS

setInterval(() => (time.innerText = new Date().
    toLocaleTimeString('pt-ao', { hour12: true })),
    1000
);
