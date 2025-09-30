// home work button js

let seeBtn = document.querySelector('.see_btn');
let nextSection = document.querySelector('#homework');
seeBtn.addEventListener('click', function () {
    if (nextSection.classList.contains('d-none')) {
        nextSection.classList.replace('d-none', 'd-flex');
    } else{
        nextSection.classList.replace('d-flex', 'd-none')
    }
});

// password button js

let btn = document.querySelector('#homework .icon_change');
let icon = btn.querySelector('i');
let passwordInput = document.querySelector('input');
btn.addEventListener('click', function(){
    if(icon.classList.contains('bi-eye')){
        icon.classList.replace('bi-eye', 'bi-eye-slash');
        passwordInput.type = 'text';
    }else{
         icon.classList.replace('bi-eye-slash', 'bi-eye');
         passwordInput.type = 'password';
    }
});

// bulb js

let bulbBtn = document.querySelector('.bulb');
let bulb = document.querySelector('.change_img');
let firstSection = document.querySelector('#text');
let bulbOff = true;
bulbBtn.addEventListener('click', function(){
    if(bulbOff){
        bulb.src = './assets/image/pic_bulbon.gif';
        bulbBtn.textContent = 'Bulb Off';
        nextSection.style.background = '#fff';
        firstSection.style.background = '#fff';
    }else{
        bulb.src = './assets/image/pic_bulboff.gif';
        bulbBtn.textContent = 'Bulb On';
        nextSection.style.background = 'linear-gradient(98deg, #ffffffad, #000)'
        firstSection.style.background = 'linear-gradient(98deg, #000, #ffffffb8)';
    }
    bulbOff = !bulbOff
});