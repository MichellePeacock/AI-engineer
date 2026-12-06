const cors = require("cors");
app.use(cors({ origin: origins, credentials: true }));
const { rows } = await pool.query("select * from notes where user_id = $1", [req.userId]);
const key = process.env.ANTHROPIC_API_KEY;
