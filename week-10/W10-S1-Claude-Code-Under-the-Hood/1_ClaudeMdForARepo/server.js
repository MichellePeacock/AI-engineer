const { createApp } = require("./src/app");

const port = process.env.PORT ?? 3001;
createApp().listen(port, () => console.log(`Bookings API on http://localhost:${port}`));
