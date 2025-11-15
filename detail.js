console.log("受講生詳細 JS動作テスト");

function loadStudentDetail() {
  const params = new URLSearchParams(window.location.search);
  const studentId = params.get("id");

  if (!studentId) {
    alert("受講生IDが指定されていません");
    return;
  }

  fetch(`http://localhost:8080/student/${studentId}`)
    .then(res => res.json())
    .then(data => {
      console.log(data);

      const student = data.student;
      const courses = data.studentCourseList || [];

      const infoTable = document.querySelector("#student-info-table tbody");
      infoTable.innerHTML = `
        <tr><th>ID</th><td>${student.id}</td></tr>
        <tr><th>名前</th><td>${student.name}</td></tr>
        <tr><th>カナ名</th><td>${student.kanaName}</td></tr>
        <tr><th>ニックネーム</th><td>${student.nickname || "-"}</td></tr>
        <tr><th>メール</th><td>${student.email}</td></tr>
        <tr><th>地域</th><td>${student.area}</td></tr>
        <tr><th>年齢</th><td>${student.age}</td></tr>
        <tr><th>性別</th><td>${student.sex}</td></tr>
      `;

      const courseList = document.querySelector("#course-list");
      courseList.innerHTML = "";

      if (courses.length === 0) {
        const li = document.createElement("li");
        li.textContent = "-";
        courseList.appendChild(li);
      } else {
        courses.forEach(course => {
          const li = document.createElement("li");
          li.textContent = course.courseName;
          courseList.appendChild(li);
        });
      }
    })
    .catch(err => console.error("API呼び出しエラー:", err));
}

window.addEventListener("DOMContentLoaded", loadStudentDetail);
