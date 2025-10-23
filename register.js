console.log("登録ページ：JS動作テスト");

document.querySelector("#student-form").addEventListener("submit",function(e){
  e.preventDefault();

  const name = document.querySelector("#name").value;
  const email = document.querySelector("#email").value;
  const courseName = document.querySelector("#courseName").value;

  const requestBody = {
  student: {
    name: name,
    kanaName: "テストカナ",
    nickname: "テストニックネーム",
    email: email,
    area: "東京",
    age: 20,
    sex: "男",
    remark: "",
    deleted: false
  },
  studentCourseList: [
    {
      studentId: "temp",
      courseName: courseName,
      startAt: "2025-10-20T00:00:00",
      endAt: "2025-12-31T00:00:00",
      applicationStatus: {
        id: "temp",
        studentCourseId: 0,
        statusId: 1,
        status: "仮申込",
        statusType: "仮申込"
      }
    }
  ]
};

fetch("http://localhost:8080/registerStudent", {
  method: "POST",
  headers: {"Content-Type":"application/json"},
  body:JSON.stringify(requestBody)
})
.then(res =>{
  if(!res.ok)throw new Error("登録に失敗しました");
  return res.json();
})
.then(data =>{
  alert("登録が完了しました");
  window.location.href = "index.html";
})
.catch(err => console.error("API呼び出しエラー:", err));
});