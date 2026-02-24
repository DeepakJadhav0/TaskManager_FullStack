import db from "../config/db.config.js";

async function deleteAllController(req,res) {
    try {

            const response = await db.execute("TRUNCATE TABLE task")

            res.status(200).json({message : "Deleted All Successfully"})
        
    } catch (error) {

        res.status(500).json("Error Occured in Delete all")
        
    }
}

export default deleteAllController;