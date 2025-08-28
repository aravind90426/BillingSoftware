

import ItemForm from '../../components/itemForm/itemForm'
import ItemList from '../../components/itemList/ItemList'
import './Items.css'
import React from 'react'

const Items = () => {
  return (
    <div className="manage-items-container text-light">
          
      <div className="left-column">
        
            <ItemForm/>
          </div>
          <div className="right-column">
             <ItemList/>
          </div>
    </div>
  )
}

export default Items