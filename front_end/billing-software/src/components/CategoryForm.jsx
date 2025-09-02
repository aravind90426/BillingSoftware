import { useContext, useEffect, useState } from "react";
import { assets } from "../assets/assets";
import { addCategory } from "../service/CategoryService";
import { AppContext } from '../context/AppContext';   
import toast from "react-hot-toast";
const CategoryForm = () => {
    const { categories, setCategories } = useContext(AppContext);

    const [loading, setLoading] = useState(false);
    const [image, setImage] = useState(false);
    const [data, setData] = useState({
        name: "",
        description: "",
        bgColor: '#2c2c2c',
    });
    useEffect(() => {
        console.log(data)
            
    }, [data]);

    const onSubmitHandler = async (e) => {
        e.preventDefault();
       
        if (!image) {
            toast.error("please select category Image");
            
            return;
        }
         setLoading(true);
        const formData = new FormData();
        formData.append('category', JSON.stringify(data))
        formData.append("file", image);
        try {
            const response = await addCategory(formData);
            if (response.status === 201) {
                setCategories([...categories, response.data]);
                toast.success("category added successfully.");
                setData({
                    name: "",
                    description: "",
                     bgColor: '#2c2c2c',
                })
                
            }
        } catch (err){
            console.error(err);
            toast.error("please select category Image");
        } finally {
            setLoading(false);
        }
        
    }

    const onChangeHandler = (e) => {
        const value = e.target.value;
        const name = e.target.name;
        setData((data) => ({ ...data, [name]: value }));
    }
    return (
        <div className="mx-2 mt-2">
            <div className="row">
                <div className="card col-md-12 form-container">
                    <div className="card-body ">
                        <form onSubmit={onSubmitHandler}>
                            <div className="mb-3">
                                <label htmlFor="image" className="form-label">
                                      <img src={image? URL.createObjectURL(image):assets.upload } alt="" width={48}></img>
                                </label>
                                <input type="file" name="image" id="image"  className="form-control" hidden onChange={(e)=>{setImage(e.target.files[0])}}/>
                            </div>
                            <div className="mb-3">
                                <label htmlFor="name" className="form-label"> Name</label><br />
                                <input type="text"
                                    name="name"
                                    id="name"
                                    placeholder="Category Name"
                                    className="form-control"
                                    onChange={onChangeHandler}
                                    value={data.name}
                                />

                            </div>
                             <div className="mb-3">
                                <label htmlFor="description" className="form-label"> Description</label><br />
                                <textarea 
                                    rows="5"
                                    name="description"
                                    id="description" placeholder="Write content here..."
                                    className="form-control"
                                    onChange={onChangeHandler}
                                    value={data.description}
                                ></textarea>

                            </div>
                            <div className="mb-3">
                                <label htmlFor="bgcolor" className="form-label">Background color </label>
                                <br />
                                <input type="color"
                                    name="bgColor"
                                    id="bgcolor"
                                    placeholder="#fff"
                                   
                                      onChange={onChangeHandler}
                                    value={data.bgColor}
                                />
                            </div>
                            <button type="submit" className="btn btn-warning w-100"
                                disabled={loading}>{ loading?"Loading...":"Submit"}</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default CategoryForm;