const btn = document.querySelector('.btn');
const setup =document.querySelector('.setup');
const punchLine=document.querySelector('.punchline')

async function getJokes(){
    setup.textContent = "Loading...";
    punchLine.textContent = '';
    btn.disabled = true;
    
    try{
        const response = await fetch("https://official-joke-api.appspot.com/random_joke")
         if (!response.ok) {
           throw new Error("Fetch failed");
         }
        const data = await response.json();
        setup.textContent = data.setup;
        punchLine.textContent = data.punchline;
    }
     catch(err){
         setup.textContent = "Failed to fetch joke 😢";
         punchLine.textContent = '';
         console.log(err);
    }
    finally{
        btn.disabled = false;
    }
}

btn.addEventListener('click',getJokes);