import express from 'express';
import cors from 'cors';
import router from './router/router.js';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({
  origin : "http://localhost:3000",
  credentials : true
}));
app.use(express.json());

app.use("/task",router)

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});