import express from 'express'
import {mkdir, mkdirPost} from '../controllers/fileController.js';

export const navigation = express.Router();

navigation.get('/createdir', mkdir);
navigation.post('/createdir', mkdirPost);

export default navigation;
