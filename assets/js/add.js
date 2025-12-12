let nameP=document.getElementById("name")
let price=document.getElementById("price") 
let category=document.getElementById("category")
let image=document.getElementById("image")
let add=document.getElementById("addBtn")
let edit=document.getElementById("saveBtn")
let body=document.getElementById("table-body")
let products=JSON.parse(localStorage.getItem("products")) || []
let editI=null
const displayProduct=()=>{
    body.innerHTML=""
    products.forEach((product,i)=>{
        let row = document.createElement("tr")
        row.innerHTML=`
            <td>${product.name}</td>
            <td>${product.price}</td>
            <td>${product.category}</td>
            <td><img src="${product.image}" alt="${product.name}" width="50"></td>
            <td>
                <button onclick="editProduct(${i})">edit</button>
                <button onclick="deleteProduct(${i})">delete</button>
            </td>`
            
        body.appendChild(row);

    })
}
add.addEventListener("click",()=>{
        if (!nameP.value ||  !price.value || !category.value || !image.value) {
            alert("Please fill all fields!")
            return }

    let product={
        name:nameP.value,
        price:price.value,
        category:category.value,
        image:image.value,}
    products.push(product)
    localStorage.setItem("products",JSON.stringify(products))
    displayProduct()

    nameP.value=""
    price.value=""
    category.value="clothes"
    image.value=""
})
const editProduct=(i)=>{
    editI=i
    nameP.value=products[i].name
    price.value=products[i].price
    category.value=products[i].category
    image.value=products[i].image
}
edit.addEventListener("click",()=>{
    if(editI!==null){
        products[editI].name=nameP.value
        products[editI].price=price.value
        products[editI].category=category.value
        products[editI].image=image.value
        localStorage.setItem("products",JSON.stringify(products))
        displayProduct()
        nameP.value=""
        price.value=""
        category.value="clothes"
        image.value=""
        editI=null
    }
})
const deleteProduct=(i)=>{
    products.splice(i,1)
    localStorage.setItem("products",JSON.stringify(products))
    displayProduct()

}
displayProduct()
