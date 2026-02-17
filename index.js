const express = require("express");
const app = express();
app.use(express.json());

const Users=[
    {att:80,Uid:108706,total_sub:14,bonus:20,name:"Dax"},
    {att:80,Uid:108707,total_sub:14,bonus:20,name:"Dax1"},
    {att:80,Uid:108708,total_sub:14,bonus:20,name:"Dax2"},
    {att:80,Uid:108709,total_sub:14,bonus:20,name:"Dax3"},
    {att:80,Uid:108705,total_sub:14,bonus:20,name:"Dax4"}

]



// ------GET__METHOD---------
app.get('/user/:id',(req,res)=>{
    const userid=Number(req.params.id);
    const user=Users.find(u =>u.Uid===userid)
    res.json(user);
})



// -------POST___METHOD---------
app.post("/userd", (req, res) => {
    const data = req.body;
    Users.push(data);
    console.log(Users);

    res.send("Data received successfully");
});




// -------PUT__MMETHOD----------
app.put("/users/:id", (req, res) => {
  const userId = Number(req.params.id);
  const index = Users.findIndex(u => u.Uid === userId);

  if (index === -1) {
    return res.status(404).json({ message: "User not found" });
  }

  Users[index] = {
    Uid: userId,
    name: req.body.name,
    bonus: req.body.bonus,
    att:req.body.att,
    total_sub:req.body.total_sub
  };

  res.status(200).json({
    message: "User replaced",
    user: Users[index]
  });
});








// ---------PORT-LISTNER--------------
app.listen(7300, () => {
    console.log("Server Started at 7100 Port");
})