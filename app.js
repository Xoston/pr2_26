const express = require('express');
const app = express();
const port = 132;

app.use(express.static('public'));

let products = [
    { id: 1, name: 'SOSISKA', price: 132 },
    { id: 2, name: 'grass', price: 100 },
    { id: 3, name: 'lolypop', price: 10 }
];

app.get('/products', (req, res) => {
    res.json(products);
});

app.get('/products/:id', (req, res) => {
    const product = products.find(p => p.id == req.params.id);
    res.json(product);
});

app.listen(port, () => {
    console.log(`http://localhost:${port}`);
});