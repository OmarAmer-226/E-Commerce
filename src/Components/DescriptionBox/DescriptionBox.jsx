import React from 'react'
import './DescriptionBox.css'
const DescriptionBox = ()=> {
    return (
        <div className="descriptionbox">
            <div className="descriptionbox-navigator">
                <div className="descriptionbox-nav-box">Description</div>
                <div className="descriptionbox-nav-box fade">Reviews (122)</div>
            </div>
            <div className="descriptionbox-description">
                <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                     Minima, eligendi sed beatae porro accusamus nisi minus 
                     nobis laboriosam aliquam iure libero? Optio eveniet modi 
                     quasi impedit sequi! Magnam dolorem suscipit cupiditate, 
                     consectetur, nulla molestiae, pariatur sequi non accusamus fugit voluptatibus?</p>
            </div>
        </div>
    )
}

export default DescriptionBox