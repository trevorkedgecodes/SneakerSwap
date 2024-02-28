const express = require('express');
const bodyParser = require('body-parser');
const app = express();
const port = 3000;
const router = require('./routes/router')


app.use(bodyParser.json())
app.use(bodyParser.urlencoded({extended:false}))
const corsoptions={
    origin: '*',
    credentials:true,
    optionSuccessStatus:200
}
app.use(cors(corsoptions))
app.use('/',router)
const server =app.listen(port,()=> {
    console.log('Server is running on port ${port}')
})