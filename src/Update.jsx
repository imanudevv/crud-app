import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useState, useEffect } from "react";
import { updateUser } from "./UserReducer";

function Update() {
  const { id } = useParams();
  const users = useSelector((state) => state.users);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [unname, setName] = useState(""); 
  const [unemail, setEmail] = useState("");

  useEffect(() => {
    console.log("Loading user with ID:", id);
    const existingUser = users.find(user => user.id === parseInt(id));
    
    if (existingUser) {
      console.log("Found user:", existingUser);
      setName(existingUser.name);
      setEmail(existingUser.email);
    } else {
      console.log("User not found with ID:", id);
    }
  }, [id, users]);

  const handleUpdate = (event) => {
    event.preventDefault();
    console.log("Updating user:", { id, name: unname, email: unemail });
    dispatch(updateUser({
        id: parseInt(id),
        name: unname,
        email: unemail
    }));
    navigate('/');
  };

  return (
    <div className='d-flex w-100 vh-100 justify-content-center align-items-center'>
      <div className='w-50 border bg-secondary text-white p-5'>
        <h3>Update user (ID: {id})</h3>
        <form onSubmit={handleUpdate}>
          <div>
            <label htmlFor="name">Name:</label>
            <input
              type="text"
              name="name"
              className="form-control"
              placeholder="enter name"
              value={unname}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="email">Email:</label>
            <input
              type="email"
              name="email"
              className="form-control"
              placeholder="enter email"
              value={unemail}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <br />
          <button className="btn btn-info">Submit</button>
        </form>
      </div>
    </div>
  );
}

export default Update;
