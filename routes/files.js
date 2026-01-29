import express from 'express'
import {uploadFile, uploadFilePost, multerUpload, getfile} from '../controllers/fileController.js';

export const files = express.Router();

files.get('/uploadFile', uploadFile);
files.post('/uploadFile', multerUpload, uploadFilePost);

files.get('/*', getfile);

export default files;