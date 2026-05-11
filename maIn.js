function loginCheck() {
    var userVal = document.getElementById('usernameInput').value;
    var passVal = document.getElementById('passwordInput').value;

    // Correct Credentials (UPDATED)
    var correctID = "AyanokojiKiyotaka";
    var correctPass = "WhiteRoom";

    switch (userVal === correctID) {
        case true: 
            if (passVal === correctPass) {
                window.alert("Identity Verified. Welcome to the ANHS Database.");
                window.location.href = "notebooks.html"; 
            } else {
                window.alert("Access Denied: Incorrect Password.");
            }
            break;
        case false:
            window.alert("Access Denied: Invalid Student ID.");
            break;
    }
}