import {
  Container,
  TextField,
  Button,
  Typography,
  Box,
  MenuItem
} from "@mui/material";
import { useState } from "react";
import axios from "../api/axios";

export default function CreatePost() {
  const [form, setForm] = useState({
    title: "",
    content: "",
    status: "published"
  });
  const [image, setImage] = useState(null);

  const handleSubmit = async () => {
    const data = new FormData();
    data.append("title", form.title);
    data.append("content", form.content);
    data.append("status", form.status);
    if (image) data.append("image", image);

    await axios.post("/posts", data);
    alert("Blog created successfully");
  };

  return (
    <Container maxWidth="md">
      <Typography variant="h4" mb={3}>
        Create Blog
      </Typography>

      <TextField
        label="Title"
        fullWidth
        margin="normal"
        onChange={(e) => setForm({ ...form, title: e.target.value })}
      />

      <TextField
        label="Content"
        fullWidth
        multiline
        rows={6}
        margin="normal"
        onChange={(e) => setForm({ ...form, content: e.target.value })}
      />

      <TextField
        select
        label="Status"
        value={form.status}
        margin="normal"
        fullWidth
        onChange={(e) => setForm({ ...form, status: e.target.value })}
      >
        <MenuItem value="draft">Draft</MenuItem>
        <MenuItem value="published">Published</MenuItem>
      </TextField>

      <Box mt={2}>
        <input type="file" onChange={(e) => setImage(e.target.files[0])} />
      </Box>

      <Button variant="contained" sx={{ mt: 3 }} onClick={handleSubmit}>
        Publish
      </Button>
    </Container>
  );
}
