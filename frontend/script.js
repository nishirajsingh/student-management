let lsbtn = document.querySelector(".ls") 
let acbtn = document.querySelector(".ac") 
let iacbtn = document.querySelector(".iac")
let cntbtn = document.querySelector(".cnt")

function showTable(data) {
    let table = document.querySelector(".table")
    table.innerHTML = `<tr><th>ID</th><th>name</th><th>course</th><th>status</th></tr>`
    data.forEach((s) => {
        table.innerHTML += `<tr><td>${s.id}</td><td>${s.name}</td><td>${s.course}</td><td>${s.status}</td></tr>`
    })
}

lsbtn.addEventListener("click",()=>{
    fetch("http://localhost:3000/api/students").then((res)=>res.json()).then((data)=>showTable(data))
})
acbtn.addEventListener("click",()=>{
    fetch("http://localhost:3000/api/students/active").then((res)=>res.json()).then((data)=>showTable(data))
})
iacbtn.addEventListener("click",()=>{
    fetch("http://localhost:3000/api/students/inactive").then((res)=>res.json()).then((data)=>showTable(data))
})
cntbtn.addEventListener("click",()=>{
    fetch("http://localhost:3000/api/students/count").then((res)=>res.json()).then((data)=>{
        document.querySelector(".total").textContent = `Total Students: ${data.count}`
    })
})