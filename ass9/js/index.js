
var productNameInput = document.getElementById("bookmarkName");
var productUrlInput = document.getElementById("bookmarkURL");
var boxModal = document.querySelector(".box-info"); 
var productList;
if(localStorage.getItem("products")==null){
  productList=[];
}
else{
  productList=JSON.parse(localStorage.getItem("products"));
  display(productList)
}
function addproduct() {
  if(productNameInput.classList.contains("is-valid") && 
     productUrlInput.classList.contains("is-valid")) {
    
    var product = {
      code: productNameInput.value,
      Url: productUrlInput.value, 
    };
    
    productList.push(product);
    localStorage.setItem("products", JSON.stringify(productList));
    clear();
    display(productList);
  }
  else {
    showModal(); 
  }
}

function clear(){
    productNameInput.value="";
    productUrlInput.value="";
    productNameInput.classList.remove("is-valid","is-invalid");
    productUrlInput.classList.remove("is-valid","is-invalid");
}

function display(arr){
    var cartona="";
    for(var i=0; i<arr.length; i++) {
        cartona += `
            <tr>
                <td>${arr[i].code}</td>
                <td>${arr[i].Url}</td>              
                <td>
                    <button onclick="visitWebsite('${arr[i].Url}')" class="btn btn-visit">
                        <i class="fa-solid fa-eye pe-2"></i>Visit
                    </button>
                </td>
                <td>
                    <button onclick="deleteproduct(${i})" class="btn btn-delete">
                        <i class="fa-solid fa-trash-can"></i>Delete
                    </button>
                </td>
            </tr>`;
    }
    document.getElementById("tableContent").innerHTML=cartona;
}

function deleteproduct(deleteindex){
    productList.splice(deleteindex,1);
    localStorage.setItem("products",JSON.stringify(productList));
    display(productList);
}

function visitWebsite(url) {
    if(!url.startsWith("http")) {
        url = "https://" + url;
    }
    window.open(url, "_blank");
}
function validateInputs(element) {
    var regex = {
        bookmarkName: /^[A-Za-z0-9 ]{3,20}$/,
        bookmarkURL: /^(https?:\/\/)?(www\.)?[\w-]+\.[a-z]{2,}(\/.*)?$/i
    };
    
    if(regex[element.id].test(element.value)) {
        element.classList.add("is-valid");
        element.classList.remove("is-invalid");
        return true;
    } else {
        element.classList.add("is-invalid");
        element.classList.remove("is-valid");
        return false;
    }
}

function validateForm() {
    const validName = validateInputs(productNameInput);
    const validUrl = validateInputs(productUrlInput);
    return validName && validUrl;
}
function showModal() {
    boxModal.classList.remove("d-none");
}
function closeModal() {
    boxModal.classList.add("d-none");
}
document.getElementById("closeBtn").addEventListener("click", closeModal);
document.addEventListener("keydown", function(e) {
    if(e.key == "Escape") closeModal();
});
boxModal.addEventListener("click", function(e) {
    if(e.target === boxModal) closeModal();
});