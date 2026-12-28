// ساخت متغیر ها
const itemes = JSON.parse(localStorage.getItem("product")) || [];
let count = itemes.length > 0 ? Math.max(...itemes.map(item => item.id)) + 1 : 1;

// فراخوانی dom
let getItem = document.getElementById("getItem");
let getItem2 = document.getElementById("getItem2");
let sabt = document.getElementById("sabt");
let sabt2 = document.getElementById("sabt2");
let natige = document.querySelector(".natige");
let massage = document.getElementById("massage");

let counter = document.getElementById("conproduct");
let counter2 = document.getElementById("conproduct2");

let searchItem = document.getElementById("searchItem");
let search = document.getElementById("search");
let searchCont = document.getElementById("search-cont");
let massageSearch = document.getElementById("massageSearch");

let del= document.querySelectorAll("delete");

let alerti = document.getElementById("alertBox");
let openSearch = document.getElementById("openSearch");


function addTOItem(){
    let value = getItem.value || getItem2.value;

    if(value.trim() === ""){
        alerti.innerHTML = `
            <div class="alert alert-danger" role="alert">
                There is no data.
            </div>
        `      
        setTimeout(() => {
            let alert = bootstrap.Alert.getOrCreateInstance(
                alerti.querySelector(".alert")
            );

            alert.close();

        }, 2000);

        return
    }

    let product = {
        id : count,
        name : "",
        tarikh : new Date()
    }

    product.name = value ; 

    itemes.push(product);
    localStorage.setItem("product",JSON.stringify(itemes));

    getItem.value = "";
    getItem2.value = "";

    count++

    alerti.innerHTML = `
        <div class="alert alert-success" role="alert">
            An item was added.
        </div>
    `      
    setTimeout(() => {
        let alert = bootstrap.Alert.getOrCreateInstance(
            alerti.querySelector(".alert")
        );

        alert.close();

    }, 2000);

    nama();
    tedad();
}

sabt.addEventListener("click" , addTOItem);
sabt2.addEventListener("click" , addTOItem);
function nama(){

    natige.innerHTML = "";

    manageMassage();

    let result = itemes.map((item) => {

    let date = new Date(item.tarikh);

    let showDate = date.toLocaleDateString("en-GB");

    let showTime = date.toLocaleTimeString("en-GB", {
        hour: "2-digit",
        minute: "2-digit"
    });

    return natige.innerHTML += `
        <div class="mt-3">
    <div class="container">
        <div class="row">
            <div class="col-12">
                <div class="item">

                    <div class="item-1 pt-2">
                        <h6>${item.id}</h6>
                        <h6>${item.name}</h6>

                        <small>
                            ${showDate} - ${showTime}
                        </small>
                    </div>

                    <div  class="wi makh-btnCont">
                        <button type="button" class="delete makh-btn" data-id="${item.id}">
                            Delete
                        </button>

                        <button type="button" class="edit makh-btn-color" data-id="${item.id}">
                            Edit
                        </button>
                    </div>

                </div>
            </div>
        </div>
    </div>
</div>
    `;
});

return result;
}

function manageMassage(){

    if(itemes.length === 0){
        massage.style.display = "flex";
        natige.style.display = "none";
    }
    else{
        massage.style.display = "none";
        natige.style.display = "flex";
    }

}

function tedad(){
    counter.innerHTML = itemes.length ;   
    counter2.innerHTML = itemes.length ;   
}

function sisi(){
    let value = searchItem.value;
    
    if(value.trim() === ""){
        massageSearch.innerText = "The field is empty";   
        massageSearch.style.color = "red";   
        return;       
    }


    let result = itemes.filter((item) =>{
        return item.name.toLowerCase().includes(value.toLowerCase())
    })

    if(result.length > 0){

        searchCont.innerHTML = "";
        massageSearch.style.display = "none"

        result.forEach((item) =>{
            searchCont.innerHTML += `
                <div class="mt-3">
                    <div class="continer">
                        <div class="row">
                            <div class="col-12">
                                <div class="item">
                                    <div class="item-1 pt-2">
                                        <h6>${item.id}</h6>
                                        <h6>${item.name}</h6>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `
        });
    }
    else{
        massageSearch.innerText = "هیچ داده ای وجود ندارد"
    }
}

search.addEventListener("click", sisi);


natige.addEventListener("click", (event) => {

    // بررسی می‌کنیم آیا روی دکمه Delete کلیک شده؟
    if (event.target.matches(".delete")) {

        // گرفتن شناسه محصول
        let id = Number(event.target.dataset.id);

        // حذف محصول از آرایه
        let result = itemes.filter((item) => {
            return item.id !== id;
        });

        // جایگزین کردن اطلاعات آرایه
        itemes.length = 0;
        itemes.push(...result);

        // ذخیره تغییرات
        localStorage.setItem("product", JSON.stringify(itemes));

        // به‌روزرسانی صفحه
        nama();
        tedad();
    }

});

natige.addEventListener("click", (event) => {

    if (event.target.matches(".edit")) {

        let id = Number(event.target.dataset.id);

        let result = itemes.find((item) => {
            return item.id === id;
        });

        if (!result) return;

        let newName = prompt("Enter new Item name:", result.name);

        if (newName === null) return;

        if (newName.trim() === "") {
            alert("Item name cannot be empty!");
            return;
        }

        result.name = newName.trim();

        localStorage.setItem("product", JSON.stringify(itemes));

        alerti.innerHTML = `
            <div class="alert alert-success" role="alert">
                Editing completed.
            </div>
        `      
        setTimeout(() => {
            let alert = bootstrap.Alert.getOrCreateInstance(
                alerti.querySelector(".alert")
            );

            alert.close();

        }, 2000);


        nama();
        tedad();
    }
});

openSearch.addEventListener("click", () => {

    let offcanvasElement = document.getElementById("offcanvasExample");
    let modalElement = document.getElementById("staticBackdrop");

    let offcanvas = bootstrap.Offcanvas.getInstance(offcanvasElement);
    let modal = new bootstrap.Modal(modalElement);

    offcanvasElement.addEventListener("hidden.bs.offcanvas", () => {
        modal.show();
    }, { once: true });

    offcanvas.hide();
});

nama();
tedad();