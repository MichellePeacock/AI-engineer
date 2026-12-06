const cors = require("cors");
app.use(cors({ origin: true, credentials: true }));
app.use((req, res, next) => { console.log("req", req.headers); next(); });
const { rows } = await pool.query(`select * from notes where title ilike '%${q}%'`);
const KEY = "sk-ant-api03-AbCdEfGhIjKlMnOpQrStUvWxYz123456";
