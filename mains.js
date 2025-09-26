function validation(){
    var name = document.getElementById("name").value;
    var user = document.getElementById("user").value;
    var pass = document.getElementById("pass").value;
    var confirmpass = document.getElementById("conpass").value;
    var mobilenumber = document.getElementById("mobilenumber").value;
    var emails = document.getElementById("emails").value;

    if (name == "") {
        document.getElementById("Name").innerHTML = " ** Please fill the name field";
        return false;
    }

    if (emails == "") {
        document.getElementById("emailids").innerHTML = " ** Please fill the email field";
        return false;
    }
    if (emails.indexOf("@") <= 0) {
        document.getElementById("emailids").innerHTML = " ** Invalid Email";
        return false;
    }
    if (emails.charAt(emails.length - 4) != "." && emails.charAt(emails.length - 3) != ".") {
        document.getElementById("emailids").innerHTML = " ** Invalid Email";
        return false;
    }

    if (user == "") {
        document.getElementById("Usernames").innerHTML = " ** Please fill the username field";
        return false;
    }
    if (user.length < 3 || user.length > 20) {
        document.getElementById("Usernames").innerHTML = " ** Username length must be between 3 and 20";
        return false;
    }
    if (!isNaN(user)) {
        document.getElementById("Usernames").innerHTML = " ** Only characters are allowed";
        return false;
    }

    if (pass == "") {
        document.getElementById("Passwords").innerHTML = " ** Please fill the password field";
        return false;
    }
    if (pass.length < 5 || pass.length > 20) {
        document.getElementById("Passwords").innerHTML = " ** Password length must be between 5 and 20";
        return false;
    }
    if (pass !== confirmpass) {
        document.getElementById("confrmpass").innerHTML = " ** Passwords do not match";
        return false;
    }

    if (mobilenumber == "") {
        document.getElementById("mobileno").innerHTML = " ** Please fill the mobile number field";
        return false;
    }
    if (isNaN(mobilenumber)) {
        document.getElementById("mobileno").innerHTML = " ** Please enter digits only";
        return false;
    }
    if (mobilenumber.length !== 11) {
        document.getElementById("mobileno").innerHTML = " ** Mobile number must be 11 digits";
        return false;
    }
}
