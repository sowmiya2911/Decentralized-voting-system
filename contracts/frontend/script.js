
async function login() {
    let voterId = document.getElementById("voterId").value;
    let password = document.getElementById("password").value;
    let message = document.getElementById("message");

    if (voterId.trim() === "" || password.trim() === "") {
        message.innerHTML = "Please enter Voter ID and Password";
        return;
    }

    try {
        let response = await fetch(
            `http://127.0.0.1:8000/login?voter_id=${encodeURIComponent(voterId)}&password=${encodeURIComponent(password)}`
        );

        let data = await response.json();

        if (response.ok) {
            localStorage.setItem("token", data.token);
            localStorage.setItem("role", data.role);

            alert("Login Successful!");
            window.location.href = "candidates.html";
        } else {
            message.innerHTML = data.detail || "Login failed";
        }

    } catch (error) {
        message.innerHTML = "Backend connection failed";
        console.error(error);
    }
}
