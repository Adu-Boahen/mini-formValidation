let createAccountPage = document.querySelector(".createAccountPage");
let goToSignInPageBtn = document.querySelector(".goToSignInPageBtn");
let createAccountForm = document.querySelector(".createAccountForm");
let Name = document.getElementById("userName");
let Email = document.getElementById("userEmail");
let Password = document.getElementById("userPassword");


let signInForm = document.querySelector(".signInForm");
let goToSignUpPageBtn = document.querySelector(".goToSignUpPageBtn");
let signInPage = document.querySelector(".signInPage");
let userEmailL = document.getElementById("userEmailL");
let userPasswordL = document.getElementById("userPasswordL");

//when user clicks on  sign in button to go to sign in form 
goToSignInPageBtn.addEventListener('click', (e) => {
    e.preventDefault();
    signInPage.style.left = "0px";
    createAccountPage.style.right = "-950px";
})

//when user clicks on sign up button to go to sign up form
goToSignUpPageBtn.addEventListener('click', (e) => {
    e.preventDefault();
    signInPage.style.left = "-950px";
    createAccountPage.style.right = "0px";
})

//when user clicks on a social media icon to log in with
function otherOptions() {
    alert('this feature is not available yes');
}

//*********=======================================================================================================================================================================
//when user submits create account form
createAccountForm.addEventListener("submit", (e) => {
    e.preventDefault();
    //getting form values for createAccount form
    let userName = Name.value;
    let userEmail = Email.value;
    let userPassword = Password.value;

    //form validation
    let form_data;
    function formValidation() {
        //if isn't empty, ifusername contain text and it's more than two characters
        if (/[a-z]/ig.test(userName) === false || userName.length < 2 || userName == " ") {
            alert('username not valid,must be more than 2 characters');
        }
        //if email isn't empty and it's valid
        else if (userEmail == " " || userEmail.indexOf("@") == -1 || userEmail.indexOf(".") == -1) {
            alert("email not valid")
        }
        //if password isn't empty and more than 4 characters
        else if (userPassword == "" || userPassword.length < 5) {
            alert('password is too short, must be more than 4 characters');
        } 
        //if password and contains text, digits and sybmols
        else if (/[a-z0-9]/ig.test(userPassword) === false || /[^a-z0-9]/.test(userPassword) === false) {
            alert('Password is not strong enough, must contain letters, numbers and symbols')

        }
        //if username and password does not include spaces
        else if(userName.includes(" ") || userPassword.includes(" ")){
            alert('username password must not include empty spaces')
        }
        //if it passes all validation checkpoints, then 
        else {
            //to formdata object
            form_data = new FormData(createAccountForm);

            //storing formdata to localstorage
            for (info of form_data) {
                localStorage.setItem(info[0], info[1])
            }
            alert("Account created Successfully!!!")
        }

    }
    formValidation();

})

//*********=======================================================================================================================================================================
//when user submits sign in form
signInForm.addEventListener("submit",(e)=>{
    e.preventDefault();

    //getting form values for sign in form
    let userEmail = userEmailL.value;
    let userPassword = userPasswordL.value;
    
    //form validation
    function formValidation() {
        //accessing stored email and password from sign up page
       let signUpEmail = localStorage.getItem("userEmail")
       let signUpPassword = localStorage.getItem("userPassword");
       let signUpName = localStorage.getItem("userName")

       //comparing sign in values with signup vales
       if(userEmail == signUpEmail && userPassword == signUpPassword){
        alert(`Congratulations!!!!,welcome back ${signUpName}`)
       }
       else{
        alert('check email or password')
       }
    }
    formValidation();

})










