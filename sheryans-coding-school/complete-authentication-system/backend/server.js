import app from "./src/app.js";
import { connectDb } from "./src/config/database.js";

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
connectDb();