let mainNavbar = document.querySelector('#mainNavbar');
let logoBlack = document.querySelector('.logoBlack');
let logoGrey = document.querySelector('.logoGrey');
let linksNav = document.querySelectorAll('.nav-link');
let navbarButtons = document.querySelectorAll('.navbarButton');


window.addEventListener('scroll', ()=>{


    if(window.scrollY > 0){

        // NAVBAR
        mainNavbar.classList.remove('bg-gsPrimary');
        mainNavbar.classList.add('bg-gsGrey');

        // SHADOW
         mainNavbar.style.boxShadow="1px 1px 20px var(--accent)";

        //  LOGHI
        logoBlack.classList.remove('d-none');
        logoGrey.classList.add('d-none');

        // LINK
        linksNav.forEach((link)=>{
            link.style.color="var(--primary)";
        });

        // BUTTONS
        navbarButtons.forEach((button)=>{
            button.style.backgroundColor="var(--teriatry)";
            button.style.color="var(--grey)";
        });

        mainNavbar.classList.remove("w-100");
        mainNavbar.style.width="96%";
        mainNavbar.style.top="12px";
        mainNavbar.style.left="2%";
        mainNavbar.style.borderRadius="20px";

    }else{

        // NAVBAR
        mainNavbar.classList.remove('bg-gsGrey');
        mainNavbar.classList.add('bg-gsPrimary');

        // SHADOW
        mainNavbar.style.boxShadow="1px 1px 20px var(--grey)";

        // LOGHI
        logoGrey.classList.remove('d-none');
        logoBlack.classList.add('d-none');

        // LINK
        linksNav.forEach((link)=>{
            link.style.color="var(--grey)";
        });
        
        // BUTTONS
        navbarButtons.forEach((button)=>{
            button.style.backgroundColor="var(--cta)";
            button.style.color="var(--primary)";
        });


        mainNavbar.classList.add("w-100");
        mainNavbar.style.top="0px";
        mainNavbar.style.left="0px";
        mainNavbar.style.borderRadius="0px";
    }
   

});