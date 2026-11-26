let mainNavbar = document.querySelector('#mainNavbar');
let logoBlack = document.querySelector('.logoBlack');
let logoGrey = document.querySelector('.logoGrey');
let linksNav = document.querySelectorAll('.nav-link');
let navbarButtons = document.querySelectorAll('.navbarButton');


window.addEventListener('scroll', () => {


    if (window.scrollY > 0) {

        // NAVBAR
        mainNavbar.classList.remove('bg-gsPrimary');
        mainNavbar.classList.add('bg-gsGrey');

        // SHADOW
        mainNavbar.style.boxShadow = "1px 1px 20px var(--accent)";

        //  LOGHI
        logoBlack.classList.remove('d-none');
        logoGrey.classList.add('d-none');

        // LINK
        linksNav.forEach((link) => {
            link.style.color = "var(--primary)";
        });

        // BUTTONS
        navbarButtons.forEach((button) => {
            button.style.backgroundColor = "var(--teriatry)";
            button.style.color = "var(--grey)";
        });

        mainNavbar.classList.remove("w-100");
        mainNavbar.style.width = "96%";
        mainNavbar.style.top = "12px";
        mainNavbar.style.left = "2%";
        mainNavbar.style.borderRadius = "20px";

    } else {

        // NAVBAR
        mainNavbar.classList.remove('bg-gsGrey');
        mainNavbar.classList.add('bg-gsPrimary');

        // SHADOW
        mainNavbar.style.boxShadow = "1px 1px 20px var(--grey)";

        // LOGHI
        logoGrey.classList.remove('d-none');
        logoBlack.classList.add('d-none');

        // LINK
        linksNav.forEach((link) => {
            link.style.color = "var(--grey)";
        });

        // BUTTONS
        navbarButtons.forEach((button) => {
            button.style.backgroundColor = "var(--cta)";
            button.style.color = "var(--primary)";
        });


        mainNavbar.classList.add("w-100");
        mainNavbar.style.top = "0px";
        mainNavbar.style.left = "0px";
        mainNavbar.style.borderRadius = "0px";
    }

});


// SET INTERVAL -> una chiamata asincrona di JavaScript
// le chiamate asincrone funzionano in questo modo:
// sono delle chiamate che JavaScript legge ed esegue SOLO dopo il caricamento della pagina e dell'esecuzione di tutto il codice che non è una chiamata asincrona!

// Nello specifico il setInterval è una chiamata asincrona che mi crea un loop infinito di una operazione che si esegue ad una rapidità che decido io!

// mi creo una funzione che si chiama createInterval
// creo una variabile che si chiama intervallo, dove faccio partire e salvo un setInterval. nelle graffe del setInterval dico cosa deve succedere, prima della chiusura della parentesi tonda del setInterval, con virgola 1 indico il tempo -> in questo caso ogni millisecondo

// per stoppare un setInterval bisogna usare il metodo clearInterval() e indicare l'intervallo da stoppare nelle sue tonde

// nel set Interval diciamo che:
// se il contatore è inferiore al numero finale che ti indicherò dopo, allora continua ad incrementare il counter, altrimenti stoppa l'intervallo
function createInterval(finalNumber, spanNumber) {

    let counter = 0;

    let intervallo = setInterval(() => {

        if (counter < finalNumber) {
            counter++;
            //  oltre ad incrementare counter, vai a prenderti lo spanNumber e assegnagli in html il valore numerico che trovi dentro counter
            spanNumber.innerHTML = counter;
        } else {
            // pulisci l'intervallo
            clearInterval(intervallo);
        }
    }, 1);

}


let firstSpan = document.querySelector("#firstSpan");
let secondSpan = document.querySelector("#secondSpan");
let thirdSpan = document.querySelector("#thirdSpan");



// IntersectionObserver()
// è un oggetto. All'interno delle parentesi tonde, quando lo andiamo ad invocare, questo oggetto accetta un parametro.
// il parametro in questione è una funzione anonima
// e questa funzione anonima, che cosa fa? Internamente cattura tutti gli elementi che noi diciamo di dover visualizzare e quando li visualizza allora fa qualcosa

// nelle tonde mettiamo il parametro entries, che indica tutto quello che incontro
// di tutte le entries che incontri, fai un ciclo e per ogni entry, fai qualcosa
// qui, devo dirgli se la entry è intersecata allora fai qualcosa. per dire è intersecata, si usa la proprietà isIntersecting

let h2ToObserve = document.querySelector('#h2ToObserve');

let intersectionConfirm = true;

let osservatore = new IntersectionObserver(

    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting && intersectionConfirm == true) {
                createInterval(127, firstSpan);
                createInterval(343, secondSpan);
                createInterval(78, thirdSpan);
                intersectionConfirm = false;
            }
        });
    }

);

// fatto questo, dobbiamo dire all'osservatore cosa osservare. per farlo si usa il metodo observe() sull'osservatore

osservatore.observe(h2ToObserve);