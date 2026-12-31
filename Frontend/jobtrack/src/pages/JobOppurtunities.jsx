import { useEffect, useState } from "react";
import OppurtunitiesModal from "../Components/OppurtunitiesModal";
import Pagination from "../Components/Pagination";
import { searchOpportunity } from "../services/jobOpportunityService";

function JobOppurtunities() {
  const statusOptions = [
    { id: "all", label: "All Statuses", value: "" },
    { id: "applied", label: "Applied", value: "Applied" },
    { id: "interview", label: "Interview", value: "Interview" },
    { id: "offer", label: "Offer", value: "Offer" },
    { id: "rejected", label: "Rejected", value: "Rejected" },
  ];

  const locationOptions = [
    { id: "all", label: "All Locations", value: "" },
    { id: "remote", label: "Remote", value: "Remote" },
    { id: "chennai", label: "Chennai", value: "Chennai" },
    { id: "bengaluru", label: "Bengaluru", value: "Bengaluru" },
    { id: "hyderabad", label: "Hyderabad", value: "Hyderabad" },
  ];

  const [job, setJob] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [modal, setModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [totalPage, setTotalPage] = useState(0);
  const [keyword, setKeyword] = useState("");
  const [status, setStatus] = useState("");
  const [refresh, setRefresh] = useState(0);
  const [selectedJob, setSelectedJob] = useState(null);

  const perPage = 3;

  useEffect(() => {
    const fetchOpportunities = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await searchOpportunity({
          keyword: keyword,
          status: status,
          page: currentPage - 1,
          size: perPage,
        });

        setJob(response.content);
        setTotalPage(response.totalPage);
      } catch (error) {
        setError(
          error.response?.data?.message || "unable to load job Opportunities",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchOpportunities();
  }, [currentPage, keyword, status, refresh]);

  const getStatusConfig = (status) => {
    switch (status?.toUpperCase()) {
      case "APPLIED":
        return {
          icon: "bi-send-fill",
          color: "text-primary",
          label: "APPLIED",
        };
      case "INTERVIEW":
        return {
          icon: "bi-calendar-event-fill",
          color: "text-warning-emphasis",
          label: "INTERVIEW",
        };
      case "OFFER":
        return {
          icon: "bi-check-circle-fill",
          color: "text-success",
          label: "OFFER",
        };
      case "REJECTED":
        return {
          icon: "bi-x-circle-fill",
          color: "text-danger",
          label: "REJECTED",
        };
      case "SAVED":
        return {
          icon: "bi-bookmark-fill",
          color: "text-info-emphasis",
          label: "SAVED",
        };
      default:
        return {
          icon: "bi-circle-fill",
          color: "text-secondary",
          label: status,
        };
    }
  };

  function handleAddOppurtunity() {
    try {
      setModal(true);
    } catch (error) {}
  }

  const handleAddJob = () => {
    setRefresh((prev) => prev + 1);
    setModal(false);
  };

  const handleEditOpportunity = (selectedOpportunity) => {
    setSelectedJob(selectedOpportunity);
    setModal(true);
  };

  return (
    <div className="p-2">
      <div className="d-flex justify-content-between">
        {/* <div>
          
        </div> */}
        <span>
          <h1>My Jobs</h1>
        </span>
        <button
          className="btn btn-primary py-0"
          onClick={() => handleAddOppurtunity()}
        >
          <i className="bi bi-plus-lg pe-1"></i>Add Oppurtunities
        </button>
      </div>
      <small className="text-muted">
        Save and track your job. You're Intrested in
      </small>
      <div className="border p-2 rounded mt-2">
        <form className="d-flex align-jobs-center gap-2">
          {/* Unified Search Input */}
          <div className="input-group w-50 flex-grow-1">
            <span className="input-group-text bg-white border-end-0">
              <i className="bi bi-search text-muted"></i>
            </span>
            <input
              type="search"
              placeholder="Search by job title or company"
              className="form-control border-start-0 ps-0 py-1 shadow-none"
              value={keyword}
              onChange={(e) => {
                setKeyword(e.target.value);
                setCurrentPage(1);
              }}
            />
          </div>

          {/* Dynamic Select Dropdown */}
          <select
            className="form-select w-auto py-1"
            value={status}
            onChange={(e) => {
              setStatus(e.target.value);
              setCurrentPage(1);
            }}
          >
            <option value="">All Statuses</option>
            <option value="SAVED">SAVED</option>
            <option value="APPLIED">APPLIED</option>
            <option value="INTERVIEW">INTERVIEW</option>
            <option value="OFFER">OFFER</option>
            <option value="REJECTED">REJECTED</option>
          </select>
          <select className="form-select w-auto py-1">
            {locationOptions.map((option) => (
              <option key={option.id} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <button
            type="button"
            className=" btn btn-secondary text-nowrap"
            onClick={() => {
              setKeyword("");
              setStatus("");
              setCurrentPage(1);
            }}
          >
            <i className="bi bi-arrow-repeat pe-2"></i>Clear Filters
          </button>
        </form>
      </div>
      <div className="table-reponsive mt-3">
        <table className="table table-bordered table-hover align-middle">
          <thead className="table-light align-middle fw-semibold">
            <tr>
              <td>S.No</td>
              <td>Role</td>
              <td>Company Name</td>
              <td>Location</td>
              <td>Saved On</td>
              <td>Status</td>
              <td>Action</td>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="7" className="text-center fw-semibold">
                  Loading Opportunities....
                </td>
              </tr>
            ) : error ? (
              <tr>
                <td colSpan="7" className="text-center text-danger fw-semibold">
                  {error}
                </td>
              </tr>
            ) : job.length === 0 ? (
              <tr>
                <td colSpan="7" className="text-center fw-semibold">
                  No job opportunities found. Start by adding one!
                </td>
              </tr>
            ) : (
              job.map((job, index) => {
                return (
                  <tr key={job.id}>
                    <td>{(currentPage - 1) * 3 + index + 1}</td>
                    <td>{job.jobTitle}</td>
                    <td>{job.companyName}</td>
                    <td>{job.location}</td>
                    <td>{job.savedOn}</td>
                    <td>
                      {(() => {
                        const config = getStatusConfig(job.status);
                        return (
                          <span
                            className={`d-inline-flex align-items-center gap-2 fw-semibold ${config.color}`}
                          >
                            <i className={`bi ${config.icon}`}></i>
                            <span>{config.label}</span>
                          </span>
                        );
                      })()}
                    </td>

                    <td>
                      <i className="bi bi-eye-fill text-primary me-3"></i>
                      <i
                        className="bi bi-pencil-square text-success me-3"
                        onClick={() => handleEditOpportunity(job)}
                      ></i>
                      <i className="bi bi-trash3 text-danger"></i>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
      {totalPage > 1 && (
        <Pagination
          totalPages={totalPage}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
        />
      )}
      {/* Pagination({ totalPages, currentPage, setCurrentPage }) { */}
      {modal && (
        <div>
          <OppurtunitiesModal
            onClose={() => {
              setModal(false);
            }}
            onAddjob={handleAddJob}
            selectedJob={selectedJob}
          />
        </div>
      )}
    </div>
  );
}

export default JobOppurtunities;
