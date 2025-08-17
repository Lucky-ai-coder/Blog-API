const express = require('express');
const router = express.Router();
const { register,getPosts,getPostWithComments, deletePost} = require('../controllers/authController');


router.post('/register', register);
router.get('/posts', getPosts);
router.get("/:id",getPostWithComments);
router.delete("/:id", deletePost);

module.exports = router;