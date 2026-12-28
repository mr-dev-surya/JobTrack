import { useState } from "react";

function OppurtunitiesModal({ onClose, onAddjob }) {
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("");
  const [desc, setDesc] = useState("");
  const [url, setUrl] = useState("");
  const [salaryMin, setSalaryMin] = useState("");
  const [salaryMax, setSalaryMax] = useState("");

  // State to store field-specific error messages
  const [errors, setErrors] = useState({});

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

  function handleAddOppurtunity(e) {
    e.preventDefault();

    // Stop submission if validation fails
    if (!validateForm()) return;

    const newJob = {
      id: Date.now(),
      role: title.trim(),
      company: company.trim(),
      location: location.trim(),
      desc: desc.trim(),
      url: url.trim(),
      savedOn: new Date().toLocaleDateString("en-GB"),
      status: "Saved",
      salaryMin: salaryMin ? Number(salaryMin) : 0,
      salaryMax: salaryMax ? Number(salaryMax) : 0,
    };

    onAddjob(newJob);
    onClose();
  }

  return (
    <div className="modal d-block" style={{ background: "rgba(0, 0, 0, 0.7)" }}>
      <div
        className="modal-dialog modal-dialog-centered"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-content px-2">
          <div className="modal-header d-flex justify-content-between">
            <h5 className="modal-title">Add Opportunities</h5>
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
                <label className="form-label">Job Description</label>
                <input
                  type="text"
                  value={desc}
                  onChange={(e) => setDesc(e.target.value)}
                  className="form-control"
                  placeholder="Enter Job Description"
                />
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
                {errors.salary && (
                  <div className="text-danger small mt-1">{errors.salary}</div>
                )}
              </div>
            </div>

            <div className="modal-footer">
              <button
                className="btn btn-secondary px-3"
                onClick={onClose}
                type="button"
              >
                Cancel
              </button>
              <button className="btn btn-primary px-3" type="submit">
                Save
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default OppurtunitiesModal;
