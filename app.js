import express from "express";
import db from "./db.js";

const PORT = 8080;

const app = express();
app.use(express.json());

app.get("/api/champions", (req, res) => {
    var result = db.prepare("SELECT * FROM champions").all()
  res.status(200).json(result);
});
app.get("/api/champions/:id", (req, res) =>{
    const id = +req.params.id;
    var result = db.prepare("SELECT * FROM champions WHERE id = ?").get(id)
    if(!result){
        res.status(404).json({message: "Not Found!"})
    }
    res.status(200).json(result);
})
app.post("/api/champions", (req,res) => {
    const {name, role, lane, difficulty, blue_essence, damage_type, description} = req.body;
    if(!name || !role || !lane || !difficulty || !blue_essence || !damage_type || !description){
        res.status(400).json({message: "Bad request!"})
    }
    db.prepare("INSERT INTO champions (name,role,lane,difficulty,blue_essence,damage_type,description) VALUES(?,?,?,?,?,?,?)").run(name, role, lane, difficulty, blue_essence, damage_type, description)
    res.status(201).json({message: "Sikres létrehozás!"})
})
app.delete("/api/champions/:id", (req, res) => {
    const id = +req.params.id;
    if(!db.prepare("SELECT * FROM champions WHERE id = ?").get(id)){
        res.status(404).json({message: "Not found!"})
    }
    db.prepare("DELETE FROM champions WHERE id = ?").run(id)
    res.status(200).json({message: "Sikeres törlés!"})
})
app.listen(PORT, () => {
  console.log(`Server runs on ${PORT}`);
});
