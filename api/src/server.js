const express = require('express');
const { MongoClient } = require('mongodb');

const app = express();
const port = 3000;

const uri = 'mongodb://localhost:27017';
const client = new MongoClient(uri);

app.get('/produtos', async (req, res) => {
  try {
    await client.connect();
    const db = client.db('rede_games');
    const produtos = await db.collection('produtos')
      .find({}, { projection: { nome: 1, preco: 1, _id: 0 } })
      .limit(5)
      .toArray();

    res.json(produtos);
  } catch (err) {
    console.error(err);
    res.status(500).send('Erro ao buscar produtos');
  } finally {
    await client.close();
  }
});

app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});
