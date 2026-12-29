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
  }, [currentPage, keyword, status]);
  const handleAddJob = (newjob) => {
    setJob((prevjob) => [...prevjob, newjob]);
    setModal(false);
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "Applied":
        return "text-primary";
      case "Interview":
        return "text-warning";
      case "Offer":
        return "text-success";
      case "Rejected":
        return "text-danger";
      case "Saved":
        return "text-primary-emphasis";
      default:
        return "text-secondary";
    }
  };

  function handleAddOppurtunity() {
    try {
      setModal(true);
    } catch (error) {}
  }

  const indexOfLastItem = currentPage * perPage;
  const indexOfFirstItem = indexOfLastItem - perPage;
  const filterjob = job.slice(indexOfFirstItem, indexOfLastItem);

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
            />
          </div>

          {/* Dynamic Select Dropdown */}
          <select className="form-select w-auto py-1">
            {statusOptions.map((option) => (
              <option key={option.id} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <select className="form-select w-auto py-1">
            {locationOptions.map((option) => (
              <option key={option.id} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <button type="button" className=" btn btn-secondary text-nowrap">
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
            {filterjob.length > 0 ? (
              filterjob.map((job, index) => {
                return (
                  <tr key={job.id}>
                    <td>{indexOfFirstItem + index + 1}</td>
                    <td>{job.role}</td>
                    <td>{job.company}</td>
                    <td>{job.location}</td>
                    <td>{job.savedOn}</td>
                    <td className={getStatusBadge(job.status)}>{job.status}</td>
                    <td>
                      <i className="bi bi-eye-fill text-primary me-3"></i>
                      <i className="bi bi-pencil-square text-success me-3"></i>
                      <i className="bi bi-trash3 text-danger"></i>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan="7" className="text-center fw-bold py-3">
                  No Record Found
                </td>
              </tr>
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
              console.log("closeclicked iiin ");
              setModal(false);
            }}
            onAddjob={handleAddJob}
          />
        </div>
      )}
    </div>
  );
}

export default JobOppurtunities;
