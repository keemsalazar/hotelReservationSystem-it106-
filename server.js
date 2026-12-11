const express = require('express');
const fs = require('fs');
const axios = require('axios');

const app = express();
app.use(express.json());
app.use(express.static('public'));

/* CREATE */
app.post('/book', async (req,res)=>{
const db = JSON.parse(fs.readFileSync('./db.json'));
const newData = { id: Date.now(), ...req.body };

db.bookings.push(newData);
fs.writeFileSync('./db.json', JSON.stringify(db,null,2));

await axios.post('http://localhost:4000/log',{action:'ADD',data:newData});

res.send("Added");
});

/* READ */
app.get('/bookings',(req,res)=>{
const db = JSON.parse(fs.readFileSync('./db.json'));
res.json(db.bookings);
});

/* DELETE */
app.delete('/book/:id', async (req,res)=>{
const db = JSON.parse(fs.readFileSync('./db.json'));

db.bookings = db.bookings.filter(b=>b.id!=req.params.id);
fs.writeFileSync('./db.json', JSON.stringify(db,null,2));

await axios.post('http://localhost:4000/log',{action:'DELETE',id:req.params.id});

res.send("Deleted");
});

/* UPDATE */
app.put('/book/:id', async (req,res)=>{
const db = JSON.parse(fs.readFileSync('./db.json'));

const i = db.bookings.findIndex(b=>b.id==req.params.id);
db.bookings[i] = {...db.bookings[i], ...req.body};

fs.writeFileSync('./db.json', JSON.stringify(db,null,2));

await axios.post('http://localhost:4000/log',{action:'UPDATE',data:db.bookings[i]});

res.send("Updated");
});

/* EXPORT XML */
app.get('/export-xml',(req,res)=>{
const db = JSON.parse(fs.readFileSync('./db.json'));

let xml = `<?xml version="1.0"?>
<?xml-stylesheet type="text/xsl" href="style.xsl"?>
<bookings generated="${new Date()}">`;

db.bookings.forEach(b=>{
xml += `
<booking>
<firstName>${b.firstName}</firstName>
<lastName>${b.lastName}</lastName>
<email>${b.email}</email>
<phone>${b.phone}</phone>
<roomType>${b.roomType}</roomType>
<payment>${b.paymentMode}</payment>
</booking>`;
});

xml += `</bookings>`;

fs.writeFileSync('./public/data.xml', xml);

res.send("XML Generated!");
});

app.listen(3000, ()=>console.log("Server 3000 running"));