"use strict";

const overlay = document.querySelector('.overlay');
//VARIABLES FOR FIRST EMPLOYEE
const employeeCard1 = document.querySelector('.employee1');
const fullProfile1 = document.querySelector('#fullProfileCard1');
const follow = document.querySelectorAll('.followBtn');
const overLayered = overlay.classList.contains('hidden')
console.log(employeeCard1.textContent);


// IMPLEMENTING LOGICS FOR PROFILE 1
employeeCard1.addEventListener(
    'click',
    function(){
        let showCase = fullProfile1.classList.contains('hidden');
        if(showCase && overLayered){
            overlay.classList.remove('hidden')
            fullProfile1.classList.remove('hidden');
        }
    }
)


// IMPLEMENTING LOGIC FOR PROFILE CARD 2
const employeeCard2 = document.querySelector('.employee2');
const fullProfile2 = document.querySelector('#fullProfileCard2');

employeeCard2.addEventListener(
    'click',
    function(){
        let showCase =  fullProfile2.classList.contains('hidden');
        if(showCase && overLayered){
            fullProfile2.classList.remove('hidden')
            overlay.classList.remove('hidden');
        }
    }
)

//IMPLEENTING LOGIC FOR CARD 3
const employeeCard3 = document.querySelector('.employee3');
const fullProfile3 = document.querySelector('#fullProfileCard3');

employeeCard3.addEventListener(
    'click',
    function(){
        let showCase = fullProfile3.classList.contains('hidden')
        if(showCase && overLayered){
            overlay.classList.remove('hidden')
            fullProfile3.classList.remove('hidden');
        }
    }
)

//IMPLEMENTING LOGIC FOR CARD 4
const employeeCard4 = document.querySelector('.employee4');
const fullProfile4 = document.querySelector('#fullProfileCard4');

employeeCard4.addEventListener(
    'click',
    function(){
        let showCase = fullProfile4.classList.contains('hidden')
        if(showCase && overLayered){
            overlay.classList.remove('hidden')
            fullProfile4.classList.remove('hidden')
        }
        
    }
)


//IMPLEMENTING LOGIC FOR CARD 5
const employeeCard5 = document.querySelector('.employee5');
const fullProfile5 = document.querySelector('#fullProfileCard5');

employeeCard5.addEventListener(
    'click',
    function(){
        let showCase = fullProfile5.classList.contains('hidden')
        if(showCase && overLayered){
            overlay.classList.remove('hidden')
            fullProfile5.classList.remove('hidden')
        }
    }
)


//IMPLEMENTING LOGIC FOR CARD 6
const employeeCard6 = document.querySelector('.employee6');
const fullProfile6 = document.querySelector('#fullProfileCard6');

employeeCard6.addEventListener(
    'click',
    function(){
        let showCase = fullProfile6.classList.contains('hidden')
        if(showCase && overLayered){
            overlay.classList.remove('hidden')
            fullProfile6.classList.remove('hidden')
        }
    }
)


//IMPLEMENTING LOGIC FOR CARD 7
const employeeCard7 = document.querySelector('.employee7');
const fullProfile7 = document.querySelector('#fullProfileCard7');

employeeCard7.addEventListener(
    'click',
    function(){
        let showCase = fullProfile7.classList.contains('hidden')
        if(showCase && overLayered){
            overlay.classList.remove('hidden')
            fullProfile7.classList.remove('hidden')
        }
    }
)


//IMPLEMENTING LOGIC FOR CARD 8
const employeeCard8 = document.querySelector('.employee8');
const fullProfile8 = document.querySelector('#fullProfileCard8');

employeeCard8.addEventListener(
    'click',
    function(){
        let showCase = fullProfile8.classList.contains('hidden')
        if(showCase && overLayered){
            overlay.classList.remove('hidden')
            fullProfile8.classList.remove('hidden')
        }
    }
)

//the follow clicked button logics 
for(let u = 0; u < follow.length; u++){
    follow[u].addEventListener(
        'click',
        function(){
            follow[u].style.backgroundColor =
            'rgb(135, 238, 135)';
            follow[u].style.color = 
            'black';
            follow[u].textContent = 
            '✔️Followed';
        }
    )
}



//using the 'esc' key
document.addEventListener(
    'keydown',
    function(event){
        console.log(event);
        let u = event.key;
        console.log(u);
        if(u === 'Escape'){
            overlay.classList.add('hidden')

            fullProfile1.classList.add('hidden');
            fullProfile2.classList.add('hidden');
            fullProfile3.classList.add('hidden');
            fullProfile4.classList.add('hidden');
            fullProfile5.classList.add('hidden');
            fullProfile6.classList.add('hidden');
            fullProfile7.classList.add('hidden');
            fullProfile8.classList.add('hidden');
            
        }
    }
)


//using the close button
const closeModal = document.querySelectorAll('.closeModal');
for(let i = 0; i < closeModal.length; i++){
    closeModal[i].addEventListener(
        'click',
        function(){
            overlay.classList.add('hidden')

            fullProfile1.classList.add('hidden');
            fullProfile2.classList.add('hidden');
            fullProfile3.classList.add('hidden');
            fullProfile4.classList.add('hidden');
            fullProfile5.classList.add('hidden');
            fullProfile6.classList.add('hidden');
            fullProfile7.classList.add('hidden');
            fullProfile8.classList.add('hidden');
            
        }
    )
}