import React from 'react'

const Bottom = () => {
  return (
    <div className='bottom'>
      <div className="left">
        <p>42 high-end residences currently being<br></br> transformed by our Curated Concrete palette.</p>
        <div className="people">
          <div id='p-1' className="image">
            <img src="https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />
          </div>
          <div id='p-2' className="image">
            <img src="https://plus.unsplash.com/premium_photo-1689551671541-31a345ce6ae0?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />
          </div>
          <div id='p-3' className="image">
            <img src="https://images.unsplash.com/photo-1609708993734-29d07306bdc7?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" />
          </div>
        </div>
      </div>
      <div className="right">
        <a href="#">Material Lab</a>
        <a href="#">3D Visualization</a>
        <a href="#">The Design Audit</a>
      </div>
    </div>
  )
}

export default Bottom
