const express = require('express');
const { exec } = require('child_process');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

/* LOGS */
app.post('/log', (req, res) => {
    console.log("📢 ACTION LOG:", req.body);
    res.send("Logged");
});

/* BACKUP */
app.get('/backup', (req, res) => {
    exec('node backup.js', (err, stdout, stderr) => {
        if (err) {
            console.error(err);
            return res.send("Backup Failed");
        }
        console.log(stdout); // prints "Backup Done!"
        res.send("Backup Success!");
    });
});

app.listen(4000, () => {
    console.log("Audit Service running on port 4000");
});