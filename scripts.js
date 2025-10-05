const form = document.querySelector('form'),
       nextBtn = form.querySelector('.nextBtn'),
       backtBtn = form.querySelector('.backtBtn'),
       allInput = form.querySelectorAll('.first input')


nextBtn.addEventListener("click",()=>{
    allInput.forEach(input =>{
        if(input.value != ''){
            form.classList.add('setActive')
        }else{
            form.classList.remove('setActive') 
        }
    })
})


backtBtn.addEventListener('click',() => form.classList.remove('setActive') )