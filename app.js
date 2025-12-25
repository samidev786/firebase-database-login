if(JSON.parse(localStorage.getItem("isLogin")) == true){
  window.location.href = "./redirect.html";
}
function signUp(e){
    e.preventDefault()
let email = document.getElementById("email").value;
let password = document.getElementById("password").value;
let name = document.getElementById("name").value;
let age = document.getElementById("age").value;
let phone = document.getElementById("phone").value;
let passwordTester = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,10}$/;
let loader = document.getElementById("loadingGif");
let btn = document.getElementById("submitBtn");
if(email =="" || password ==""){
 Toastify({
  text: "Email or Password cant be empty!",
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
  text: "Email must includes @!",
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
else if(passwordTester.test(password) == true){
loader.style.display = "inline";
btn.style.display = "none";
const auth = firebase.auth();
const database = firebase.database();
let user = {
  name :name,
  age:age,
  phone:phone,
  email:email,
  password:password,
};
database.ref("users").push(user);
auth.createUserWithEmailAndPassword(email,password)
.then((firebaseData)=>{
  Toastify({
  text: "Sign Up Successfull!",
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
    window.location.href = "login.html"
  },2000)
}).catch((err)=>{
  loader.style.display = "none";
btn.style.display = "inline";
 alert(err)
})
}
else{
    Toastify({
  text: "Enter correct Data!",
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
}

