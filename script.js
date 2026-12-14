
function login() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (username.trim() !== "" && password.trim() !== "") {
        document.getElementById("login").style.display = "none";
        document.getElementById("website").style.display = "block";
    } else {
        alert("يرجى إدخال اسم المستخدم وكلمة المرور");
    }
}

function logout() {
    document.getElementById("website").style.display = "none";
    document.getElementById("login").style.display = "block";
}

function addTask() {
    const name = document.getElementById("taskName").value;
    const file = document.getElementById("taskFile").files[0];

    if (name.trim() === "" || !file) {
        alert("أدخل عنوان المهمة واختر ملفًا");
        return;
    }

    const task = document.createElement("div");
    task.className = "task";

    const title = document.createElement("strong");
    title.textContent = name;

    const fileInfo = document.createElement("p");
    fileInfo.textContent = "الملف: " + file.name;

    task.appendChild(title);
    task.appendChild(fileInfo);

    document.getElementById("taskList").appendChild(task);

    document.getElementById("taskName").value = "";
    document.getElementById("taskFile").value = "";
}
