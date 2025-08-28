import React from 'react'
import CategoryForm from '../../components/CategoryForm'
import CategoryList from '../../components/CategoryList'
import './Category.css'
const Category = () => {
  return (
      <div className="category-container text-light">
          
          <div className="left-column">
              <CategoryForm/>
          </div>
          <div className="right-column">
            <CategoryList/>
          
          </div>
    </div>
  )
}

export default Category