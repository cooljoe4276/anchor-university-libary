// // document.addEventListener('DOMContentLoaded', function() {
// //     // Slideshow functionality
// //     const slides = document.querySelectorAll('.slide');
// //     let currentSlide = 0;

// //     function showSlide(index) {
// //         slides.forEach(slide => slide.classList.remove('active'));
// //         slides[index].classList.add('active');
// //     }

// //     function nextSlide() {
// //         currentSlide = (currentSlide + 1) % slides.length;
// //         showSlide(currentSlide);
// //     }

// //     // Show first slide
// //     showSlide(0);

// //     // Change slide every 5 seconds
// //     setInterval(nextSlide, 5000);
// // });

// // // scripts.js

// document.addEventListener("DOMContentLoaded", () => {
//     console.log("Library website loaded!");
  
//     // Toggle mobile menu
//     const toggleBtn = document.querySelector(".navbar-toggler");
//     const navMenu = document.querySelector(".navbar-collapse");
  
//     if (toggleBtn && navMenu) {
//       toggleBtn.addEventListener("click", () => {
//         navMenu.classList.toggle("show");
//       });
//     }
  
//     // Basic search function (for mock book catalog)
//     const searchInput = document.querySelector("#bookSearch");
//     const bookCards = document.querySelectorAll(".book-card");
  
//     if (searchInput) {
//       searchInput.addEventListener("input", (e) => {
//         const searchValue = e.target.value.toLowerCase();
  
//         bookCards.forEach((card) => {
//           const title = card.querySelector(".book-title").textContent.toLowerCase();
//           if (title.includes(searchValue)) {
//             card.style.display = "block";
//           } else {
//             card.style.display = "none";
//           }
//         });
//       });
//     }
//   });

// // Library Timer Functions
// function libraryTimer() {
//     const now = new Date();
//     const currentTime = now.getHours() * 100 + now.getMinutes();
    
//     // Library hours
//     const openingTime = 900;  // 9:00 AM
//     const closingTime = 2000; // 8:00 PM
    
//     // Check if it's a weekday (0 = Sunday, 6 = Saturday)
//     const isWeekday = now.getDay() > 0 && now.getDay() < 6;
    
//     if (isWeekday) {
//         // Opening bell
//         if (currentTime === openingTime) {
//             playBell('opening');
//             showNotification('Library is now open!');
//         }
//         // Closing warning (30 minutes before)
//         else if (currentTime === (closingTime - 30)) {
//             playBell('warning');
//             showNotification('Library will close in 30 minutes');
//         }
//         // Closing bell
//         else if (currentTime === closingTime) {
//             playBell('closing');
//             showNotification('Library is now closing');
//         }
//     }
// }

// function playBell(type) {
//     const audio = new Audio();
//     switch(type) {
//         case 'opening':
//             audio.src = 'sounds/opening-bell.mp3';
//             break;
//         case 'warning':
//             audio.src = 'sounds/warning-bell.mp3';
//             break;
//         case 'closing':
//             audio.src = 'sounds/closing-bell.mp3';
//             break;
//     }
//     audio.play();
// }

// function showNotification(message) {
//     if (!("Notification" in window)) {
//         alert(message);
//         return;
//     }

//     if (Notification.permission === "granted") {
//         new Notification("Library Alert", { body: message });
//     } else if (Notification.permission !== "denied") {
//         Notification.requestPermission().then(permission => {
//             if (permission === "granted") {
//                 new Notification("Library Alert", { body: message });
//             }
//         });
//     }
// }

// // Start the timer when the page loads
// document.addEventListener('DOMContentLoaded', function() {
//     // Check every minute
//     setInterval(libraryTimer, 60000);
    
//     // Request notification permission
//     if ("Notification" in window) {
//         Notification.requestPermission();
//     }
// });


function saveUser(){
    var nameField = document.querySelector(".name").value;
    var emailField = document.querySelector(".email").value;
    var phoneField = document.querySelector(".phone").value;
    var passwordField = document.querySelector(".password").value;

    var allUserData = { name: nameField, email: emailField, phone: phoneField, password:passwordField};

    var stringData = JSON.stringify(allUserData);

    localStorage.setItem("savedInfo", stringData);
}

var registerBtn = document.querySelector(".registerBtn");
if(registerBtn != null){
    registerBtn.onclick = saveUser;
}


function loginUser(){
    var emailLoginField = document.querySelector(".loginEmail").value;
    var passwordLoginField = document.querySelector(".loginPass").value;

    var retrievedUser = localStorage.getItem("savedInfo");
    var objectData = JSON.parse(retrievedUser);

    if(emailLoginField ==objectData.email && passwordLoginField ==objectData.password){
        location.href = "user field.html";
    }else{
        alert("Matric Number or password is incorrect");
    }
}

