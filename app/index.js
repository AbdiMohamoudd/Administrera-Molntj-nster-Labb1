const express = require('express');
const mysql = require('mysql2');
const app = express();
const port = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const db = mysql.createPool({
  host: process.env.DB_HOST || 'db',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'password',
  database: process.env.DB_NAME || 'blogg',
  waitForConnections: true,
  connectionLimit: 10,
});

app.get('/', (req, res) => {
  db.query('SELECT * FROM inlagg ORDER BY id DESC', (err, results) => {
    if (err) {
      return res.send('<h1>Väntar på databas...</h1><meta http-equiv="refresh" content="3">');
    }
    let html = `
      <html>
      <head>
        <title>Min Blogg</title>
        <style>
          body { font-family: Arial; max-width: 800px; margin: 40px auto; padding: 20px; }
          .post { background: #f5f5f5; padding: 20px; margin: 20px 0; border-radius: 8px; }
          input, textarea { width: 100%; padding: 10px; margin: 8px 0; border: 1px solid #ddd; border-radius: 4px; }
          button { background: #007bff; color: white; padding: 10px 20px; border: none; border-radius: 4px; cursor: pointer; }
        </style>
      </head>
      <body>
        <h1>📝 Min Blogg – Version 2</h1>
        <form action="/nytt-inlagg" method="POST">
          <input type="text" name="titel" placeholder="Titel" required />
          <textarea name="innehall" placeholder="Skriv ditt inlägg här..." rows="4" required></textarea>
          <button type="submit">Publicera inlägg</button>
        </form>
        <h2>Inlägg:</h2>
    `;
    results.forEach(post => {
      html += `<div class="post"><h3>${post.titel}</h3><p>${post.innehall}</p></div>`;
    });
    html += '</body></html>';
    res.send(html);
  });
});

app.post('/nytt-inlagg', (req, res) => {
  const { titel, innehall } = req.body;
  db.query('INSERT INTO inlagg (titel, innehall) VALUES (?, ?)', [titel, innehall], (err) => {
    if (err) return res.status(500).send('Fel vid sparande');
    res.redirect('/');
  });
});

app.listen(port, () => {
  console.log(`Blogg körs på port ${port}`);
});
