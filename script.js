let gp = document.querySelector('.grandparent');
let p = document.querySelector('.parent');
let c = document.querySelector('.child');



gp.addEventListener('click', function(event) {
  console.log(event.target);
  console.log('grandparent clicked');
  console.log(event.currentTarget);


    
});

p.addEventListener('click', function(event) {
  console.log(event.target);
    console.log('parent clicked');
    console.log(event.currentTarget);
    // e.stopPropagation();
    
});

c.addEventListener('click', function(event) {
    console.log('child clicked');
  console.log(event.target);
    console.log(event.currentTarget);
    // e.stopPropagation();
});