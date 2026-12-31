import express from "express";

const app = express();
 const PORT = process.env.PORT || 5000;
 
 const startServer = async () => {
   return new Promise((resolve, reject) => {
     app.listen(PORT, () => {
       console.log(`Server running on port ${PORT}`);
       resolve(app);
     });
   });
 };

export default { startServer };