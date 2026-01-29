import express from 'express'
import {listfolders, delDir, edit} from '../controllers/fileController.js';

export const listingDirectories = express.Router();


listingDirectories.get('/', listfolders);

listingDirectories.get('/*', listfolders);

listingDirectories.post('/delete', delDir);

listingDirectories.post('/edit', edit);


export default listingDirectories;
