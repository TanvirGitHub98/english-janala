const createElement = (arr) => {
  if (arr.length > 0) {
    const htmlElements = arr.map(
      (element) => `<span class="btn">${element}</span>`,
    );

    return htmlElements.join(" ");
  } else {
    return '<p class="font-bold text-lg">কোন সমার্থক শব্দ নেই</p>';
}
};

const loadSpinner=(status,container)=>{
  const spinner=document.getElementById("spinner")
  if(status)
  {
    spinner.classList.remove("hidden")
    container.classList.add("hidden")
  }
  else{
    spinner.classList.add("hidden")
    container.classList.remove("hidden")
    
  }
}

const loadData = () => {
  const lessionContainer = document.getElementById("lession-container");
  loadSpinner(true,lessionContainer)
  const url = "https://openapi.programming-hero.com/api/levels/all";
  fetch(url)
    .then((res) => res.json())
    .then((lessions) => displayLession(lessions.data));
};


function pronounceWord(word) {
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-EN"; // English
  window.speechSynthesis.speak(utterance);
}

const displayWordDetails = (data) => {
  const detailsContainer = document.getElementById("details-container");
  detailsContainer.innerHTML = `
      <div>
        <h2 class="font-bold text-3xl">${data.word ? data.word : "শব্দ নেই"}(<i class="fa-solid fa-microphone-lines"></i>:${data.pronunciation ? data.pronunciation : "শব্দ নেই"})</h2>
      </div>
      <div>
        <h3 class="font-semibold text-lg">Meaning</h3>
        <p class="bangla-font font-medium text-lg">${data.meaning ? data.meaning : "শব্দ নেই"}</p>
      </div>
      <div>
        <h3 class="font-semibold text-lg">Example</h3>
        <p class="font-medium text-lg">${data.sentence ? data.sentence : "শব্দ নেই"}</p>
      </div>
      <div id='somarthok-word' class="flex flex-wrap gap-2">
        <h3 class="bangla-font font-bold text-lg w-full">সমার্থক শব্দ গুলো</h3><br>
        <div >${createElement(data.synonyms)}</div>
      </div>
  
  `;

  // alternative way to show the synnonyms
  // const somarthok = document.getElementById("somarthok-word");
  // somarthok.innerHTML = "";
  // if (data.synonyms.length > 0) {
  //   data.synonyms.forEach((synonym) => {
  //     const spanTag = document.createElement("span");
  //     spanTag.classList.add("btn");
  //     spanTag.innerText = synonym;
  //     somarthok.appendChild(spanTag);
  //   });
  // } else {
  //   somarthok.innerHTML +=
  //     '<p class="font-bold text-lg">কোন সমার্থক শব্দ নেই</p>';
  // }

  document.getElementById("details_modal").showModal();
};

const loadWordDetails = async (id) => {
  const url = `https://openapi.programming-hero.com/api/word/${id}`;
  const details = await fetch(url);
  const resp = await details.json();
  displayWordDetails(resp.data);
};

// {id: 5, level: 1, word: 'Eager', meaning: 'আগ্রহী', pronunciation: 'ইগার'}
const displaySingleLession = (lessions) => {
  const cardContainer = document.getElementById("card-container");
  cardContainer.innerHTML = "";
  if (lessions.length == 0) {
    cardContainer.innerHTML = `
    <div class=" rounded-xl text-center p-5 h-[100%] col-span-full">
        <img class="mx-auto" src='./assets/alert-error.png'/>
        <p class="bangla-font text-sm text-[#79716B] mb-3">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
        <h2 class="bangla-font text-3xl font-medium text-[#292524]">এনেক্সট Lesson এ যান</h2>
       

      </div>

        `;
        loadSpinner(false,cardContainer)
      
  }

  lessions.forEach((lession) => {
    const card = document.createElement("div");
    card.innerHTML = `
            <div class="card bg-white rounded-xl shadow-sm text-center p-5 h-full flex flex-col">
                <h2 class="font-bold text-[1.2rem] mb-4">${lession.word ? lession.word : "অর্থ পাওয়া যায়নি"}</h2>
                <p class="text-lg font-medium mb-4">Meaning / Pronunciation</p>
                <div class="bangla-font text-2xl mb-4">"${lession.meaning ? lession.meaning : "অর্থ পাওয়া যায়নি"} / ${lession.pronunciation ? lession.pronunciation : "অর্থ পাওয়া যায়নি"}"</div>
                
                <div class="flex justify-between items-center mt-auto">
                    <button onclick="loadWordDetails(${lession.id})" class="bg-[rgba(26,145,255,0.1)] p-1 rounded-lg hover:bg-[#1A91FF80] cursor-pointer">
                        <i class="fa-solid fa-circle-info"></i>
                    </button>
                    <button onclick="pronounceWord('${lession.word}')" class="bg-[rgba(26,145,255,0.1)] p-1 rounded-lg hover:bg-[#1A91FF80] cursor-pointer">
                        <i class="fa-solid fa-volume-high"></i>
                    </button>
                </div>
            </div>
        `;
    cardContainer.appendChild(card);
  });
  loadSpinner(false,cardContainer)
 
};

// Single Lession Load
const loadSingleLession = (id) => {
  const cardContainer = document.getElementById("card-container")
  loadSpinner(true,cardContainer)
  const url = `https://openapi.programming-hero.com/api/level/${id}`;
  fetch(url)
    .then((res) => res.json())
    .then((lessions) => {
      removeActive();
      const clickBtn = document.getElementById(`lession-btn-${id}`);
      clickBtn.classList.add("active");
      displaySingleLession(lessions.data);
    });
};

const removeActive = () => {
  const allBtn = document.querySelectorAll(".lession-btn");
  allBtn.forEach((btn) => {
    btn.classList.remove("active");
  });
};

// {id: 101, level_no: 1, lessonName: 'Basic Vocabulary'}
const displayLession = (lessions) => {
  //    1. Get the container
  const lessionContainer = document.getElementById("lession-container");
  lessionContainer.innerHTML = "";
  lessions.forEach((lession) => {
    const lessionDiv = document.createElement("div");
    lessionDiv.innerHTML = `
            <button id="lession-btn-${lession.level_no}" onclick=loadSingleLession(${lession.level_no}) class=" lession-btn btn btn-outline btn-primary"
                ><i class="fa-solid fa-book-open"></i>Lession - ${lession.level_no}
            </button>

    
    `;

    lessionContainer.appendChild(lessionDiv);
  });
  loadSpinner(false,lessionContainer)
};

loadData();
const searchListner=document.getElementById('search-btn')
searchListner.addEventListener("click",()=>{
  removeActive()
  const cardContainer = document.getElementById("card-container");
  loadSpinner(true,cardContainer)
  const searchVal=document.getElementById('search-id').value.trim().toLowerCase()
  const url=`https://openapi.programming-hero.com/api/words/all`
  fetch(url)
  .then((res)=> res.json())
  .then((data)=>{
    const allWords=data.data
    const filterWords=allWords.filter(word=> word.word.toLowerCase().includes(searchVal))
    displaySingleLession(filterWords)
    loadSpinner(false,cardContainer)
  } )
})