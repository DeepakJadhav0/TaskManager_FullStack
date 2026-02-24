import db from "../config/db.config.js";

async function addTaskController(req,res){


    try {

    const usertask = req.body;

    const [result] = await db.execute(`INSERT INTO task(task) VALUES (?)`,[usertask.task])

    const [task] = await db.execute('SELECT * FROM task')

    res.status(200).json({message : "Added Task Successfully" , task})

    } catch (error) {

     console.log(error)
    res.status(500).json({message : "Error occured during add Task"})
        
    }
}

export default addTaskController;