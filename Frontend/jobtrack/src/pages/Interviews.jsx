function Interviews() {
  return (
    <div className="p-2">
      <div className="d-flex justify-content-between">
        {/* <div>
          
        </div> */}
        <span>
          <h1>Schedule Interview</h1>
        </span>
        <button
          className="btn btn-primary py-0"
          onClick={() => handleAddOppurtunity()}
        >
          <i className="bi bi-plus-lg pe-1"></i>Add Schedule
        </button>
      </div>
      <small>
        Plan, track, and prepare for your upcoming interview rounds.
      </small>
    </div>
  );
}

export default Interviews;
