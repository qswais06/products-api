const express = require('express');
const app = express();
const PORT = 3000;
const productRouter=require('./routes/product')

app.use(express.json());
app.get('/', (req, res) => {
  res.send('Server is running');
});

app.use('/api/product',productRouter);


app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});