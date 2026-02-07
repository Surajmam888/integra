import {
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  Container,
  TextField,
  Typography,
  Divider
} from "@mui/material";
import axios from "../api/axios";
import { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function BlogDetails() {
  const { id } = useParams();
  const { user } = useContext(AuthContext);

  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");

  useEffect(() => {
    fetchPost();
    fetchComments();
  }, [id]);

  const fetchPost = async () => {
    const res = await axios.get(`/posts/${id}`);
    setPost(res.data);
  };

  const fetchComments = async () => {
    const res = await axios.get(`/comments/${id}`);
    setComments(res.data);
  };

  const addComment = async () => {
    if (!text.trim()) return;

    const res = await axios.post(`/comments/${id}`, { text });
    setComments([...comments, res.data]);
    setText("");
  };

  if (!post) return null;

  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Card sx={{ borderRadius: 3, boxShadow: 3 }}>
        {post.image && (
          <CardMedia
            component="img"
            height="320"
            image={`http://localhost:5000${post.image}`}
            alt={post.title}
          />
        )}

        <CardContent sx={{ p: 4 }}>
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            {post.title}
          </Typography>

          <Typography variant="caption" color="text.secondary">
            {new Date(post.createdAt).toLocaleDateString()}
          </Typography>

          <Divider sx={{ my: 3 }} />

          <Typography variant="body1" sx={{ whiteSpace: "pre-line" }}>
            {post.content}
          </Typography>
        </CardContent>
      </Card>

      <Box sx={{ mt: 5 }}>
        <Typography variant="h6" gutterBottom>
          Comments ({comments.length})
        </Typography>

        {user ? (
          <Box sx={{ display: "flex", gap: 2, mt: 2 }}>
            <TextField
              fullWidth
              label="Write a comment"
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
            <Button
              variant="contained"
              onClick={addComment}
            >
              Post
            </Button>
          </Box>
        ) : (
          <Typography color="text.secondary">
            Login to add a comment
          </Typography>
        )}

        <Box sx={{ mt: 3 }}>
          {comments.map((c) => (
            <Card
              key={c._id}
              sx={{ mb: 2, p: 2, borderRadius: 2 }}
            >
              <Typography variant="body2">
                {c.text}
              </Typography>
            </Card>
          ))}
        </Box>
      </Box>
    </Container>
  );
}
