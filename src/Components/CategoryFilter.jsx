const CategoryFilter = ({filterHandler}) =>{
    return(
        <>
        <div>
          <select name="categories"  className="py-3 px-4 border rounded-lg" onChange={filterHandler} >
            <option value="all">All</option>
            <option value="mobile">Mobile</option>
            <option value="fashion">Fashion</option>
            <option value="computers">Computers</option>
            <option value="Accessories">Accessories</option>
            <option value="Appliances">Appliances</option>
            <option value="Furniture">Furniture</option>
          </select>
        </div>
        </>
    )
}
export default CategoryFilter