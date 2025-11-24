let cofediv=document.getElementById('cofe-div')




function hendeldrawcofediv(){
    let cofes=JSON.parse(localStorage.getItem("cofes"))
    cofediv.innerHTML=''
    cofes.forEach(item => {
        cofediv.innerHTML+=`
           <div class="w-[276px] h-[310px] bg-[#F3F2F2] rounded-b-4xl rounded-l-4xl px-2 hover:scale-90">
                <img src="./img/${item.img}" alt="" class="m-auto relative bottom-6 h-25">
                <div class="bg-amber-300 rounded-4xl text-center w-40 m-auto ">
                    <h2>Tradicional</h2>
                </div>
                <div class="text-center spece-y-2">
                    <h1 class="font-bold">${item.name}</h1>
                    <p class="text-[#8D8686]">${item.description}</p>
                </div>

                <div class="flex items-center gap-4 p-2 mt-6">
                    <!-- Narx -->
                    <span class="text-gray-800 font-bold text-xl">${item.price}</span>

                    <!-- Miqdorni tanlash qismi -->
                    <div class=" items-center gap-2 bg-gray-100 rounded-lg px-2 py-1">
                        <button class="text-purple-500 text-xl font-bold px-2">−</button>
                        <span class="text-black font-medium w-4 text-center">1</span>
                        <button class="text-purple-500 text-xl font-bold px-2">+</button>
                    </div>

                    <!-- Savatcha tugmasi -->
                    <div class="bg-[#4B2995] p-2 rounded-2xl">
                        <a href="./sotuv.html">
                            <img src="./img/ShoppingCartSimple.png" alt="" class="hover:scale-150 hover:animate-pulse">
                        </a>
                    </div>

                </div>


            </div>
        
        `
    });
}

hendeldrawcofediv()