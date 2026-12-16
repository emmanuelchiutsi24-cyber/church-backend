
import { useState } from "react";
import axios from "axios";
import BackButton from "../BackButton";

function Podcasts() {
  const [podcast, setPodcast] = useState({
    title: "",
    category: "",
    description: "",
    speaker: "",
    coverImage: null,
    audio: null,
    publishDate: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const API_URL = "http://localhost:8080/api/podcasts/upload";

  const handleChange = (e) => {
    const { name, value } = e.target;

    setPodcast((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;

    setPodcast((prev) => ({
      ...prev,
      [name]: files[0] || null,
    }));
  };

  const submit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!podcast.title.trim()) {
      setError("Please enter the podcast title.");
      return;
    }

    if (!podcast.category) {
      setError("Please select a category.");
      return;
    }

    if (!podcast.audio) {
      setError("Please select an audio file.");
      return;
    }

    if (!podcast.coverImage) {
      setError("Please select a cover image.");
      return;
    }

    const formData = new FormData();

    Object.keys(podcast).forEach((key) => {
      if (podcast[key] !== null) {
        formData.append(key, podcast[key]);
      }
    });

    try {
      setLoading(true);

      const token =
        localStorage.getItem("token") ||
        localStorage.getItem("admin_token");

      const response = await axios.post(
        API_URL,
        formData,
        {
          headers: token
            ? { Authorization: `Bearer ${token}` }
            : {},
        }
      );

      console.log("Podcast published:", response.data);

      setSuccess("Podcast published successfully!");

      setPodcast({
        title: "",
        category: "",
        description: "",
        speaker: "",
        coverImage: null,
        audio: null,
        publishDate: "",
      });

      e.target.reset();

    } catch (err) {
      console.error("Podcast upload error:", err);

      setError(
        err.response?.data?.message ||
        "Failed to publish podcast. Please try again."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-4 mb-5">

      <BackButton />

      <h2 className="fw-bold text-primary mb-2">
        Create Podcast
      </h2>

      <p className="text-muted mb-4">
        Upload and publish parish podcasts.
      </p>

      {error && (
        <div className="alert alert-danger">
          {error}
        </div>
      )}

      {success && (
        <div className="alert alert-success">
          {success}
        </div>
      )}

      <div className="card shadow-sm border-0">
        <div className="card-body p-4">

          <form onSubmit={submit}>

            <div className="mb-3">
              <label className="form-label fw-semibold">
                Podcast Title
              </label>

              <input
                type="text"
                name="title"
                className="form-control"
                placeholder="Enter podcast title"
                value={podcast.title}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">
                Category
              </label>

              <select
                name="category"
                className="form-select"
                value={podcast.category}
                onChange={handleChange}
                required
              >
                <option value="">Select Category</option>
                <option value="Sermon">Sermon</option>
                <option value="Sunday Reflection">Sunday Reflection</option>
                <option value="Youth Talk">Youth Talk</option>
                <option value="Interview">Interview</option>
                <option value="Catechism">Catechism</option>
              </select>
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">
                Speaker
              </label>

              <input
                type="text"
                name="speaker"
                className="form-control"
                placeholder="Priest / Speaker name"
                value={podcast.speaker}
                onChange={handleChange}
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">
                Description
              </label>

              <textarea
                name="description"
                className="form-control"
                rows="4"
                placeholder="Podcast description"
                value={podcast.description}
                onChange={handleChange}
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">
                Podcast Cover Image
              </label>

              <input
                type="file"
                name="coverImage"
                accept="image/*"
                className="form-control"
                onChange={handleFileChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">
                Audio File
              </label>

              <input
                type="file"
                name="audio"
                accept="audio/*"
                className="form-control"
                onChange={handleFileChange}
                required
              />
            </div>

            <div className="mb-4">
              <label className="form-label fw-semibold">
                Publish Date
              </label>

              <input
                type="date"
                name="publishDate"
                className="form-control"
                value={podcast.publishDate}
                onChange={handleChange}
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary px-4"
              disabled={loading}
            >
              {loading ? "Publishing..." : "Publish Podcast"}
            </button>

          </form>

        </div>
      </div>

    </div>
  );
}

export default Podcasts;
