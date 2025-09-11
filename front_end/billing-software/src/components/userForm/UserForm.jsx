import { useState } from "react";
import { addUser } from "../../service/UserService";
import toast from "react-hot-toast";

const UserForm = ({ setUsers }) => {
    const [loading, setLoading] = useState(false);

    
    const roles = ["ROLE_USER", "ROLE_ADMIN"];

    const [data, setData] = useState({
        name: "",
        email: "",
        password: "",
        role: roles[0] 
    });

    const onChangehandler = (e) => {
        const { name, value } = e.target;
        setData((prev) => ({ ...prev, [name]: value }));
    };

    const onSubmitHandler = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            console.log("Sending request data:", data); 
            const response = await addUser(data);
            setUsers((prev) => [...prev, response.data]);
            toast.success("User Added");
            setData({
                name: "",
                email: "",
                password: "",
                role: roles[0]
            });
        } catch (e) {
            console.error(e);
            toast.error("Error adding user");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="mx-2 mt-2">
            <div className="row">
                <div className="card col-md-12 form-container">
                    <div className="card-body">
                        <form onSubmit={onSubmitHandler}>
                            <div className="mb-3">
                                <label htmlFor="name" className="form-label">Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    id="name"
                                    placeholder="Jhon kumar"
                                    onChange={onChangehandler}
                                    value={data.name}
                                    className="form-control"
                                />
                            </div>

                            <div className="mb-3">
                                <label htmlFor="email" className="form-label">Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    id="email"
                                    placeholder="yourname@example.com"
                                    onChange={onChangehandler}
                                    value={data.email}
                                    className="form-control"
                                />
                            </div>

                            
                            <div className="mb-3">
                                <label htmlFor="role" className="form-label">Role</label>
                                <select
                                    name="role"
                                    id="role"
                                    onChange={onChangehandler}
                                    value={data.role}
                                    className="form-control"
                                >
                                    {roles.map((role) => (
                                        <option key={role} value={role}>
                                            {role.replace("ROLE_", "")}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="mb-3">
                                <label htmlFor="password" className="form-label">Password</label>
                                <input
                                    type="password"
                                    name="password"
                                    id="password"
                                    placeholder="*******"
                                    onChange={onChangehandler}
                                    value={data.password}
                                    className="form-control"
                                />
                            </div>

                            

                            <button
                                type="submit"
                                className="btn btn-warning w-100"
                                disabled={loading}
                            >
                                {loading ? "Loading.." : "Save"}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserForm;
