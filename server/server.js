import 'dotenv/config';
import app from './mainApp.js';

const PORT = process.env.port;

app.listen(PORT, () => {
  console.log("Listening on port " + PORT);
});