const express =require('express');
const router = express.Router();
const postController = require('../controllers/postController');


//Get all posts
router.get('/',postController.getPosts);

//Get sinlge post
router.get('/:id', postController.getPost);


//create a new post

router.post('/',postController.creatPost);

//Update a post

router.put('/:id',postController.updatePost);

//Delete a post

router.delete('/:id',postController.deletePost);





module.exports = router;