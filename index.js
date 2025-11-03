
const outPut = document.getElementById("joke-output")
const userBtn = document.getElementById("loadbutton")
const apiImage = document.getElementById("user-Image")


const chuckJokes = async () => {
    const response  = await fetch('https://api.chucknorris.io/jokes/random', {
          
        headers:{
            accept: "application/json"
        }

    })
       const json = await response.json()
        outPut.textContent = json.value
      
}

/*
const chuckImages = async () => {
    const imageViews = await fetch("")
}
*/

userBtn.addEventListener("click", ()=>{
     chuckJokes()
})

