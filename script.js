let accessKey = "BlL8o-KK2ntDrhph0ui47fL1w-nQmqDAZidwsoq0j10"

let mainBackground = document.getElementById('list')
let thumbline =document.getElementById('item')
let next = document.querySelector('.next-btn')
let prev = document.querySelector('.pre-btn')
console.log(mainBackground);

 let activeitem = 0;
 
let slieds = []
  

 const getImage = async ()=>{

    try{
           const respons = await fetch (`https://api.unsplash.com/photos/random?count=20&query=nature&client_id=${accessKey}`);

      if(!respons.ok){
         throw new Error("API problem, Upload static Data");
         
      }
      const data = await respons.json()
      slieds = data
    }
    catch(error){
      alert(error)
       slieds = fallbackData
    }
                
                
                
       photo_slide()          
                 
                
      }

  

let photo_slide = function(){

     slieds.forEach((image)=>{
      mainBackground.innerHTML += `
              <div class="item absolute inset-0 after:content-[''] after:absolute after:inset-0 after:bg-gradient-to-b from-transparent to-black">
            <img class=" block w-full h-full"  src="${image.urls.regular}" alt="${image.alt_description}">
            <div class="content absolute top-40 left-24 w-2/3 text-white">
                <h3 class="translate-y-10 animate-[wiggle_.5s_ease-in-out_forwards] blur-md tracking-[.35em] ">${image.user.first_name}</h3>
                <h1 class="translate-y-10 animate-[wiggle_.5s_.1s_ease-in-out_forwards] blur-md text-8xl mt-10 mb-10">${image.user.username}</h1>
                <p  class="translate-y-10 animate-[wiggle_.5s_.2s_ease-in-out_forwards] blur-md text-justify">${image.description}</p>
            </div>
        </div>
         
      `
      thumbline.innerHTML += `<div class="item w-40 h-60 shrink-0 cursor-pointer">
        <img class="w-full h-full object-cover rounded-lg brightness-50  " src="${image.urls.regular}" alt="${image.alt_description}">
        <div class="text relative text-white bottom-12 text-center w-full">${image.user.first_name}</div>
     </div>
      `
     })

     mainBackground.firstElementChild.classList.add('active')
     thumbline.firstElementChild.classList.add('thum-active')

      for (let index = 0; index <slieds.length; index++) {
   thumbline.children[index].addEventListener('click', ()=>{
     activeitem = index
     console.log(index);
     
     slider()
   })
  
 }


}

getImage()

 prev.addEventListener('click', ()=>{
      activeitem--
      if(activeitem == -1 ){
        activeitem = slieds.length - 1;
      }
      slider()
      
 })


 next.addEventListener('click', ()=>{
  activeitem++
  
  if(activeitem == slieds.length){
    activeitem = 0
  }
  
  slider()
  
})

function slider(){
    let bgActive = document.querySelector('.active')
    let thumActive = document.querySelector('.thum-active')

    bgActive.classList.remove('active');
    thumActive.classList.remove('thum-active')
    mainBackground.children[activeitem].classList.add('active')
    thumbline.children[activeitem].classList.add('thum-active')
} 







