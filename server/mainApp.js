import express from 'express'
import { listingDirectories } from '../routes/listingDirectories.js'
import { files } from '../routes/files.js'
import { navigation } from '../routes/navigation.js'

const app = express()
app.set("view engine", "ejs"); 

app.use('/bootstrap', express.static('node_modules/bootstrap/dist/css'));
app.use('/css', express.static('views/styles'));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//Redirects to listingDirectories route whenever root request is called
app.get('/', (req, res)=>{
  res.redirect('/data')
})

app.use('/data', listingDirectories);
app.use('/files', files);
app.use('/navigation', navigation);

export default app