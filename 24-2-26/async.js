const main=document.getElementById("container")

async function product() {
    try{
        const url=await fetch("https://fakestoreapi.com/products")
        if (!url.ok){
            throw new Error("Network error")
        }
        const res=await url.json()
        displayproduct(res)
    }
    catch(error){
        console.log(error)
        main.innerHTML="<p>Failed to fetch </p>"
    }
}

function displayproduct(res){
    res.map(prod=>{
        const card=document.createElement("div")
        card.classList.add("card")
        card.innerHTML=` <div>${prod.title}</div>
    <img src="${prod.image}" alt="${prod.title}">
    <p>${prod.rating.rate}(${prod.rating.count})</p>
    <p>${prod.price}</p>`
    main.appendChild(card)
    })
     
}
product()