var loginBtn = document.querySelector(".loginBtn");
if(loginBtn != null){
    loginBtn.onclick = loginUser;
}
function saveContact(){
    var contactName = document.querySelector(".contactName").value;
    var phoneNo = document.querySelector(".phoneNo").value;
    
    var checkContacts = localStorage.getItem("contactData");
    if(checkContacts != null && checkContacts != ""){
        var objContacts = JSON.parse(checkContacts);
    }else{
        var objContacts = [];
    }
    var contactId = objContacts.length;


    var saveObj = {id: contactId, contactName: contactName, phone: phoneNo};
    
    objContacts[objContacts.length] = saveObj;
    var stringData = JSON.stringify(objContacts);
    localStorage.setItem("contactData",stringData);
}

function showContactForm(){
    var contactForm = document.querySelector(".contactForm");
    var contactView = document.querySelector(".contactView");

    contactForm.style.display = "block";
    contactView.style.display = "none";
}

var addContactBtn = document.querySelectorAll(".addContactBtn");
for(var c = 0; c < addContactBtn.length; c++){
    addContactBtn[c].onclick = function(){
        showContactForm();
        var updateContactBtn = document.querySelector(".updateContactBtn");
        updateContactBtn.style.display = "none";
        var saveContactBtn = document.querySelector(".saveContactBtn");
        saveContactBtn.style.display = "block";
    }
}

function viewContactlist(){
    var contactForm = document.querySelector(".contactForm");
    var contactView = document.querySelector(".contactView");

    contactForm.style.display = "none";
    contactView.style.display = "block";

}

var viewContactBtn = document.querySelectorAll(".viewContactBtn");

for(var v = 0; v < viewContactBtn.length; v++){
    viewContactBtn[v].onclick = viewContactlist;
}

var saveContactBtn = document.querySelector(".saveContactBtn");
if(saveContactBtn != null){
    saveContactBtn.onclick = saveContact;
}

function deleteContact(d, obj){

    console.log(d);
    console.log(obj);
    
    for(var f = 0; f < obj.length; f++){
        if(obj[f].id ==d){
            obj.splice(f, 1);
        }
    }
    var objString = JSON.stringify(obj);

    localStorage.setItem("contactData", objString);

}

function editContact(id, obj){
    var contactName = document.querySelector(".contactName");
    var phoneNo = document.querySelector(".phoneNo");
    var saveContactBtn = document.querySelector(".saveContactBtn");
    var updateContactBtn = document.querySelector(".updateContactBtn");
    for(var h = 0; h < obj.length; h++){
        if(obj[h].id ==id){
            var fetchedName = obj[h].contactName;
            var fetchedPhone = obj[h].phone;

            contactName.value = fetchedName;
            phoneNo.value = fetchedPhone;
 
            showContactForm();

            saveContactBtn.style.display = "none";
            updateContactBtn.style.display = "block";

            updateContactBtn.setAttribute("id", id);
        }
    }
}

function displayContact(){
    var contactList = document.querySelector(".contactList");
    var getContacts = localStorage.getItem("contactData");
    if(getContacts != null && getContacts != ""){
        var obj = JSON.parse(getContacts);
        // console.log(obj);

        contactList.innerHTML = "";
        for(var j = 0; j < obj.length; j++){
            contactList.innerHTML += "<li class='list-group-item'>" +
                                        "<p style='padding-left:10px;'>" + obj[j].contactName + "</p>" + 
                                        "<p style='padding-left:10px;'>" + obj[j].phone + "</p>" + 
                                        "<button type='button' id='" + obj[j].id + "' class='btn btn-dark    mx-2 editBtn'>Edit</button>" +
                                        "<a href='user field.html' id='" + obj[j].id + "' class='btn btn-dark deleteBtn'>Delete</a>"

                                    "</li>";
        }
    }else{
        contactList.innerHTML += "<li class='list-group-item'>There is no data to display</li>";
    }

    var deleteBtn = document.querySelectorAll(".deleteBtn");
    for(var d = 0; d < deleteBtn.length; d++){
        deleteBtn[d].onclick = function(){
            // console.log(this.id);
            deleteContact(this.id, obj);
        }
    }

    var editBtn = document.querySelectorAll(".editBtn");
    for(var g = 0; g < editBtn.length; g++){
        editBtn[g].onclick = function(){
            // console.log(this.id);
            editContact(this.id, obj);
        }
    }    
}

var contactPage = document.querySelector(".contactPage");

if(contactPage != null){
    contactPage.onload = displayContact;
}

function updateContact(){
    var updateContactBtn = document.querySelector(".updateContactBtn");
    var nameField = document.querySelector(".contactName").value;
    var phoneField = document.querySelector(".phoneNo").value;

    console.log("Get ID" + updateContactBtn.id);
    var getData = localStorage.getItem("contactData");

    var toObj = JSON.parse(getData);

    for(var b = 0; b < toObj.length; b++){
        if(toObj[b].id == updateContactBtn.id){
            toObj[b].contactName = nameField;
            toObj[b].phone = phoneField;

            var stringObj = JSON.stringify(toObj);
            localStorage.setItem("contactData", stringObj);
        }
    }
}

var updateContactBtn = document.querySelector(".updateContactBtn");
updateContactBtn.onclick = updateContact

function onloadShowList(){
    var contactForm = document.querySelector(".contactForm");

    contactForm.style.display = "none";
}

var getBody = document.querySelector("body");
getBody.onload = function(){

    displayContact();
    onloadShowList();
}





