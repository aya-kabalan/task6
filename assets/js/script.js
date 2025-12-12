let products=JSON.parse(localStorage.getItem("products")) || []
let searchIN=document.querySelector(".search")
let search=document.querySelector(".button")
let product=document.querySelector(".product")
let price=document.querySelector(".price")
let view=document.querySelector(".view")
let cards=document.querySelector(".cards")
let next=document.getElementById("next")
let prev=document.getElementById("prev")

const displayProduct = (productsToShow) => {
    cards.innerHTML = ""
    productsToShow.forEach(product => {
        let card = document.createElement("div")
        card.classList.add("card")
        card.innerHTML =`
            <img src="${product.image}" alt="${product.name}">
            <p>${product.name}</p>
            <p>${product.price}</p>
            <p>${product.category}</p>`
        
        cards.appendChild(card)
    })
}
displayProduct(products)
product.addEventListener("change", () => {
    let filtered = products.filter(i => {
        return product.value === "All Products" || i.category === product.value
    });
    display(filtered)
})

price.addEventListener("change", () => {
    let sorted = [...products]
    if(price.value === "price low to up") {
        sorted.sort((a,b) => a.price- b.price)
    } else {
        sorted.sort((a,b) => b.price - a.price)
    }
    displayProduct(sorted)
})

view.addEventListener("click",()=>{
    displayProduct(products)
})

search.addEventListener("click",()=>{
    let matching=searchIN.value.toUpperCase()
    let filtered=products.filter(i=>
        i.name.toUpperCase().includes(matching))
        displayProduct(filtered)
})

let cont=0
prev.addEventListener("click",() =>{
    const slides=document.querySelectorAll(".cards .card")
    if(cont==0){
        cont= slides.length-1
    }else{
        cont--
    }
    moveslide(cont)
}
)

next.addEventListener("click",() =>{
    const slides=document.querySelectorAll(".cards .card")
    if(cont==slides.length-1){
        cont=0
    }else{
        cont++
    }
    moveslide(cont)
}
)
const moveslide = (cont) =>{
    const slide=document.querySelector(".card")
    const style=getComputedStyle(slide)
    const slideWidth=slide.offsetWidth + parseInt(style.marginLeft) +  parseInt(style.marginRight)
        cards.style.transform=` translateX(-${cont*slideWidth}px)`
    
}



