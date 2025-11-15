console.log("JS動作テスト");

function loadStudents() {
  fetch("http://localhost:8080/studentList")
    .then((res) => res.json())
    .then((data) => {
      const tbody = document.querySelector("#student-table tbody");
      tbody.innerHTML = "";

      console.log(data);

      data.forEach((item, index) => {
        const student = item.student;
        const courses = item.studentCourseList || [];
        const displayId = index + 1;

        if (!courses || courses.length === 0) {
          const tr = document.createElement("tr");
          tr.innerHTML = `
          <td>${displayId}</td>
          <td><a href="detail.html?id=${student.id}">${student.name}</a></td>
          <td>${student.email}</td>
          <td>-</td>
        `;
          tbody.appendChild(tr);
        } else {
          courses.forEach((course) => {
            const tr = document.createElement("tr");
            tr.innerHTML = `
            <td>${displayId}</td>
            <td><a href="detail.html?id=${student.id}">${student.name}<a/></td>
            <td>${student.email}</td>
            <td>${course.courseName}</td>
          `;
            tbody.appendChild(tr);
          });
        }
      });
    })
    .catch((err) => console.error("API呼び出しエラー:", err));
}

window.addEventListener("DOMContentLoaded", loadStudents);
