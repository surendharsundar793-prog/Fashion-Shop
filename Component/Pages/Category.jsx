import React, { useEffect, useState } from 'react'
import '../../assets/styles/product.css'
import axios from 'axios'

const Category = () => {
    let [product, setProduct] = useState([])
    let [category, setCategory] = useState([])
    let apifetch = async () => {
        let fetchapi = await fetch(`http://localhost:4000/products`)
        let apidata = await fetchapi.json()
        setProduct(apidata)
    }
    useEffect(() => {
        apifetch()
    }, [])
    // console.log(product)
    let handle = (e) => {
        let list = e.target.innerText
        let listdata = product.filter((elem) => {
            return elem.category === list
        })
        setCategory(listdata)
    }
    // console.log(category)
    let handledelete = async (id) => {
        let bool = window.confirm(`Do you want delete this item`)
        if (bool) {
            await axios.delete(`http://localhost:4000/products/${id}`)
            // setCategory(category.filter((elem)=>elem.id !== id))
            // setProduct(product.filter((elem)=>elem.id !== id))
            alert('deleted')
            // apifetch();
        }
        else {
            alert("not deleted")
        }
    }
    let addcart = async (id) => {
        let cartItem = product.find((elem) => elem.id === id);
        await fetch(`http://localhost:4000/cartitems`, {
            method: "POST",
            headers: { "Content-Type": "application/json" 
            },
            body: JSON.stringify(cartItem)
        });

        alert("Item added to cart");
    };

    return (
        <>
            <div className="category">
                <div className="category-box">
                    <ul>
                        <li onClick={handle}>men's clothing</li>
                        <li onClick={handle}>jewelery</li>
                        <li onClick={handle}>electronics</li>
                        <li onClick={handle}>women's clothing</li>
                    </ul>
                </div>
                <div className="result">
                    {category.map((elem, index) => {
                        let { id, title, price, description, image, rating } = elem
                        return (
                            <>
                                <div className="card" key={index}>
                                    {/* <div className="category">{category}</div> */}
                                    <img src={image} alt="no image" />
                                    <div className="title">{title}</div>
                                    <div className="item">
                                        <div className="rate">⭐ {rating.rate} / 5 ({rating.count}) </div>
                                        <div className="price">₹{Math.floor(price * 10)}</div>
                                    </div>
                                    <div className="description">{description}</div>
                                    <div className="btn">
                                        <button onClick={() => addcart(id)}>Add item</button>
                                        <button onClick={() => handledelete(id)}>Remove item</button>
                                    </div>
                                </div>
                            </>
                        )
                    })}
                </div>
                <div className="back">
                    {/* <img src={back} alt="" /> */}
                    <h1>Explore Our Fashion Hub</h1>
                    <p>50% Sale is on Our Fashion Shop Go And Grab it</p>
                </div>
            </div>
        </>
    )
}

export default Category