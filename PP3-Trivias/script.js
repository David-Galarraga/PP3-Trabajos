// const para manejo de seleccion de categorias de preguntas
const categoryCard = document.getElementById("category-card");
const btnTheme = document.getElementById("btn-theme");
const selectTheme = document.getElementById("select-theme");

// constantes para mostrar preguntas y respuestas
const showQuestion = document.getElementById("show-question");
const cardQuestion = document.getElementById("card-question");
const showAnswers = document.getElementById("show-answers");

// constantes para mostrar el feedback 
const cardFeedback = document.getElementById("card-feedback");
const showFeedback = document.getElementById("show-feedback");

// constantes para el contador de 5 a 0
const cardCountdown = document.getElementById("card-countdown");
const showCountdown = document.getElementById("show-countdown");

// constantes para mostrar el score
const cardScore = document.getElementById("card-score");
const showScore = document.getElementById("show-score");

// contar las iteraciones, cada una es una pregunta
let iteration = 0;

// para el contador/temporizador
let countdown;

// guardar todas las preguntas de un tema elegido
let questions = []; // array de preguntas

// guardar los indexs generados aleatoriamente
let indexs = [];

// guardar todas las repuestas de una pregunta
let answers = [];

// variables para llevar la cuenta en el score final
let correctAns = 0;
let incorrectAns = 0;
let noAns = 0;

async function getData() { // para obtener los datos a usar
    try {
        const response = await fetch(`trivia_realista_240.json`);
        if (!response.ok) {

            throw new Error(`Error de HTTP! estado: ${response.status}`);

        }
        const data = await response.json();
        
        btnTheme.addEventListener("click", () => searchTheme(data))

    } catch (error) {
        console.log(`Hubo un error`, error);
    }
}



function searchTheme(data) { // buscar 5 preguntas de la categoria elegida
    

    if (!selectTheme.value) { // verifica que se elija algo en el select
        alert("Categoria no elegida");
    } 
    else {
        // oculto el select y su boton
        categoryCard.classList.remove(`category-card`); 
        categoryCard.classList.add(`hidden`); 


        cardQuestion.classList.remove(`hidden`);
        cardQuestion.classList.add(`card-question`)
        
        // guarda el valor del select elegido
        const chosenTheme = data.categorias.find(cat => cat.nombre === selectTheme.value);
        // guarda todas las preguntas de una categoria especifica
        questions = chosenTheme["preguntas"];
        
        
        while (indexs.length < 5) {
            // genera numero aleatoria para elegir las preguntas
            const randomIndex = Math.floor(Math.random() * questions.length); 
            
            // revisa si el index ya existe en el array
            if (!indexs.includes(randomIndex)) {
                indexs.push(randomIndex);
            }

        }
        
        loadQuestion();
        
        
    }
}

function loadQuestion() {
    
    
    if (iteration >= indexs.length) { // cada iteracion es una de las 5 preguntas
        cardQuestion.classList.add(`hidden`);
        
        cardCountdown.classList.remove('card-countdown');
        cardCountdown.classList.add(`hidden`);
        score();
        return;
    } 
    cardCountdown.classList.remove('hidden');
    cardCountdown.classList.add('card-countdown');
    answers = [];
        
    answers.push(questions[indexs[iteration]].correcta);
    answers.push(questions[indexs[iteration]].incorrectas[0]);
    answers.push(questions[indexs[iteration]].incorrectas[1]);
    answers.push(questions[indexs[iteration]].incorrectas[2]);

    answers.sort(() => Math.random() - 0.5);

    let numCount = 5;

    showQuestion.innerHTML = `
        <h1>${questions[indexs[iteration]].pregunta}</h1>
        <form id="form-question">
            ${answers.map((ans, i) => `
                <label for="op${i}">${ans}</label>
                <input type="radio" name="opciones" id="op${i}" value="${ans}">
                <br>
            `).join('')}
        </form>
    `;
        

    const formulario = document.getElementById("form-question");
    formulario.addEventListener('change', (e) => {
        clearInterval(countdown); // frena el reloj

        const allOptions = formulario.querySelectorAll('input[type="radio"]');
        allOptions.forEach(opcion => opcion.disabled = true);

        verifyAsnwer(e.target.value); // envia lo que eligio
    });

    showCountdown.innerHTML = `
            <h2>${numCount}</h2>
    `;

    clearInterval(countdown);

    countdown = setInterval(() =>{
        numCount--;

        showCountdown.innerHTML = `
            <h2>${numCount}</h2>
        `;

        if (numCount <=0 ) {
            clearInterval(countdown);
            showCountdown.innerHTML = `
                <h2>---</h2>
            `;
            const allOptions = formulario.querySelectorAll('input[type="radio"]');
            allOptions.forEach(opcion => opcion.disabled = true);
            
            verifyAsnwer(null);
        }
    }, 1000);
        
    
}

function verifyAsnwer(pickedOpt) {
    
    const correctAnswer = questions[indexs[iteration]].correcta;

    cardFeedback.classList.remove("hidden");
    cardFeedback.classList.remove("correcto");
    cardFeedback.classList.remove("incorrecto");
    cardFeedback.classList.remove("no-elegido");

        console.log(pickedOpt); // respuesta
        console.log(correctAnswer);

        if (pickedOpt === correctAnswer) {
            cardFeedback.classList.add("correcto");
            showFeedback.innerHTML = `
                 <h1>${pickedOpt}, es correcta!</h1>
            `;
            correctAns++;

        } else if (pickedOpt === null){
            cardFeedback.classList.add("no-elegido");
            showFeedback.innerHTML = `
                 <h1>Tiempo agotado! La correcta es: ${correctAnswer}</h1>
            `;
            noAns++;
        } else {
            cardFeedback.classList.add("incorrecto");
            showFeedback.innerHTML = `
                 <h1>Su respuesta es Incorrecta! La correcta es: ${correctAnswer}</h1>
            `;
            incorrectAns++;
        }

        setTimeout(() => {
            
            cardFeedback.classList.add("hidden");
            showFeedback.innerHTML = "";
            
            iteration++;
            loadQuestion();

        }, 3000);

       
}

function score() {
    cardScore.classList.remove("hidden");
    cardScore.classList.add("card-score");

    showScore.innerHTML = `
        <h1>Resultados:</h1>
        <br>
        <h2>Cantidad de preguntas: ${indexs.length}</h2>
        <br>
        <h2>Cantidad de respuestas:</h2>
        <br>
        <h3>Correctas: ${correctAns}</h3>
        <br>
        <h3>Incorrectas: ${incorrectAns}</h3>
        <br>
        <h3>No respondidas: ${noAns}</h3>
    `;
}

getData();