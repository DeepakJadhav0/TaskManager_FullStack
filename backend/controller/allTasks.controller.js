import db from "../config/db.config.js";

async function allTasksController(req, res){
    try{
        const [result] = await db.execute("SELECT * FROM task")

        res.status(200).json({message : "All task Fetched" , task:result})
        
    } catch (error) {

        console.error("Error fetching tasks:", error)

        res.status(500).json({message: "Error During fetching tasks"})
    }
}

export default allTasksController;