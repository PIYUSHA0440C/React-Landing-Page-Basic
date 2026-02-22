import React from 'react'
import Button from './Button'

const Materials = () => {
    return (
        <div className='materials'>
            <div className="description">
                <h5>Materials</h5>
                <p>Sourcing the tactile foundations of modern spatial design.</p>
                <Button placeholder="Request Samples" />
            </div>

            <div className="material material1">
                <h6>Porous Travertine</h6>
                <img src="https://images.unsplash.com/photo-1763485956343-61b0163a3e7e?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Stone Texture" />
            </div>

            <div className="material material2">
                <h6>Carbonized Walnut</h6>
                <img src="https://images.unsplash.com/photo-1525947088131-b701cd0f6dc3?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Wood Texture" />
            </div>
        </div>
    )
}

export default Materials
