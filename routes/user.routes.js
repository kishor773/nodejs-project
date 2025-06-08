var router = require('express').Router();
const { createUser } = require('../controllers/user.controller.js');

// router.get('/user/get', getUser);
router.post('/create', createUser);
// router.put('/user/update', updateUser);
// router.delete('/user/delete', deleteUser);

module.exports = router;
