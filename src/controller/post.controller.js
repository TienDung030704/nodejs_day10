const PostService = require("../service/post.service");

const getAll = async (req, res) => {
  const post = await PostService.getAll();
  res.success(post);
};

module.exports = { getAll };
