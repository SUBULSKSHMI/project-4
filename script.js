document.getElementById("myForm").addEventListener("submit", function(e){

    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();

    document.getElementById("nameError").innerHTML="";
    document.getElementById("emailError").innerHTML="";
    document.getElementById("passwordError").innerHTML="";
    document.getElementById("success").innerHTML="";

    let valid=true;

    if(name===""){
        document.getElementById("nameError").innerHTML="Name is required";
        valid=false;
    }

    let emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailPattern.test(email)){
        document.getElementById("emailError").innerHTML="Enter valid email";
        valid=false;
    }

    let passwordPattern=
    /^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[!@#$%^&*]).{8,}$/;

    if(!passwordPattern.test(password)){
        document.getElementById("passwordError").innerHTML=
        "Password must contain Uppercase, Lowercase, Number & Special Character";
        valid=false;
    }

    if(valid){
        document.getElementById("success").innerHTML=
        "Form Submitted Successfully!";
    }

});