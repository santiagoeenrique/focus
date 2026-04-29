let navbar = document.querySelector('.header .navbar')

document.querySelector('#menu').onclick = () =>{
  navbar.classList.add('active');
}

document.querySelector('#close').onclick = () =>{
  navbar.classList.remove('active');
}
//Buscador
//Buscador
var buscador = $("#table").DataTable();

$("#input-search").keyup(function(){
    
    buscador.search($(this).val()).draw();
    
    if ($("#input-search").val() == ""){
        $(".content-search").fadeOut(300);
    }else{
        $(".content-search").fadeIn(300);
    }
})
//Contador de personas
let cont1 = document.getElementById('numero1'),
cont2 = document.getElementById('numero2'),
cont3 = document.getElementById('numero3')

let cant1=0, cant2=0, cant3=0,
tiem=25

let tiempo1 = setInterval(() =>{
    cont1.textContent=cant1+=1

    if(cant1===300 )
    {
        clearInterval(tiempo1)
    }
}, 30);
let tiempo2 = setInterval(() =>{
    cont2.textContent=cant2+=1

    if(cant2===30 )
    {
        clearInterval(tiempo2)
    }
}, 50);
let tiempo3 = setInterval(() =>{
    cont3.textContent=cant3+=1

    if(cant3===300 )
    {
        clearInterval(tiempo3)
    }
}, 30);
