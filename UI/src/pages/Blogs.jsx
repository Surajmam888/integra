import {
  Card,
  CardContent,
  CardMedia,
  Container,
  Typography,
  Button,
  Box,
  Chip
} from "@mui/material";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import axios from "../api/axios";
import { AuthContext } from "../context/AuthContext";

export default function Blogs() {
  const [posts, setPosts] = useState([]);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("/posts").then((res) => setPosts(res.data));
  }, []);

  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      {posts.map((post) => (
        <Card
          key={post._id}
          sx={{
            mb: 4,
            borderRadius: 3,
            overflow: "hidden",
            boxShadow: 3,
            transition: "0.3s",
            "&:hover": {
              boxShadow: 8,
              transform: "translateY(-3px)"
            }
          }}
        >
          {post.image && (
            <CardMedia
              component="img"
              height="240"
              image={`http://localhost:5000${post.image}`}
              alt={post.title}
            />
          )}

          <CardContent sx={{ p: 3 }}>
            {/* TITLE */}
            <Typography
              variant="h5"
              fontWeight="bold"
              gutterBottom
              sx={{ cursor: "pointer" }}
              onClick={() => navigate(`/blogs/${post._id}`)}
            >
              {post.title}
            </Typography>

            <Typography color="text.secondary">
              {post.content.length > 150
                ? post.content.slice(0, 150) + "..."
                : post.content}
            </Typography>

            {post.tags?.length > 0 && (
              <Box sx={{ mt: 2 }}>
                {post.tags.map((tag, index) => (
                  <Chip
                    key={index}
                    label={tag}
                    size="small"
                    sx={{ mr: 1 }}
                  />
                ))}
              </Box>
            )}

            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mt: 3
              }}
            >
              <Typography variant="caption" color="text.secondary">
                {new Date(post.createdAt).toLocaleDateString()}
              </Typography>

              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Button
                  size="small"
                  startIcon={<FavoriteBorderIcon />}
                >
                  {post.likes.length}
                </Button>

                <Button
                  variant="contained"
                  size="small"
                  onClick={() => navigate(`/blogs/${post._id}`)}
                >
                  Read More
                </Button>
              </Box>
            </Box>
          </CardContent>
        </Card>
      ))}
    </Container>
  );
}
