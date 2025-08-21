let icon = document.querySelector('.icon')
let circle = document.querySelector('.circle')
let iconBar = document.querySelector('.icon-bar')
let nav_list = document.querySelector('.nav-list')
let header = document.querySelector('.header')
let topBtn = document.querySelector('.top')
let hero_banner = document.querySelector('.hero-banner')
let hero_info = document.querySelector('.hero-info')

// windo load
// let scrollHero = hero.offsetTop;
window.addEventListener('load', () =>{
    hero_banner.classList.add('active')
    hero_info.classList.add('active')
})


// when clikc bar
iconBar.addEventListener('click' , () =>{
    nav_list.classList.toggle('show')
})

// dark light mode
icon.addEventListener('click' , () =>{
    circle.classList.toggle('right')
    document.body.classList.toggle('dark-theme')
})

window.addEventListener('scroll' , () =>{

    // add class for header shadow
    if(scrollY >= 5){
        header.classList.add('shadow')
    }else{
        header.classList.remove('shadow')
    }

    // show button top
    if(scrollY >= 100){
        topBtn.classList.add('show')
    }else{
        topBtn.classList.remove('show')
    }

    // animation element
    let scrollMy = window.scrollY

    // share section
    let share = document.querySelector('.share')
    let share_info = share.querySelector('.share-info')
    let shareScrollTop = share.offsetTop - share.offsetHeight

    if(scrollMy >= shareScrollTop){
        share_info.classList.add('active')
    }

    // decorations section
    let decorations = document.querySelector('.decorations')
    let boxs = decorations.querySelectorAll('.box')
    let decorationsScrollTop = decorations.offsetTop - decorations.offsetHeight

    if(scrollMy >= decorationsScrollTop){
        boxs.forEach((box) => {
            box.classList.add('active')
        })
    }

    // accessory section
    let accessory = document.querySelector('.accessory')
    let accessoryBoxs = accessory.querySelectorAll('.box')
    let accessoryScrollTop = accessory.offsetTop - accessory.offsetHeight + 100

    if(scrollMy >= accessoryScrollTop){
        accessoryBoxs.forEach((box) => {
            box.classList.add('active')
        })
    }

    // accessory section
    let send = document.querySelector('.send')
    let form_send = send.querySelector('.form-send')
    let send_banner = send.querySelector('.send-banner')
    let sendScrollTop = send.offsetTop - send.offsetHeight + 100

    if(scrollMy >= sendScrollTop){
       form_send.classList.add('active')
        send_banner.classList.add('active')
    }

})