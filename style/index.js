console.log("ami pai ci")
// FAQ Button... 

// document.getElementById("btn-button").addEventListener("click",()=>{
//     document.getElementById("navbar").style.display="none";
//     document.getElementById("navbar-box").style.display="none";
//     document.getElementById("btn-container").style.display="none";
//     document.getElementById("loader").style.display="none";
//     document.getElementById("card-container").style.display="none";

//     setTimeout(()=>{
//         window.location.href="http://127.0.0.1:5500/index.html";
//     },5000);

// });

// Learn Button...

// document.getElementById("btn-buttonBox").addEventListener("click",()=>{
//     document.getElementById("navbar").style.display="none"; 
//     document.getElementById("loader").style.display="none";
//     document.getElementById("my_modal_4").style.display="none";
//     document.getElementById("card-container").style.display="none";
//     document.getElementById("questions").style.display="none";
//     document.getElementById("footer-id").style.display="none";
//     setTimeout(()=>{
//         window.location.href="http://127.0.0.1:5500/index.html";
//     },5000);
// });

// Logout Button.... 

// document.getElementById("btn-buttonLogout").addEventListener("click",()=>{
//     document.getElementById("navberBox").style.display="none";
//     document.getElementById("loader").style.display="none";
//     document.getElementById("my_modal_4").style.display="none";
//     document.getElementById("navbar-box").style.display="none";
    
    
//     setTimeout((fixe)=>{
//         window.location.href="http://127.0.0.1:5500/index.html";
//     },5000);
//     document.getElementById("card-container").style.display="none";
//     document.getElementById("btn-container").style.display="none";
//     document.getElementById("questions").style.display="none";
// });


// const showLoaderBox=()=>{
//     document.getElementById("navberBox").classList.remove("hidden");
//     document.getElementById("card-container").classList.add("hidden");    
// }

// Login From

document.getElementById('login-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    if (!username) return alert('Please Tall Used Your Name First');
    if (password !== '123456') return alert('Wrong Password Cannot Admin To You Login code');
    document.getElementById("my_modal_1").showModal()
    
    document.querySelector('.navbar').style.display = 'none';
    document.querySelector('.navbar-box').style.display = 'none';
    document.querySelector('.card-container').style.display = 'none';
});



const showLoader=()=>{
    document.getElementById("loader").classList.remove("hidden");
    document.getElementById("card-container").classList.add("hidden");    
}

const hideLoader=()=>{
    document.getElementById("loader").classList.add("hidden");
    document.getElementById("card-container").classList.remove("hidden");
}


function removeActiveClass(){
    const activeButton = document.getElementsByClassName("active");
    for(let click of activeButton){
        click.classList.remove("active");
    }
    console.log(activeButton);
}

function loadCategories (){
    fetch("https://openapi.programming-hero.com/api/levels/all")
    .then(res=>res.json())
    .then(data=>displayCategories(data.data))
}

function loadCard(){
    showLoader();
    fetch("https://openapi.programming-hero.com/api/level/5")
    .then(res=>res.json())
    .then(data=>displayCard(data.data));
}

const loadCardDetails = (cardBoxId) => {
    console.log(cardBoxId);
    const url=`https://openapi.programming-hero.com/api/word/${cardBoxId}`
    fetch(url)
    .then(res=>res.json())
    .then(data=> cardDetails(data.data))
}

const cardDetails=(cardBox)=>{
    console.log(cardBox)
    document.getElementById("my_modal_4").showModal();
    const detailsContainer = document.getElementById("details-container");
    detailsContainer.innerHTML = `
    <div class="border border-blue-200">
    <figure>
    </figure>
    <div class="card-body">
    <h2 class="card-title text-3xl font-bold ">${cardBox.word}(<img class="bg-gray-200 w-5" src="https://img.icons8.com/?size=100&id=12653&format=png&color=000000" alt="">    :${cardBox.meaning})</h2>
    <h2 class=" text-2xl font-bold">Meaning</h2>
    <h2 class="  font-bold">${cardBox.pronunciation}</h2>
    <p class=" text-3xl font-bold">Example</p>
    <h2 class=" font-bold">${cardBox.sentence}</h2>
    <p class="  font-bold">সমার্থক শব্দ গুলো</p>
    
    <div>
    <button class="btn gap-5 bg-blue-100">${cardBox.synonyms[0]}</button>
    <button class="btn gap-5 bg-blue-100">${cardBox.synonyms[1]}</button>
    <button class="btn gap-5 bg-blue-100">${cardBox.synonyms[2]}</button>
    </div>
    </div>
</div>
    
    `

}

const loadCardBox=(id)=>{
    const url=`https://openapi.programming-hero.com/api/level/${id}`
    console.log(url);

    fetch(url)
    .then(res=>res.json())
    .then(data=>{
        removeActiveClass();
        const clickButton=document.getElementById(`btn-${id}`);
        clickButton.classList.add("active")
        console.log(clickButton)
        displayCard(data.data)
    })

}


function displayCategories(categories){
    const btnContainer = document.getElementById("btn-container");
    for(let btn of categories){
        // console.log(btn);
        const btnCategoryDiv=document.createElement("div")
        btnCategoryDiv.innerHTML=`
        <button id="btn-${btn.id}" onclick="loadCardBox(${btn.id})" class="btn hover:bg-blue-800 hover:text-white ">${btn.lessonName}</button>
        `;
        btnContainer.appendChild(btnCategoryDiv)
    }
};



const displayCard=(cards)=>{
    const cardContainer =document.getElementById("card-container");
    cardContainer.innerHTML="";

    if(cards.length==0){
        cardContainer.innerHTML=`<div class="py-20 col-span-full text-center flex flex-col justify-center items-center bg-gray-200 rounded-2xl">
                <img class="bg-gray-200" src="assets/alert-error.png" alt="">
                <p class="">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
                <p class="text-4xl font-bold pt-3 ">নেক্সট Lesson এ যান</p>
            </div>`
        return;
    }
    cards.forEach(card => {
        console.log(card);

        const boxCard = document.createElement("div");

        boxCard.innerHTML=`
        <div class="card bg-base-100 w-96 shadow-sm hover:bg-blue-100">
    <div class="card-body hover:to-blue-200">
    <h2 class="card-title">${card.word}</h2>
    <h2 class="text-xl">Meaning /Pronounciation</h2>
    <p>${card.meaning}</p>
    <div class="card-actions justify-between">
    <button onclick="loadCardDetails('${card.id}')"><img class="w-8 bg-gray-300 rounded" src="https://img.icons8.com/?size=100&id=86215&format=png&color=000000" alt=""></button>
    <img class="w-8 bg-gray-300 rounded" src="https://img.icons8.com/?size=100&id=86880&format=png&color=000000" alt="">
    </div>
    </div>
</div>
        
        `
        cardContainer.append(boxCard)

    });
    hideLoader();
}

loadCategories()
