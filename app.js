var students = [];

function addData() {
  var name = document.getElementById("name").value.trim();
  var roll = document.getElementById("roll").value.trim();
  var sub1 = document.getElementById("sub1").value.trim();
  var sub2 = document.getElementById("sub2").value.trim();
  var sub3 = document.getElementById("sub3").value.trim();


  if (name === "" || roll === "" || sub1 === "" || sub2 === "" || sub3 === "") {
    alert("Please fill in all fields !");
    return; 
  }

  sub1 = +sub1;
  sub2 = +sub2;
  sub3 = +sub3;

  var total = sub1 + sub2 + sub3;
  var percent = (total / 300) * 100;

  var student = {
    name: name,
    roll: roll,
    total: total,
    percent: percent.toFixed(2),
    status: ""
  };

  if (percent >= 50) {
    student.status = "Pass";
  } else {
    student.status = "Fail";
  }

  students.push(student);

  document.getElementById("name").value = "";
  document.getElementById("roll").value = "";
  document.getElementById("sub1").value = "";
  document.getElementById("sub2").value = "";
  document.getElementById("sub3").value = "";

  alert("Student Added !");
}

function showData() {
  var tblBody = document.getElementById("tblBody");
  tblBody.innerHTML = "";

  for (var i = 0; i < students.length; i++) {
    var tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${students[i].name}</td>
      <td>${students[i].roll}</td>
      <td>${students[i].total}</td>
      <td>${students[i].percent}%</td>
      <td style="color:${students[i].status === "Pass" ? "green" : "red"}">
        ${students[i].status}
      </td>
    `;

    tblBody.appendChild(tr);
  }
}
