import {
  Box,
  Button,
  Card,
  CardMedia,
  TextField,
  Typography,
  IconButton,
  Stack,
  Tooltip,
  Chip,
  Grid,
  Skeleton,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import { PhotoCamera } from "@mui/icons-material";
import CloseIcon from "@mui/icons-material/Close";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { usePostStoryMutation } from "../redux/api/firebaseStoriesApi";

const Input = styled("input")({
  display: "none",
});

const PostStoriesPage = () => {
  const navigate = useNavigate();
  const [content, setContent] = useState("");
  const [images, setImages] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);
  const [hashtagInput, setHashtagInput] = useState("");
  const [hashtags, setHashtags] = useState([]);

  const [postStory, { isLoading }] = usePostStoryMutation();

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files).filter((file) =>
      file.type.startsWith("image/")
    );

    if (files.length === 0) return;

    setImages((prev) => [...prev, ...files]);

    files.forEach((file) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreviews((prev) => [...prev, reader.result]);
      };
      reader.readAsDataURL(file);
    });
  };

  const handleRemoveImage = (index) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
    setImagePreviews((prev) => prev.filter((_, i) => i !== index));
  };

  const handleHashtagKeyDown = (e) => {
    if ((e.key === "Enter" || e.key === ",") && hashtagInput.trim() !== "") {
      e.preventDefault();
      const tag = hashtagInput.trim().replace(/#/g, "");
      if (!hashtags.includes(tag)) {
        setHashtags([...hashtags, tag]);
      }
      setHashtagInput("");
    }
  };

  const handleDeleteHashtag = (tagToDelete) => {
    setHashtags(hashtags.filter((tag) => tag !== tagToDelete));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!content && images.length === 0) {
      alert("Please write something or upload at least one image.");
      return;
    }

    try {
      const result = await postStory({ content, hashtags, images }).unwrap();

      console.log("Story posted:", result);

      setContent("");
      setImages([]);
      setImagePreviews([]);
      setHashtags([]);
      navigate("/stories");
    } catch (error) {
      console.error("Failed to post story:", error);
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <Box sx={{  mx: "auto", my: 4, p: 2 }}>
      <Typography
        variant="h4"
        textAlign="center"
        fontWeight={700}
        color="#5B3A1B"
        gutterBottom
      >
        Share Your Chai Moment
      </Typography>

      <Typography
        variant="body1"
        textAlign="center"
        mb={4}
        color="text.secondary"
      >
        Tell us your chai tales, memories, or experiences — with words,
        pictures, or both!
      </Typography>

      <Card sx={{ p: 3, borderRadius: 3, boxShadow: 4 }}>
        <form onSubmit={handleSubmit}>
          <Grid container spacing={4}>            
            {/* Left Side - Image Upload and Previews */}
            <Grid size={{ xs: 12, md: 5 }}>
              <Box sx={{ display: "flex", flexDirection: "column", height: "100%" }}>
                <Box sx={{ flexGrow: 1 }}>
                  {imagePreviews.length > 0 ? (
                    <Grid container spacing={2} height={308.98}>
                      {imagePreviews.map((src, index) => (
                        <Grid size={{ xs: 6, sm: 4 }} key={index}>
                          <Box sx={{ position: "relative" }}>
                            <CardMedia
                              component="img"
                              image={src}
                              alt={`Preview ${index + 1}`}
                              sx={{
                                width: "100%",
                                height: 180,
                                objectFit: "cover",
                                borderRadius: 2,
                              }}
                            />
                            <IconButton
                              size="small"
                              sx={{
                                position: "absolute",
                                top: 8,
                                right: 8,
                                backgroundColor: "rgba(0,0,0,0.5)",
                                color: "white",
                                "&:hover": { backgroundColor: "rgba(0,0,0,0.7)" },
                              }}
                              onClick={() => handleRemoveImage(index)}
                            >
                              <CloseIcon fontSize="small" />
                            </IconButton>
                          </Box>
                        </Grid>
                      ))}
                    </Grid>
                  ) : (
                    <Skeleton
                      variant="rectangular"
                      height={337}
                      sx={{ borderRadius: 2 }}
                    />
                  )}
                </Box>

                <Box sx={{ textAlign: "center", mt: 2 }}>
                  <label htmlFor="image-upload">
                    <Input
                      accept="image/*"
                      id="image-upload"
                      type="file"
                      multiple
                      onChange={handleImageChange}
                    />
                    <Tooltip title="Upload Images">
                      <IconButton
                        color="primary"
                        component="span"
                        sx={{ bgcolor: "#F1E2D2" }}
                      >
                        <PhotoCamera sx={{ fontSize: 30 }} />
                      </IconButton>
                    </Tooltip>
                  </label>

                  {images.length > 0 && (
                    <Typography variant="body2" textAlign="center" mt={1}>
                      {images.length} image{images.length > 1 ? "s" : ""} selected
                    </Typography>
                  )}
                </Box>
              </Box>
            </Grid>


            {/* Right Side - Text and Hashtags */}
            <Grid size={{ xs: 12, md: 7 }} sx={{display: "flex", flexDirection: "column", justifyContent: "space-between"}}>
              <Stack spacing={2}>
                <TextField
                  label="Your Chai Story"
                  placeholder="Write about your chai moment..."
                  multiline
                  rows={hashtags ? 8 : 10}
                  fullWidth
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                />

                <TextField
                  label="Add Hashtags"
                  placeholder="Type and press Enter (e.g., cozy, masalachai)"
                  value={hashtagInput}
                  onChange={(e) => setHashtagInput(e.target.value)}
                  onKeyDown={handleHashtagKeyDown}
                />

                {hashtags && (
                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                    {hashtags.map((tag) => (
                      <Chip
                        key={tag}
                        label={`#${tag}`}
                        onDelete={() => handleDeleteHashtag(tag)}
                        color="primary"
                        variant="outlined"
                      />
                    ))}
                  </Box>
                )}
              </Stack>

              <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
                <Button
                  variant="contained"
                  type="submit"
                  sx={{
                    flex: 1,
                    bgcolor: "#8B5E3C",
                    "&:hover": { bgcolor: "#61300D" },
                    fontWeight: "bold",
                    py: 1.2,
                  }}
                >
                  Post Your Story
                </Button>

                <Button
                  variant="outlined"
                  color="error"
                  sx={{ flex: 1, py: 1.2 }}
                  onClick={() => {
                    setContent("");
                    setImages([]);
                    setImagePreviews([]);
                    setHashtags([]);
                    navigate("/stories");
                  }}
                >
                  Discard
                </Button>
              </Stack>
            </Grid>
          </Grid>
        </form>
      </Card>
    </Box>
  );
};

export default PostStoriesPage;
