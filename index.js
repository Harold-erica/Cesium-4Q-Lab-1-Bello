function validateForm() {

    let user = document.forms["user-form"]["user"].value;

    if (user.trim() === "") {
        alert("Name is required!");
        return false;
    }

    return true;
}