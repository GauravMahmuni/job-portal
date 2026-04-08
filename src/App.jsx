import { BrowserRouter, Routes, Route ,Link} from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import JobList from "./pages/JobList";
import AddJob from "./pages/AddJob";
import ProtectedRoute from "./components/ProtectedRoute";
function App() {
  return (
    <BrowserRouter>
      <nav className="navbar navbar-dark bg-dark p-3">
        <div className="container">
          <span className="navbar-brand">Job Portal</span>

          <div>
            <Link className="btn btn-light mx-1" to="/">Login</Link>
            <Link className="btn btn-light mx-1" to="/register">Register</Link>
            <Link className="btn btn-light mx-1" to="/jobs">Jobs</Link>
            <Link className="btn btn-warning mx-1" to="/add-job">Add Job</Link>
            
          </div>
        </div>
      </nav>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/jobs" element={<JobList />} />
        <Route path="/add-job" element={<AddJob />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;