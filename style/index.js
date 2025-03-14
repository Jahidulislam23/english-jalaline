console.log("ami pai ci")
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
    fetch("https://openapi.programming-hero.com/api/level/5")
    .then(res=>res.json())
    .then(data=>displayCard(data.data));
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
        <button id="btn-${btn.id}" onclick="loadCardBox(${btn.id})" class="btn hover:bg-blue-800 hover:text-white">${btn.lessonName}</button>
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
                <p class=" ">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
                <p class="text-4xl font-bold pt-3 ">নেক্সট Lesson এ যান</p>
            </div>`
        return;
    }
    cards.forEach(card => {
        console.log(card);

        const boxCard = document.createElement("div");

        boxCard.innerHTML=`
        <div class="card bg-base-100 w-96 shadow-sm">
  
  <div class="card-body hover:to-blue-200">
    <h2 class="card-title">${card.word}</h2>
    <h2 class="text-xl">Meaning /Pronounciation</h2>
    <p>${card.meaning}</p>
    <div class="card-actions justify-between">
    <img class="w-8 bg-gray-300 rounded" src="https://img.icons8.com/?size=100&id=86215&format=png&color=000000" alt="">
    <img class="w-8 bg-gray-300 rounded" src="https://img.icons8.com/?size=100&id=86880&format=png&color=000000" alt="">
    </div>
  </div>
</div>
        
        `
        cardContainer.append(boxCard)

    });
}

loadCategories()
