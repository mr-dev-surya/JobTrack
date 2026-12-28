import { useNavigate } from "react-router-dom";

function NotFound() {
  const navigate = useNavigate();
  function handlenavigate() {
    navigate(-1);
  }
  return (
    <div className="vh-100 d-flex flex-column justify-content-center align-items-center">
      <h1 className="error-title display-3 fw-bold">404 Error</h1>
      <h3 className="py-2">The page you're looking for doesn't exist.</h3>
      <button className="btn btn-primary  px-4 py-2" onClick={handlenavigate}>
        Go Back
      </button>
    </div>
  );
}

export default NotFound;
