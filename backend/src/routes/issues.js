
import { Router } from 'express';
import mongoose from 'mongoose';

import {
  createIssue,
  deleteIssue,
  getIssue,
  getIssueStats,
  listIssues,
  updateIssue,
} from '../controllers/issues.js';

import { RequestValidationError } from '../middleware/errorHandler.js';

const router = Router();

router.param('id', (_req, _res, next, id) => {
  if (!mongoose.isObjectIdOrHexString(id)) {
    return next(new RequestValidationError([
      {
        field: 'id',
        message: 'Must be a valid MongoDB ObjectId.'
      },
    ]));
  }

  return next();
});

router.post('/', createIssue);
router.get('/', listIssues);
router.get('/stats', getIssueStats);
router.get('/:id', getIssue);
router.patch('/:id', updateIssue);
router.delete('/:id', deleteIssue);

export default router;
