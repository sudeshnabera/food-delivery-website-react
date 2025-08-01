import React, {useEffect} from 'react'
import "./List.css"
import axiox from 'axios'
import { toast } from 'react-toastify'


const List = ({url}) => {
  const [list, setList] = React.useState([])

  const fetchList = async () => {
    const responce = await axiox.get( `${url}/api/food/list`)
    if (responce.data.success) {
      setList(responce.data.foodItems)
    } else {
      console.error('Failed to fetch list')
    }
  }
  const deleteItem = async (id) => {
    const responce = await axiox.post(`${url}/api/food/remove`, {id:id})
    if (responce.data.success) {
      fetchList()
      toast.success('Product Removed successfully');
    } else {
      toast.error('Failed to Removed item');
    }
  }
  useEffect(() => {
    fetchList()
  }, [])

  return (
    <div className='list add flex-col'>
      <p>All Food List</p>
      <div className="list-table">
        <div className="list-table-format title">
          <b>Image</b>
          <b>Name</b>
          <b>Category</b>
          <b>Price</b>
          <b>Action</b>
        </div>
        {list.map((item, index) =>  {
          return (
            <div className="list-table-format" key={index}>
              <img src={`http://localhost:4000/images/${item.image}`} alt={item.name} />
              <p>{item.name}</p>
              <p>{item.category}</p>
              <p>${item.price}</p>
              <p onClick={()=>deleteItem(item._id)} className='cursor'>X</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default List