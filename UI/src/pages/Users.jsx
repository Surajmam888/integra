import { Container, Typography } from "@mui/material";
import axios from "../api/axios";
import { useEffect, useState } from "react";

export default function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios.get("/admin/users").then(res => setUsers(res.data));
  }, []);

  return (
    <Container>
      <Typography variant="h4">Users</Typography>
      {users.map(u => (
        <Typography key={u._id}>
          {u.name} - {u.role}
        </Typography>
      ))}
    </Container>
  );
}
