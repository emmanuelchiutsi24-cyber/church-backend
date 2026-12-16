
import { useState } from "react";
import axios from "axios";

function Documents() {
  const [documentData, setDocumentData] = useState({
    title: "",
    category: "",
    description: "",
    file: null,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const API_URL = "http://localhost:8080/api/documents/upload";

  const handleChange = (e) => {
    const { name, value } = e.target;

    setDocumentData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    setDocumentData((prev) => ({
      ...prev,
      file: e.target.files[0] || null,
    }));
  };

  const submit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!documentData.title.trim()) {
      setError("Please enter the document title.");
      return;
    }

    if (!documentData.category) {
      setError("Please select a document category.");
      return;
    }

    if (!documentData.file) {
      setError("Please select a document to upload.");
      return;
    }

    const formData = new FormData();

    formData.append("title", documentData.title);
    formData.append("category", documentData.category);
    formData.append("description", documentData.description);
    formData.append("file", documentData.file);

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

      console.log("Document uploaded:", response.data);

      setSuccess("Document uploaded successfully!");

      setDocumentData({
        title: "",
        category: "",
        description: "",
        file: null,
      });

      e.target.reset();

    } catch (err) {
      console.error("Document upload error:", err);

      setError(
        err.response?.data?.message ||
        err.response?.data ||
        "Failed to upload document. Please try again."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-4 mb-5">

      <h2 className="fw-bold text-primary mb-2">
        Document Management
      </h2>

      <p className="text-muted mb-4">
        Upload and manage parish documents.
      </p>

      {error && (
        <div className="alert alert-danger">
          {typeof error === "string" ? error : "Upload failed. Please try again."}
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
                Document Title
              </label>

              <input
                type="text"
                name="title"
                className="form-control"
                placeholder="Example: June Parish Newsletter"
                value={documentData.title}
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
                value={documentData.category}
                onChange={handleChange}
                required
              >
                <option value="">Select Category</option>
                <option value="Newsletter">Newsletter</option>
                <option value="Forms">Forms</option>
                <option value="Letters">Letters</option>
                <option value="Meeting Minutes">Meeting Minutes</option>
                <option value="Reports">Reports</option>
                <option value="Catechism">Catechism</option>
                <option value="Guild Documents">Guild Documents</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">
                Description
              </label>

              <textarea
                name="description"
                className="form-control"
                rows="4"
                placeholder="Describe this document"
                value={documentData.description}
                onChange={handleChange}
              />
            </div>

            <div className="mb-4">
              <label className="form-label fw-semibold">
                Upload Document
              </label>

              <input
                type="file"
                className="form-control"
                accept=".pdf,.doc,.docx"
                onChange={handleFileChange}
                required
              />

              <small className="text-muted">
                Accepted formats: PDF, DOC and DOCX.
              </small>
            </div>

            <button
              type="submit"
              className="btn btn-primary px-4"
              disabled={loading}
            >
              {loading ? "Uploading..." : "Upload Document"}
            </button>

          </form>

        </div>
      </div>

    </div>
  );
}

export default Documents;
