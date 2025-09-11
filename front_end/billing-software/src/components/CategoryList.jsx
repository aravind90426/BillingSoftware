
import { useContext, useState, useEffect } from "react";
import "./categoryList/CategoryList.css"
import { AppContext } from '../context/AppContext';
import toast from "react-hot-toast";
import { deleteCategory } from "../service/CategoryService";

const CategoryList = () => {
    
  
  const { categories, setCategories } = useContext(AppContext); 
    const [searchTerm, setSearchTerm] = useState('');
    const [filteredCategories, setFilteredCategories] = useState([]);
    

    useEffect(() => {
    setFilteredCategories(
      categories.filter(category =>
        category.name.toLowerCase().includes(searchTerm.toLowerCase())
      )
    );
  }, [categories, searchTerm]);
    
   const deleteByCategoryId = async (categoryId) => {
       try {
           const response = await deleteCategory(categoryId);
           if (response.status == 204) {
              const updatedCategories = categories.filter(cat => cat.categoryId !== categoryId);
             setCategories(updatedCategories);
                     toast.success("Category deleted Successfully");

           }
           else {
               toast.error("Unable to delete the Category")
               
           }
       } catch {
            console.error("Failed to delete category:");
       toast.error("Something went wrong while deleting the category");
       }
   }

    return (
        <div className="category-list-container" style={{ height: '100vh', overflowY: 'auto', overflowX: 'hidden' }}>
            
            <div className="row pe-2">
                <div className="input-group mb-3">
                    <input type="text"
                        name="keyword"
                        placeholder="search by keyword"
                        id="keyword"
                        className="form-control"
                        onChange={(e) => setSearchTerm(e.target.value)}
                        value={searchTerm}
                    />
                    <span className="input-group-text bg-warning">
                        <i className="bi bi-search"></i>
                    </span>
                </div>
            </div>
            <div className="row g-3 pe-2">
                {filteredCategories.map((category,index) => (
                 <div key={index} className="col-12">
                    <div   className="card p-3 " style={{ backgroundColor: category.bgColor }}>
                        <div className="d-flex align-items-center">
                                <div style={{ marginRight: '15px' }}>
                                    <img src={category.imgUrl} alt={category.name} className="category-image"/>
                                </div>
                                <div className="flex-grow-1">
                                    <h5 className="mb-1 text-white">{category.name}</h5>
                                    <p className="mb-0 text-white">{category.itemsCount} Items</p>
                                </div>
                                <div>
                                    <button className="btn btn-danger btn-5m"
                                    onClick={()=>deleteByCategoryId(category.categoryId)}>
                                        <i className="bi bi-trash"></i>
                                    </button>
                             </div>
                        </div>
                     </div>
                </div>
                ))}
            </div>
        </div>
    )
}
export default CategoryList;