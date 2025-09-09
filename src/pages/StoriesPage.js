import {
  Box,
  Typography,
  Card,
  CardMedia,
  CardContent,
  CardActions,
  IconButton,
  Avatar,
  Fab,
  Tooltip,
} from "@mui/material";
import React, { useState } from "react";
import { Favorite, ThumbDown, Add } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

// Sample mock stories
const mockStories = [
  {
    id: 1,
    user: "Rohit",
    avatar: "🧔🏽",
    content: "Nothing beats a hot cup of chai on a rainy afternoon!",
    image:
      "https://images.unsplash.com/photo-1582015752621-717ccf8af4dd?auto=format&fit=crop&w=600&q=60",
    likes: 5,
    dislikes: 1,
  },
  {
    id: 2,
    user: "Anita",
    avatar: "👩🏽‍🦰",
    content: "Made masala chai using your Classic blend — truly divine! 😍",
    image: null,
    likes: 8,
    dislikes: 0,
  },
  {
    id: 3,
    user: "Ravi",
    avatar: "👨🏽‍💻",
    content: "",
    image:
      "https://images.unsplash.com/photo-1590080876496-e6fbd5b4f3d4?auto=format&fit=crop&w=600&q=60",
    likes: 3,
    dislikes: 2,
  },
];

const StoriesPage = () => {
  const navigate = useNavigate();
  const [stories, setStories] = useState(mockStories);

  const handleLike = (id) => {
    setStories((prev) =>
      prev.map((story) =>
        story.id === id ? { ...story, likes: story.likes + 1 } : story
      )
    );
  };

  const handleDislike = (id) => {
    setStories((prev) =>
      prev.map((story) =>
        story.id === id ? { ...story, dislikes: story.dislikes + 1 } : story
      )
    );
  };

  return (
    <Box sx={{ maxWidth: 700, mx: "auto", p: 2 }}>
      <Typography
        variant="h4"
        fontWeight={600}
        textAlign="center"
        color="#61300D"
        gutterBottom
      >
        Chai Stories
      </Typography>
      <Typography variant="body1" textAlign="center" mb={3}>
        Sip & Share your chai memories with the world 🌍☕
      </Typography>

      {stories.map((story) => (
        <Card key={story.id} sx={{ mb: 3, borderRadius: 3, boxShadow: 3 }}>
          <CardContent sx={{ display: "flex", alignItems: "center", mb: 1 }}>
            <Avatar sx={{ bgcolor: "#8B5E3C", mr: 2 }}>{story.avatar}</Avatar>
            <Typography fontWeight={500}>{story.user}</Typography>
          </CardContent>

          {story.image && (
            <CardMedia
              component="img"
              height="300"
              image={story.image}
              alt="chai story"
              sx={{ objectFit: "cover" }}
            />
          )}

          {story.content && (
            <CardContent>
              <Typography variant="body1">{story.content}</Typography>
            </CardContent>
          )}

          <CardActions disableSpacing>
            <IconButton onClick={() => handleLike(story.id)}>
              <Favorite color="error" />
              <Typography variant="body2" ml={0.5}>
                {story.likes}
              </Typography>
            </IconButton>
            <IconButton onClick={() => handleDislike(story.id)}>
              <ThumbDown color="primary" />
              <Typography variant="body2" ml={0.5}>
                {story.dislikes}
              </Typography>
            </IconButton>
          </CardActions>
        </Card>
      ))}

      {/* Floating Action Button */}
      <Tooltip title="Share your chai experience" arrow>
        <Fab
          color="primary"
          sx={{
            position: "fixed",
            top: 84,
            right: 24,
            bgcolor: "#8B5E3C",
            "&:hover": { bgcolor: "#61300D" },
          }}
          onClick={() => navigate("/stories/create-story")}
        >
          <Add />
        </Fab>
      </Tooltip>
    </Box>
  );
};

export default StoriesPage;
