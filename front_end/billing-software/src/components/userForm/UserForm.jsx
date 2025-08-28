const UserForm = () => {
    return (
       <div className="mx-2 mt-2">
            <div className="row">
                <div className="card col-md-8 form-container">
                    <div className="card-body">
                        <form action="">
                          
                            <div className="mb-3">
                                <label htmlFor="name" className="form-label"> Name</label>
                                <input type="text" name="name" id="name" placeholder="Jhon kumar" />

                            </div>
                             <div className="mb-3">
                                <label htmlFor="email" className="form-label">Email</label>
                                <input type="email" name="email" id="email" placeholder="yourname@example.com" />

                            </div>
                            <div className="mb-3">
                                <label htmlFor="password" className="form-label">Email</label>
                            <input type="v"
                                name="password" id="password" placeholder="*******" />

                            </div>
                            
                            <div className="mb-3">
                                <label htmlFor="bgcolor" className="form-label">Background color </label>
                                <br />
                                <input type="color" name="bgcolor"
                                    id="bgcolor"
                                    placeholder="#fff" />
                            </div>
                            <button type="submit" className="btn btn-warning w-100">Save</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default UserForm;