if(JSON.parse(localStorage.getItem("isLogin")) == true){
  window.location.href = "./redirect.html";
}
function login(e){
  e.preventDefault();
let email = document.getElementById("email").value;
let password = document.getElementById("password").value;
let loader = document.getElementById("loadingGif");
let btn = document.getElementById("submitBtn");
if(email == "" || password == ""){
 Toastify({
  text: "Email or password cant be empty!",
  duration: 3000,
  // destination: "https://github.com/apvarun/toastify-js",
  newWindow: true,
  close: true,
  gravity: "top", // `top` or `bottom`
  position: "left", // `left`, `center` or `right`
  stopOnFocus: true, // Prevents dismissing of toast on hover
  style: {
    background: "linear-gradient(to right, #00b09b, #96c93d)",
  },
  onClick: function(){} // Callback after click
}).showToast();
}
else if(!email.toString().includes("@")){
   Toastify({
  text: "Email must include @!",
  duration: 3000,
  // destination: "https://github.com/apvarun/toastify-js",
  newWindow: true,
  close: true,
  gravity: "top", // `top` or `bottom`
  position: "left", // `left`, `center` or `right`
  stopOnFocus: true, // Prevents dismissing of toast on hover
  style: {
    background: "linear-gradient(to right, #00b09b, #96c93d)",
  },
  onClick: function(){} // Callback after click
}).showToast();
}
else{
  loader.style.display = "inline";
btn.style.display = "none";
const auth = firebase.auth();
auth.signInWithEmailAndPassword(email,password)
.then((firebaseData)=>{
  localStorage.setItem("isLogin",true)
  Toastify({
  text: "Login Successfull!",
  duration: 3000,
  // destination: "https://github.com/apvarun/toastify-js",
  newWindow: true,
  close: true,
  gravity: "top", // `top` or `bottom`
  position: "left", // `left`, `center` or `right`
  stopOnFocus: true, // Prevents dismissing of toast on hover
  style: {
    background: "linear-gradient(to right, #00b09b, #96c93d)",
  },
  onClick: function(){} // Callback after click
}).showToast();

  setTimeout(function(){
    loader.style.display = "none";
btn.style.display = "inline";
    window.location.href = "redirect.html"
  },2000)
}).catch((err)=>{
  loader.style.display = "none";
btn.style.display = "inline";
alert(err.message)
})
}
}

