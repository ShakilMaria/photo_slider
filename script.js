let accessKey = "PCjDhv5_3CdCBCnqn6ZhoB3ckAsPmfs_v_u1f28Ljoo"

let mainBackground = document.getElementById('list')
let thumbline =document.querySelectorAll('.thumbline .item')
let next = document.querySelector('.next-btn')
let prev = document.querySelector('.pre-btn')

 let activeitem = 0;
 

  

 const getImage = async ()=>{
                const respons = await fetch (`https://api.unsplash.com/photos/random?count=20&query=nature&client_id=${accessKey}`);
                const data = await respons.json()
                 console.log(data);
                 console.log(mainBackground);
                 
                 data.map((image)=>{
                      // console.log(image.alt_description);
                      // console.log(image.description);
                      console.log(image.urls.regular);
                    
                      
                      
                 })
                
      }

      getImage()





 prev.addEventListener('click', ()=>{
      activeitem = activeitem + 1
      if(activeitem>= itemlenght){
        activeitem = 0
      }
      slider()
      console.log(activeitem);
 })


 next.addEventListener('click', ()=>{
  activeitem = activeitem - 1
  console.log(activeitem);
  if(activeitem == -1){
    activeitem = itemlenght -1
  }
  console.log(activeitem);
  slider()
  
})

function slider(){
    let bgActive = document.querySelector('.active')
    let thumActive = document.querySelector('.thum-active')

    bgActive.classList.remove('active');
    thumActive.classList.remove('thum-active')
    mainBackground[activeitem].classList.add('active')
    thumbline[activeitem].classList.add('thum-active')
} 

 for (let index = 0; index <thumbline.length; index++) {
   thumbline[index].addEventListener('click', ()=>{
     activeitem = index
     console.log(index);
     slider()
   })
  
 }







