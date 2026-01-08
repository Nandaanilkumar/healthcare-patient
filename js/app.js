function login() {
    // Get selected role
    const selectedRole = document.querySelector('input[name="role"]:checked').value;

    if (selectedRole === "patient") {
        window.location.href = "patient.html";
    } else if (selectedRole === "doctor") {
        window.location.href = "doctor.html";
    } else if (selectedRole === "lab") {
        window.location.href = "lab.html";
    } else if (selectedRole === "admin") {
        window.location.href = "admin.html";
    }
}
