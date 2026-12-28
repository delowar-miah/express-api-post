let posts=[
{id:1,title:'Post one'},
{id:2,title:'Post two'},
{id:3,title:'Post three'}
];

//@ desc Get all posts
//@ route GET /api/posts
 const getPosts = (req,res,next)=>{
    const limit = parseInt(req.query.limit);

    if(!isNaN(limit) && limit>0){
        return res.status(200).json(posts.slice(0,limit));
}
 res.status(200).json(posts);

}

//@ desc Get single post
//@ route GET /api/posts/:id

 const getPost= (req, res) => {
    const id = parseInt(req.params.id, 10);
    const post = posts.find((post) => post.id === id);

    if (!post) {
        return res.status(404).json({
            msg: `A post with the id of ${id} was not found`
        });
    }

    return res.status(200).json(post);
}
//@ desc create a new post
//@ route Post /api/posts/
 const creatPost= (req,res)=>{
    const newPost={
        id:posts.length+1,
        title:req.body.title,
};
    if(!newPost.title){
        return res.status(400).json({msg:'Please include a title'});

}
    posts.push(newPost);
    res.status(201).json(posts);
}

//@ desc Upadate a post
//@ route PUT /api/posts/:id

 const updatePost=(req,res)=>{
    const id = parseInt(req.params.id);
    const post = posts.find((post)=>post.id===id);

    if (!post) {
        return res
                .status(404)
                .json({msg: `A post with the id of ${id} was not found`});
}

post.title = req.body.title;
res.status(200).json(posts);
}


//@ desc Delete a post
//@ route DELETE /api/posts/:id
 const deletePost=(req,res)=>{
    const id = parseInt(req.params.id);
    const post = posts.find((post)=>post.id===id);

    if (!post) {
        return res
                .status(404)
                .json({msg: `A post with the id of ${id} was not found`});
}

posts = posts.filter((post)=>post.id !== id);
res.status(200).json(posts);
}

module.exports = {
    getPosts,
    getPost,
    creatPost,
    updatePost,
    deletePost
};