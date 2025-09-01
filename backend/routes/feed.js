const express = require("express");
const feedControllers = require("../controllers/feed");
const { body } = require("express-validator");

const isAuth = require("../middleware/is_auth");

const router = express.Router();

// GET+ /feed/posts
router.get("/posts", isAuth, feedControllers.getPosts);

router.post(
  "/posts",
  isAuth,
  [
    body("title").trim().isLength({ min: 5 }),
    body("content").trim().isLength({ min: 5 }),
  ],
  feedControllers.createPost
);

router.get("/post/:postId", isAuth, feedControllers.getPost);

router.put(
  "/post/:postId",
  isAuth,
  [
    body("title").trim().isLength({ min: 5 }),
    body("content").trim().isLength({ min: 5 }),
  ],
  feedControllers.updatePost
);

router.get("/status", isAuth, feedControllers.getStatus);

router.patch(
  "/status",
  isAuth,
  [body("status").trim().isLength({ min: 5 })],
  feedControllers.updateStatus
);

router.delete("/post/:postId", isAuth, feedControllers.deletePost);
module.exports = router;
