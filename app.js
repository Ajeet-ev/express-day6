const express = require("express");

const app = express();

const students = [
    {
        id: 1,
        name: "Ajeet",
        role: "frontend"
    },
    {
        id: 2,
        name: "Rahul",
        role: "backend"
    },
    {
        id: 3,
        name: "Pooja",
        role: "frontend"
    },
    {
        id: 4,
        name: "Aman",
        role: "backend"
    },
    {
        id: 5,
        name: "Rohit",
        role: "frontend"
    }
];

 
app.get("/students",(req,res)=>{
     const role = req.query.role;
     const name = req.query.name;
     const sort =  req.query.sort;

     const page = Number(req.query.page || 1)
     const limit = Number(req.query.limit || 2)


      let result = [...students]

      if(role){
        result = result.filter((student)=>{
            return  student.role === role
        })
      }

      if(name){
        result = result.filter((student)=>{
             return student.name.toLocaleLowerCase().includes(name.toLowerCase())
        })
      }

      if(sort === "asc"){
         result = result.sort((a,b)=>{
              return a.name.localeCompare(b.name);
         })
      }

      if(sort === "desc"){
        result = result.sort((a,b)=>{
            return b.name.localeCompare(a.name)
        })
      }

      const totalstudents = result.length;

      const startIndex = (page-1) * limit;
      const endIndex = startIndex + limit; 

      const paginatedResult = result.slice(startIndex,endIndex)

      res.json({
        success:true,
        page:page,
        limit:limit,
        totalstudents:totalstudents,
        students:paginatedResult
      })
})

app.listen(3000,()=>{
    console.log("server is running on port 3000")
})