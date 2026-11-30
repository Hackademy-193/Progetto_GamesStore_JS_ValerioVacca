//! COME SI COLLEGA IL FILE JSON AL NOSTRO FILE JS?
//1.Collegarci alla risorsa
//2.Convertire la risorsa
//3.Utilizzare la risorsa

//? Collegarci alla risorsa
//Sará possibile attraverso il metodo fetch()
//La fetch é una chiamata asincrona che ci permette di collegarci ad un dato esterno e ci restituisce una promise
//Una promise é un tipo di dato che ci verrá restituito dalla fetch

//? Convertire la risorsa
//Questo sará possibile attraverso la concatenazione di un metodo della promise, ovvero il .then()
//Questo metodo mi permette di operare su una promise (o un oggetto json)
//Da qui avremo dunque accesso al nostro oggetto

//? Utilizzare la risorsa
//La fetch mi da la promise -> il primo .then() lo converta da promise ad oggetto json -> con un secondo .then() ci permette di utilizzare l'oggetto restituito sottoforma di oggetto a tutti gli effetti (quindi possiamo operare come da lezione su oggetti)

fetch('../../public/data/games.json')
    .then((response) => response.json())
    .then((data) => {

        // catture
        let radiowrapper = document.querySelector('#radiowrapper');
        let cardswrapper = document.querySelector('#cardswrapper');
        let inputRange = document.querySelector('#inputRange');
        let wordInput = document.querySelector('#wordInput');
        


        function setRadios() {
            let categories = data.map((annuncio) => annuncio.category);
            let uniqueCategories = Array.from(new Set(categories));

            // let uniqueCategories= [];
            // categories.forEach((category)=>{
            //     if (!uniqueCategories.includes(category)) {
            //         uniqueCategories.push(category)
            //     }
            // })
            // console.log(uniqueCategories);
            

            uniqueCategories.forEach((el) => {
                let div = document.createElement('div');
                div.classList.add('form-check');
                div.innerHTML = `
            <input class="form-check-input" type="radio" name="categories" id="${el}">
                <label class="form-check-label" for="${el}">
                        ${el}
                </label>
            `;
            radiowrapper.appendChild(div);
            })


        }

        function setInputPrice(){
            let prices = data.map(annuncio=> +annuncio.price);
            // console.log(prices);
            let maxPrice = Math.ceil(Math.max(...prices));
            // console.log(maxPrice);
            inputRange.max = maxPrice;
            inputRange.value= maxPrice;
            numberPrice.innerHTML= `${maxPrice} €`

            
        }
        setInputPrice()

        

        function showCards(array){
            cardswrapper.innerHTML= '';
            array.forEach((annuncio)=>{
                let div=document.createElement('div');
                div.classList.add('col-12', 'col-md-3', 'mb-1');
                div.innerHTML=`
                <div class="card">
                        <img src="${annuncio.img}" class="card-img-top" alt="...">
                        <div class="card-body bg-gsTeriatry">
                            <h5 class="card-title">${annuncio.name}</h5>
                            <p class="card-text">${annuncio.price}</p>
                            
                        </div>
                    </div>
                `;
                cardswrapper.appendChild(div);

            })
        }

        showCards(data);

        setRadios();
        let radios = document.querySelectorAll('.form-check-input');


        function filterByCategory(){
            let checked = Array.from(radios).find((button)=>button.checked)
            let categoria = checked.id
            // console.log(categoria);

            if (categoria=='All') {
                showCards(data)
            }else{
                let filtered = data.filter((annuncio)=>annuncio.category == categoria )
                showCards(filtered);
            }
        }

        radios.forEach((button)=>{
            button.addEventListener('click',()=>{
                filterByCategory();
            })
        })

        function filterByPrice(){
            let filtered = data.filter((annuncio)=> +annuncio.price <= +inputRange.value);
            console.log(filtered);
            
            showCards(filtered)
        }

        inputRange.addEventListener('input',()=>{
            filterByPrice();
            numberPrice.innerHTML= `${inputRange.value} € `
        })


        function filterByWord(word){
            let filtered = data.filter((annuncio)=>annuncio.name.toLowerCase().includes(word.toLowerCase()));
            showCards(filtered);
        }

        wordInput.addEventListener('input',()=>{
            filterByWord(wordInput.value)
        })



    })