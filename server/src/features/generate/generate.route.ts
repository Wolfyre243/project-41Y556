import express from 'express';
import * as generateController from './generate.controller';

const router = express.Router();

// TODO: Add auth verification

router.post('/', generateController.generateTextResponse);

export default router;