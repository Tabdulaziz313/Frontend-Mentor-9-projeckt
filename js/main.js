const click = document.querySelector('.shere');
const shift = document.querySelector('.shift__shere');


console.log(click)
console.log(shift)

// click.addEventListener( 'click' , (e) => {
//     if (shift.style.display === 'none') {
//     shift.style.display = 'block';
//   } else {
//     shift.style.display = 'none';
//   }
// })
click.addEventListener( 'click' , (e) => {
    shift.classList.toggle('active');;
})


console.log('salom')