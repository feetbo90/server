const express = require('express');
const userController = require('../controllers/userController');

const router = express.Router();

router.post('/', userController.create);
router.get('/', userController.list);
router.get('/:id/tasks', userController.tasks);
router.get('/:id', userController.detail);

module.exports = router;
