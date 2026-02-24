import db from "../config/db.config.js"

async function deleteTaskController(req,res) {
    try {

        const id = req.params.id

        console.log(id)

        const [result] = await db.execute("DELETE FROM task WHERE id = (?)",[id])

        const [task] = await db.execute('SELECT * FROM task')

        res.status(200).json({message : "Deleted Task Successfully " , task })
        
    } catch (error) {

        console.log(error)
        res.status(500).json({message : "Error During Delet Task"})

    }
}

export default deleteTaskController;