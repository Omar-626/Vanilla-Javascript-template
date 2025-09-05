let colors = document.querySelectorAll(`.colors-list li`)

// local storage with theme color

let mainColor = localStorage.getItem(`color`)

if(mainColor) {
    console.log(`Local storage is OK`)
        document.documentElement.style.setProperty(`--main-color`, mainColor)   
        colors.forEach(color => {
        color.classList.remove(`active`)
        if(color.dataset.color === mainColor) {
            color.classList.add(`active`)
        }
    })
}

//  Change background randomly
let landingPageImg = document.querySelector(`.landing-page .overlay img`)

let imgSrc = landingPageImg.src

window.onload = function() {
    let randomNum = Math.ceil(Math.random() * 7)
    landingPageImg.src = imgSrc.replace(`img1`, `img${randomNum}`)
}



setInterval (() => {
    let randomNum = Math.ceil(Math.random() * 7)
    landingPageImg.src = imgSrc.replace(`img1`, `img${randomNum}`)
}, 7000)


// Change color

let colorsButton = document.getElementById(`colorsButton`)
let colorEditor = document.getElementById(`colorEditor`)

colorsButton.onclick = function() {
    colorEditor.classList.toggle(`open`)
}

colorEditor.addEventListener(`click`, (e) => {
    e.stopPropagation()
})


colors.forEach(color => {
    color.addEventListener(`click`, (e) => {
        colors.forEach(color => {
        color.classList.remove(`active`)
    })
        e.target.classList.add(`active`)
        document.documentElement.style.setProperty(`--main-color`, e.target.dataset.color)
        localStorage.setItem(`color`, e.target.dataset.color)
    })
})





// document.addEventListener("scroll", () => {
//   const skillsSection = document.querySelector(".skills");

//   // أعلى العنصر من بداية الصفحة
//   const sectionTop = skillsSection.offsetTop;
//   // ارتفاع العنصر
//   const sectionHeight = skillsSection.offsetHeight;
//   // أسفل العنصر = بدايته + ارتفاعه
//   const sectionBottom = sectionTop + sectionHeight;

//   // أسفل نافذة العرض (الجزء الظاهر من الصفحة)
//   const viewportBottom = window.scrollY + window.innerHeight;

//   // لو أسفل نافذة العرض وصل أو عدّى أسفل العنصر
//   if (viewportBottom >= sectionBottom) {
//     console.log("OK");
//   }
// });



let skillsSection = document.querySelector(`.skills`)
let progressBars = document.querySelectorAll(`.skills-progress .box .progress .progress-line`)

window.onscroll = function() {
    if(window.scrollY + window.innerHeight >= skillsSection.offsetTop + skillsSection.offsetHeight) {
        progressBars.forEach(bar => {
            bar.style.width = bar.dataset.progress
            bar.innerText = bar.dataset.progress
        })
    }
}

// Create popup image with gallery images

// let galleryImgs = document.querySelectorAll(`.gallery img`)

// galleryImgs.forEach(img => {
//     img.addEventListener(`click`, (e) => {
//         let galleryOverlay = document.createElement(`div`)
//         galleryOverlay.className = `popup-overlay`
//         document.body.appendChild(galleryOverlay)

//         let popupBox = document.createElement(`div`)
//         popupBox.className = `popup-box`

//         let popupImg = document.createElement(`img`)
//         popupImg.src = img.src
//         popupBox.appendChild(popupImg)
//         document.body.appendChild(popupBox)


//     })
// })



let galleryImgs = document.querySelectorAll(`.gallery img`)
        let galleryOverlay = document.createElement(`div`)
        galleryOverlay.className = `popup-overlay`
        let popupBox = document.createElement(`div`)
        popupBox.className = `popup-box`
        let popupImg = document.createElement(`img`)

galleryImgs.forEach(img => {
    img.addEventListener(`click`, (e) => {
        document.body.appendChild(galleryOverlay)
        popupImg.src = img.src
        popupBox.appendChild(popupImg)
        document.body.appendChild(popupBox)
    })
})

// Exit button for popup image

let exitBtn = document.createElement(`button`)
exitBtn.innerText = `X`
exitBtn.className = `exit-btn`
popupBox.appendChild(exitBtn)
exitBtn.onclick = function() {
    document.body.removeChild(galleryOverlay)
    document.body.removeChild(popupBox)
}


// let a = document.getElementById(`aaa`)

// a.onclick = function() {
//     window.scrollTo(0, 0);
// }


// scroll to top

    let scrollBtn = document.getElementById("backToTop");

let scrollFunc = function () {
    if (window.scrollY > 500 || document.body.scrollTop > 500 || document.documentElement.scrollTop > 500) {
        scrollBtn.style.display = "flex";
    } else {
        scrollBtn.style.display = "none";
    }
    };

    window.addEventListener(`scroll`, scrollFunc)

    scrollBtn.onclick = function () {
    window.scrollTo(0, 0);
    };

    /// check phone number validation

    let form = document.getElementById(`form`)
let phone = document.getElementById(`phone`)
let invalid = document.getElementById(`invalid`)



form.onsubmit = function () {
    let numberRegex = /^(0*|20|\+20)*(10|11|12|15)\d{8}$/
    let validation = numberRegex.test(phone.value)
    if(validation === true){
        invalid.style.display = `none`
        return true
    }else{
        invalid.style.display = `block`
        return false
    }
}


//// Responsive & burger menu

let burger = document.getElementById(`burger`)
let burgerMenu = document.getElementById(`burgerMenu`)

burgerMenu.addEventListener(`click`, (e) => {
    e.stopPropagation()
})


burger.addEventListener(`click`, (e) => {
    burgerMenu.classList.toggle(`open`)
})

document.addEventListener(`click`, (e) => {
    if(e.target !== burgerMenu && e.target !== burger && e.target !== colorEditor) {
        burgerMenu.classList.remove(`open`)
        colorEditor.classList.remove(`open`)
    }
})

