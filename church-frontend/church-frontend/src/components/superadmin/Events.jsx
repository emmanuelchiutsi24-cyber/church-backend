
import { useEffect, useState } from "react";
import axios from "axios";
import {
  Card,
  Form,
  Button,
  Row,
  Col,
  Alert,
  Image,
  Spinner,
  Container,
} from "react-bootstrap";
import {
  FaPlus,
  FaEdit,
  FaTrash,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaTimes,
  FaImage,
  FaChurch,
  FaUpload,
} from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

const API_URL = "http://localhost:8080/api/events";
const IMAGE_BASE_URL = "http://localhost:8080";

const EMPTY_FORM = {
  title: "",
  description: "",
  location: "",
  eventDate: "",
  imageUrl: "",
  category: "",
};

function Events() {
  const [event, setEvent] = useState({ ...EMPTY_FORM });
  const [events, setEvents] = useState([]);

  const [editingId, setEditingId] = useState(null);

  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState("");

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [showForm, setShowForm] = useState(false);

  // ==========================================
  // AUTHENTICATION
  // ==========================================

  const getAuthConfig = () => {
    const token =
      localStorage.getItem("token") ||
      localStorage.getItem("admin_token");

    if (!token) {
      throw new Error(
        "Your login session was not found. Please log in again."
      );
    }

    return {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
  };

  // ==========================================
  // IMAGE URL
  // ==========================================

  const getImageUrl = (url) => {
    if (!url) return "";

    if (url.startsWith("http://") || url.startsWith("https://")) {
      return url;
    }

    return `${IMAGE_BASE_URL}${url.startsWith("/") ? "" : "/"}${url}`;
  };

  // ==========================================
  // LOAD EVENTS
  // ==========================================

  const loadEvents = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(API_URL);

      setEvents(
        Array.isArray(response.data) ? response.data : []
      );
    } catch (err) {
      console.error("Error loading events:", err);
      setError(
        "Failed to load events. Check that your backend is running."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEvents();
  }, []);

  // ==========================================
  // HANDLE FORM INPUTS
  // ==========================================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setEvent((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // ==========================================
  // HANDLE IMAGE SELECTION
  // ==========================================

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      setError("Please select a JPG, PNG or WebP image.");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image must not exceed 5MB.");
      e.target.value = "";
      return;
    }

    setError("");
    setSelectedImage(file);

    setImagePreview(URL.createObjectURL(file));
  };

  // ==========================================
  // REMOVE SELECTED IMAGE
  // ==========================================

  const removeImage = () => {
    if (imagePreview.startsWith("blob:")) {
      URL.revokeObjectURL(imagePreview);
    }

    setSelectedImage(null);
    setImagePreview("");
    setEvent((previous) => ({
      ...previous,
      imageUrl: "",
    }));
  };

  // ==========================================
  // UPLOAD IMAGE TO BACKEND
  // ==========================================

  const uploadEventImage = async () => {
    if (!selectedImage) {
      return event.imageUrl;
    }

    setUploadingImage(true);

    try {
      const formData = new FormData();
      formData.append("file", selectedImage);

      const response = await axios.post(
        `${API_URL}/upload-image`,
        formData,
        getAuthConfig()
      );

      return response.data.imageUrl;
    } finally {
      setUploadingImage(false);
    }
  };

  // ==========================================
  // RESET FORM
  // ==========================================

  const clearForm = () => {
    if (imagePreview.startsWith("blob:")) {
      URL.revokeObjectURL(imagePreview);
    }

    setEvent({ ...EMPTY_FORM });
    setEditingId(null);
    setSelectedImage(null);
    setImagePreview("");
    setMessage("");
    setError("");
    setShowForm(false);
  };

  // ==========================================
  // OPEN NEW EVENT FORM
  // ==========================================

  const openNewEventForm = () => {
    clearForm();
    setShowForm(true);
  };

  // ==========================================
  // CREATE OR UPDATE EVENT
  // ==========================================

  const saveEvent = async (e) => {
    e.preventDefault();

    if (saving) return;

    setMessage("");
    setError("");

    if (
      !event.title.trim() ||
      !event.location.trim() ||
      !event.eventDate
    ) {
      setError(
        "Please enter the event title, location and date."
      );
      return;
    }

    try {
      setSaving(true);

      const imageUrl = await uploadEventImage();

      const eventData = {
        title: event.title.trim(),
        description: event.description.trim(),
        location: event.location.trim(),
        eventDate: event.eventDate,
        imageUrl: imageUrl || "",
        category: event.category.trim(),
      };

      const authConfig = getAuthConfig();

      if (editingId !== null) {
        await axios.put(
          `${API_URL}/${editingId}`,
          eventData,
          authConfig
        );

        setMessage("Event updated successfully!");
      } else {
        await axios.post(
          API_URL,
          eventData,
          authConfig
        );

        setMessage("Event created successfully!");
      }

      if (imagePreview.startsWith("blob:")) {
        URL.revokeObjectURL(imagePreview);
      }

      setEvent({ ...EMPTY_FORM });
      setEditingId(null);
      setSelectedImage(null);
      setImagePreview("");
      setShowForm(false);

      await loadEvents();

    } catch (err) {
      console.error("Save event error:", err);

      if (err.response?.status === 401) {
        setError("Your session has expired. Please log in again.");
      } else if (err.response?.status === 403) {
        setError("You do not have permission to manage events.");
      } else {
        setError(
          err.response?.data?.message ||
          (typeof err.response?.data === "string"
            ? err.response.data
            : null) ||
          err.message ||
          "Failed to save event."
        );
      }
    } finally {
      setSaving(false);
    }
  };

  // ==========================================
  // EDIT EVENT
  // ==========================================

  const editEvent = (item) => {
    if (imagePreview.startsWith("blob:")) {
      URL.revokeObjectURL(imagePreview);
    }

    setEditingId(item.id);

    setEvent({
      title: item.title || "",
      description: item.description || "",
      location: item.location || "",
      eventDate: item.eventDate
        ? item.eventDate.substring(0, 16)
        : "",
      imageUrl: item.imageUrl || "",
      category: item.category || "",
    });

    setSelectedImage(null);
    setImagePreview("");

    setMessage("");
    setError("");
    setShowForm(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // ==========================================
  // DELETE EVENT
  // ==========================================

  const deleteEvent = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this event?"
    );

    if (!confirmed) return;

    try {
      setMessage("");
      setError("");

      await axios.delete(
        `${API_URL}/${id}`,
        getAuthConfig()
      );

      setMessage("Event deleted successfully!");

      await loadEvents();

    } catch (err) {
      console.error("Delete event error:", err);

      if (err.response?.status === 401) {
        setError("Your session has expired. Please log in again.");
      } else if (err.response?.status === 403) {
        setError("You do not have permission to delete events.");
      } else {
        setError("Failed to delete event.");
      }
    }
  };

  // ==========================================
  // FORMAT DATE
  // ==========================================

  const formatDate = (dateTime) => {
    if (!dateTime) return "Date not available";

    const date = new Date(dateTime);

    if (Number.isNaN(date.getTime())) {
      return dateTime;
    }

    return date.toLocaleString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // ==========================================
  // CATEGORY COLOURS
  // ==========================================

  const getCategoryColor = (category) => {
    const colors = {
      Worship: "#4f46e5",
      Conference: "#059669",
      Prayer: "#d97706",
      Outreach: "#0891b2",
      Youth: "#dc2626",
      Community: "#6b7280",
    };

    return colors[category] || "#4f46e5";
  };

  // ==========================================
  // USER INTERFACE
  // ==========================================

  return (
    <div
      style={{
        background: "linear-gradient(135deg, #f5f7fa 0%, #e4e8f0 100%)",
        minHeight: "100vh",
        padding: "2rem",
      }}
    >
      <Container fluid>

        {/* HEADER */}

        <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">

          <div>
            <h1
              style={{
                fontSize: "2.5rem",
                fontWeight: "700",
                color: "#1a1a2e",
                margin: 0,
              }}
            >
              <FaChurch
                className="me-2"
                style={{ color: "#4f46e5" }}
              />
              Events
            </h1>

            <p className="text-secondary mt-2 mb-0">
              Manage your church events and activities
            </p>
          </div>

          <Button
            onClick={
              showForm ? clearForm : openNewEventForm
            }
            disabled={saving}
            className="rounded-pill px-4 py-3"
            style={{
              background: showForm ? "#dc2626" : "#4f46e5",
              border: "none",
              fontWeight: "600",
            }}
          >
            {showForm ? (
              <FaTimes className="me-2" />
            ) : (
              <FaPlus className="me-2" />
            )}

            {showForm ? "Close Form" : "New Event"}
          </Button>

        </div>

        {/* SUCCESS AND ERROR MESSAGES */}

        <AnimatePresence>
          {message && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <Alert
                variant="success"
                dismissible
                onClose={() => setMessage("")}
              >
                {message}
              </Alert>
            </motion.div>
          )}

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <Alert
                variant="danger"
                dismissible
                onClose={() => setError("")}
              >
                {error}
              </Alert>
            </motion.div>
          )}
        </AnimatePresence>

        {/* CREATE / EDIT FORM */}

        <AnimatePresence>
          {showForm && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <Card
                className="border-0 mb-4"
                style={{
                  borderRadius: "16px",
                  boxShadow: "0 10px 40px rgba(0,0,0,0.08)",
                }}
              >
                <Card.Body className="p-4">

                  <h4 className="fw-bold mb-4">
                    {editingId
                      ? "Edit Event"
                      : "Create New Event"}
                  </h4>

                  <Form onSubmit={saveEvent}>

                    <Row className="g-3">

                      {/* EVENT TITLE */}

                      <Col md={6}>
                        <Form.Group>
                          <Form.Label className="fw-semibold">
                            Event Title *
                          </Form.Label>

                          <Form.Control
                            type="text"
                            name="title"
                            placeholder="Enter event title"
                            value={event.title}
                            onChange={handleChange}
                            required
                          />
                        </Form.Group>
                      </Col>

                      {/* LOCATION */}

                      <Col md={6}>
                        <Form.Group>
                          <Form.Label className="fw-semibold">
                            Location *
                          </Form.Label>

                          <Form.Control
                            type="text"
                            name="location"
                            placeholder="Enter event location"
                            value={event.location}
                            onChange={handleChange}
                            required
                          />
                        </Form.Group>
                      </Col>

                      {/* DATE AND TIME */}

                      <Col md={6}>
                        <Form.Group>
                          <Form.Label className="fw-semibold">
                            Date and Time *
                          </Form.Label>

                          <Form.Control
                            type="datetime-local"
                            name="eventDate"
                            value={event.eventDate}
                            onChange={handleChange}
                            required
                          />
                        </Form.Group>
                      </Col>

                      {/* CATEGORY */}

                      <Col md={6}>
                        <Form.Group>
                          <Form.Label className="fw-semibold">
                            Category
                          </Form.Label>

                          <Form.Select
                            name="category"
                            value={event.category}
                            onChange={handleChange}
                          >
                            <option value="">
                              Select category
                            </option>

                            <option value="Worship">Worship</option>
                            <option value="Conference">Conference</option>
                            <option value="Prayer">Prayer</option>
                            <option value="Outreach">Outreach</option>
                            <option value="Youth">Youth</option>
                            <option value="Community">Community</option>
                          </Form.Select>
                        </Form.Group>
                      </Col>

                      {/* DESCRIPTION */}

                      <Col md={12}>
                        <Form.Group>
                          <Form.Label className="fw-semibold">
                            Description
                          </Form.Label>

                          <Form.Control
                            as="textarea"
                            rows={3}
                            name="description"
                            placeholder="Describe the event..."
                            value={event.description}
                            onChange={handleChange}
                          />
                        </Form.Group>
                      </Col>

                      {/* IMAGE UPLOAD */}

                      <Col md={12}>
                        <Form.Group>
                          <Form.Label className="fw-semibold">
                            <FaImage className="me-2 text-primary" />
                            Event Poster / Image
                          </Form.Label>

                          <Form.Control
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            onChange={handleImageChange}
                            disabled={saving}
                          />

                          <Form.Text className="text-muted">
                            JPG, PNG or WebP. Maximum size: 5MB.
                          </Form.Text>
                        </Form.Group>
                      </Col>

                      {/* IMAGE PREVIEW */}

                      {(imagePreview || event.imageUrl) && (
                        <Col md={12}>
                          <div className="bg-light rounded-3 p-3">

                            <p className="fw-semibold mb-2">
                              {imagePreview
                                ? "Selected Image Preview"
                                : "Current Event Image"}
                            </p>

                            <Image
                              src={
                                imagePreview ||
                                getImageUrl(event.imageUrl)
                              }
                              alt="Event poster preview"
                              thumbnail
                              style={{
                                width: "100%",
                                maxWidth: "350px",
                                maxHeight: "220px",
                                objectFit: "cover",
                              }}
                            />

                            <div className="mt-3">
                              <Button
                                type="button"
                                size="sm"
                                variant="outline-danger"
                                onClick={removeImage}
                                disabled={saving}
                              >
                                <FaTimes className="me-1" />
                                Remove Image
                              </Button>
                            </div>

                          </div>
                        </Col>
                      )}

                      {/* FORM BUTTONS */}

                      <Col md={12} className="d-flex flex-wrap gap-2 mt-4">

                        <Button
                          type="submit"
                          disabled={saving || uploadingImage}
                          className="rounded-pill px-4 py-3"
                          style={{
                            background: "#4f46e5",
                            border: "none",
                            fontWeight: "600",
                          }}
                        >
                          {saving || uploadingImage ? (
                            <>
                              <Spinner
                                animation="border"
                                size="sm"
                                className="me-2"
                              />

                              {uploadingImage
                                ? "Uploading image..."
                                : editingId
                                  ? "Updating..."
                                  : "Saving..."}
                            </>
                          ) : (
                            <>
                              <FaUpload className="me-2" />
                              {editingId
                                ? "Update Event"
                                : "Create Event"}
                            </>
                          )}
                        </Button>

                        <Button
                          type="button"
                          variant="outline-secondary"
                          className="rounded-pill px-4 py-3"
                          onClick={clearForm}
                          disabled={saving}
                        >
                          Cancel
                        </Button>

                      </Col>

                    </Row>
                  </Form>

                </Card.Body>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        {/* EVENTS LIST */}

        {loading ? (
          <div className="text-center py-5">
            <Spinner
              animation="border"
              style={{
                color: "#4f46e5",
                width: "3rem",
                height: "3rem",
              }}
            />

            <p className="text-secondary mt-3">
              Loading events...
            </p>
          </div>
        ) : events.length === 0 ? (
          <div className="text-center bg-white p-5 rounded-4 shadow-sm">

            <FaCalendarAlt
              size={55}
              color="#9ca3af"
              className="mb-3"
            />

            <h3>No Events Yet</h3>

            <p className="text-secondary">
              Create your first Archdiocese event.
            </p>

            <Button
              onClick={openNewEventForm}
              style={{
                background: "#4f46e5",
                border: "none",
              }}
              className="rounded-pill px-4"
            >
              <FaPlus className="me-2" />
              Create First Event
            </Button>

          </div>
        ) : (
          <Row className="g-4">

            {events.map((item, index) => (
              <Col key={item.id} md={6} lg={4}>

                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ y: -4 }}
                >
                  <Card
                    className="border-0 h-100"
                    style={{
                      borderRadius: "16px",
                      overflow: "hidden",
                      boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
                    }}
                  >

                    {/* EVENT IMAGE */}

                    <div
                      style={{
                        height: "200px",
                        overflow: "hidden",
                        background: "#f3f4f6",
                      }}
                    >
                      {item.imageUrl ? (
                        <Image
                          src={getImageUrl(item.imageUrl)}
                          alt={item.title}
                          style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                          }}
                        />
                      ) : (
                        <div className="h-100 d-flex flex-column align-items-center justify-content-center text-secondary">
                          <FaImage size={45} />
                          <span className="mt-2">
                            No image
                          </span>
                        </div>
                      )}
                    </div>

                    {/* EVENT DETAILS */}

                    <Card.Body className="p-4">

                      {item.category && (
                        <span
                          className="badge mb-3"
                          style={{
                            background: getCategoryColor(item.category),
                          }}
                        >
                          {item.category}
                        </span>
                      )}

                      <h5 className="fw-bold mb-3">
                        {item.title}
                      </h5>

                      <p className="text-secondary small mb-2">
                        <FaCalendarAlt className="me-2 text-primary" />
                        {formatDate(item.eventDate)}
                      </p>

                      <p className="text-secondary small mb-3">
                        <FaMapMarkerAlt className="me-2 text-primary" />
                        {item.location || "Location not specified"}
                      </p>

                      {item.description && (
                        <p className="text-secondary small mb-0">
                          {item.description}
                        </p>
                      )}

                    </Card.Body>

                    {/* ACTION BUTTONS */}

                    <Card.Footer className="bg-white border-0 p-3 d-flex gap-2">

                      <Button
                        onClick={() => editEvent(item)}
                        className="flex-fill"
                        style={{
                          background: "#4f46e5",
                          border: "none",
                        }}
                      >
                        <FaEdit className="me-2" />
                        Edit
                      </Button>

                      <Button
                        onClick={() => deleteEvent(item.id)}
                        variant="outline-danger"
                        className="flex-fill"
                      >
                        <FaTrash className="me-2" />
                        Delete
                      </Button>

                    </Card.Footer>

                  </Card>
                </motion.div>

              </Col>
            ))}

          </Row>
        )}

      </Container>
    </div>
  );
}

export default Events;
