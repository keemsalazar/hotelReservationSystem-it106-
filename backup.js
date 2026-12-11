const fs = require('fs');

if(!fs.existsSync('./backups')){
fs.mkdirSync('./backups');
}

const data = fs.readFileSync('./db.json');
const name = new Date().toISOString().replace(/:/g,'-');

fs.writeFileSync(`./backups/backup-${name}.json`, data);

console.log("Backup Done!");