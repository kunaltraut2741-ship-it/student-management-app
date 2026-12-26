let students = JSON.parse(localStorage.getItem("students")) || [];

function addStudent(){
  let name = document.getElementById("name").value;
  let course = document.getElementById("course").value;
  let marks = document.getElementById("marks").value;

  if(name == "" || course == "" || marks == ""){
    alert("Sagla bhar");
    return;
  }

  students.push({name, course, marks});
  localStorage.setItem("students", JSON.stringify(students));

  document.getElementById("name").value = "";
  document.getElementById("course").value = "";
  document.getElementById("marks").value = "";

  showStudents();
}

function deleteStudent(i){
  students.splice(i,1);
  localStorage.setItem("students", JSON.stringify(students));
  showStudents();
}

function showStudents(){
  let search = document.getElementById("search").value.toLowerCase();
  let list = document.getElementById("list");
  list.innerHTML = "";

  students.forEach(function(s,i){
    if(s.name.toLowerCase().includes(search)){
      list.innerHTML += `
      <div class="student">
        <div>
          <b>${s.name}</b><br>
          ${s.course} - ${s.marks} marks
        </div>
        <button class="delete" onclick="deleteStudent(${i})">Delete</button>
      </div>`;
    }
  });
}

showStudents();