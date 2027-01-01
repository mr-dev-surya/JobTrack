import axios from "axios";
import { useEffect, useState } from "react";
import {
  saveOpportunity,
  updateOpportunity,
} from "../services/jobOpportunityService";

function OppurtunitiesModal({ onClose, onAddjob, selectedJob }) {
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("");
  const [desc, setDesc] = useState("");
  const [url, setUrl] = useState("");
  const [salaryMin, setSalaryMin] = useState("");
  const [salaryMax, setSalaryMax] = useState("");
  const [status, setStatus] = useState("");

  const [saving, setSaving] = useState(false);
  const [apiError, setApiError] = useState("");

  // State to store field-specific error messages
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (selectedJob) {
      // Populate the form using the selected opportunity.
      setTitle(selectedJob.jobTitle || "");
      setCompany(selectedJob.companyName || "");
      setLocation(selectedJob.location || "");
      setDesc(selectedJob.description || "");
      setUrl(selectedJob.jobUrl || "");

      // Convert numeric values to strings for controlled inputs.
      setSalaryMin(selectedJob.salaryMin ?? "");
      setSalaryMax(selectedJob.salaryMax ?? "");
      // Load the existing status when editing an opportunity.
      setStatus(selectedJob.status || "SAVED");
    } else {
      // Clear the form when opening Add mode.
      setTitle("");
      setCompany("");
      setLocation("");
      setDesc("");
      setUrl("");
      setSalaryMin("");
      setSalaryMax("");
      setStatus("SAVED");
    }

    // Clear old validation and API errors when switching modes.
    setErrors({});
    setApiError("");
  }, [selectedJob]);

  function validateForm() {
    const newErrors = {};

    if (!title.trim()) {
      newErrors.title = "Job title is required.";
    }
    if (!company.trim()) {
      newErrors.company = "Company name is required.";
    }
    if (!location.trim()) {
      newErrors.location = "Location is required.";
    }

    // Validate URL only if user typed something
    if (url.trim()) {
      try {
        new URL(url.trim());
      } catch {
        newErrors.url = "Enter a valid URL (e.g., https://example.com).";
      }
    }

    // Validate Salary Range
    if (salaryMin !== "" && Number(salaryMin) < 0) {
      newErrors.salary = "Minimum salary cannot be negative.";
    } else if (salaryMax !== "" && Number(salaryMax) < 0) {
      newErrors.salary = "Maximum salary cannot be negative.";
    } else if (
      salaryMin !== "" &&
      salaryMax !== "" &&
      Number(salaryMin) > Number(salaryMax)
    ) {
      newErrors.salary =
        "Minimum salary cannot be greater than maximum salary.";
    }

    setErrors(newErrors);
    // Returns true if there are zero errors
    return Object.keys(newErrors).length === 0;
  }

  async function handleAddOppurtunity(e) {
    e.preventDefault();
    setSaving(true);
    setErrors({});
    setApiError("");

    // Stop submission if validation fails
    if (!validateForm()) {
      setSaving(false);
      return;
    }

    try {
      const newJob = {
        jobTitle: title.trim(),
        companyName: company.trim(),
        location: location.trim(),
        description: desc.trim(),
        jobUrl: url.trim(),
        salaryMin: salaryMin === "" ? null : Number(salaryMin),
        salaryMax: salaryMax === "" ? null : Number(salaryMax),
        status: status.trim(),
      };
      console.log(status);

      if (selectedJob) {
        const updateResponse = await updateOpportunity(selectedJob.id, newJob);
        onAddjob(updateResponse);
      } else {
        const response = await saveOpportunity(newJob);
        onAddjob(response);
      }
      setSaving(false);
    } catch (error) {
      setApiError(
        error.response?.data?.message ||
          "Unable to save the opportunity. Please try again.",
      );
    } finally {
      setSaving(false);
    }
    onClose();
  }

  return (
    <div
      className="modal d-block"
      style={{ background: "rgba(0, 0, 0, 0.7)", backdropFilter: "blur(1px)" }}
    >
      <div
        className="modal-dialog modal-dialog-centered"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-content border-0 shadow-lg  overflow-hidden">
          <div
            className="modal-header d-flex justify-content-between w-100"
            style={{ background: "rgba(12, 29, 74, 0.92)" }}
          >
            <h5 className="modal-title text-white">
              {selectedJob ? "Edit Opportunity" : "Add Opportunities"}
            </h5>
            <h4>
              <i className="bi bi-x-lg close-dialog" onClick={onClose}></i>
            </h4>
          </div>

          {/* noValidate disables browser default tooltips so Bootstrap messages show cleanly */}
          <form onSubmit={handleAddOppurtunity} noValidate>
            <div className="modal-body">
              {/* Job Title */}
              <div className="mb-2">
                <label className="form-label">
                  Job Title <span className="text-danger">*</span>
                </label>
                <input
                  type="text"
                  value={title}
                  autoFocus
                  onChange={(e) => {
                    setTitle(e.target.value);
                    if (errors.title) setErrors({ ...errors, title: "" });
                  }}
                  className={`form-control ${errors.title ? "is-invalid" : ""}`}
                  placeholder="Enter Job Title"
                />
                {errors.title && (
                  <div className="invalid-feedback">{errors.title}</div>
                )}
              </div>

              {/* Company Name */}
              <div className="mb-2">
                <label className="form-label">
                  Company Name <span className="text-danger">*</span>
                </label>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => {
                    setCompany(e.target.value);
                    if (errors.company) setErrors({ ...errors, company: "" });
                  }}
                  className={`form-control ${errors.company ? "is-invalid" : ""}`}
                  placeholder="Enter Company Name"
                />
                {errors.company && (
                  <div className="invalid-feedback">{errors.company}</div>
                )}
              </div>

              {/* Location */}
              <div className="mb-2">
                <label className="form-label">
                  Location <span className="text-danger">*</span>
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => {
                    setLocation(e.target.value);
                    if (errors.location) setErrors({ ...errors, location: "" });
                  }}
                  className={`form-control ${errors.location ? "is-invalid" : ""}`}
                  placeholder="Enter Location"
                />
                {errors.location && (
                  <div className="invalid-feedback">{errors.location}</div>
                )}
              </div>

              {/* Job Description */}
              <div className="mb-2">
                <label className="form-label fw-semibold small">
                  Job Description
                </label>
                <textarea
                  rows="2"
                  value={desc}
                  onChange={(e) => setDesc(e.target.value)}
                  className="form-control"
                  placeholder="Enter Job Description"
                ></textarea>
              </div>

              {/* Job Posting URL */}
              <div className="mb-2">
                <label className="form-label">Job Posting URL</label>
                <input
                  type="url"
                  value={url}
                  onChange={(e) => {
                    setUrl(e.target.value);
                    if (errors.url) setErrors({ ...errors, url: "" });
                  }}
                  className={`form-control ${errors.url ? "is-invalid" : ""}`}
                  placeholder="https://example.com"
                />
                {errors.url && (
                  <div className="invalid-feedback">{errors.url}</div>
                )}
              </div>

              {/* Salary Range */}
              <div className="mb-2">
                <label className="form-label">Salary Range</label>
                <div className="d-flex">
                  <input
                    type="number"
                    value={salaryMin}
                    onChange={(e) => {
                      setSalaryMin(e.target.value);
                      if (errors.salary) setErrors({ ...errors, salary: "" });
                    }}
                    className={`form-control me-3 ${errors.salary ? "is-invalid" : ""}`}
                    placeholder="Minimum"
                  />
                  <input
                    type="number"
                    value={salaryMax}
                    onChange={(e) => {
                      setSalaryMax(e.target.value);
                      if (errors.salary) setErrors({ ...errors, salary: "" });
                    }}
                    className={`form-control ${errors.salary ? "is-invalid" : ""}`}
                    placeholder="Maximum"
                  />
                </div>
                {selectedJob && (
                  <div>
                    <label className="form-labe">Status</label>
                    <select
                      className="form-select"
                      value={status}
                      onChange={(e) => setStatus(e.target.value)}
                    >
                      <option value="SAVED">SAVED</option>
                      <option value="APPLIED">APPLIED</option>
                      <option value="INTERVIEW">INTERVIEW</option>
                      <option value="OFFER">OFFER</option>
                      <option value="REJECTED">REJECTED</option>
                    </select>
                  </div>
                )}
                {errors.salary && (
                  <div className="text-danger small mt-1">{errors.salary}</div>
                )}
              </div>
            </div>

            <div className="modal-footer ">
              <button
                className="btn btn-secondary px-3 fw-semibold"
                onClick={onClose}
                type="button"
              >
                Cancel
              </button>
              <button
                className="btn btn-primary px-3 fw-semibold"
                type="submit"
                disabled={saving}
              >
                {saving ? "Saving..." : selectedJob ? "Update" : "Save"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default OppurtunitiesModal;
