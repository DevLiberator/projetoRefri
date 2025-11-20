const itens = document.querySelectorAll('.item');
let btn = document.getElementById('arrow');

let idItem = itens.length;
let activeNew = 0;

btn.addEventListener('mouseover', (e) => {
    e.target.onclick = () => {
        let activeOld = document.querySelector('.active');
        activeOld.classList.remove('active');

        if (e.target.id == 'next') {
            activeNew = activeNew >= idItem - 1 ? 0 : activeNew + 1;
            itens[activeNew].classList.add('active');

        } else if (e.target.id == 'prev') {
            activeNew = activeNew <= 0 ? idItem - 1 : activeNew - 1;
            itens[activeNew].classList.add('active');
        };
    };
});