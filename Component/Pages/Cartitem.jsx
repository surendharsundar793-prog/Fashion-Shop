import React, { useEffect, useState } from 'react'
import '../../assets/styles/cart.css'
import axios from 'axios'

const Cartitem = () => {
    let [item, setItem] = useState([])

    let api = async () => {
        let apifetch = await fetch(`http://localhost:4000/cartitems`)
        let data = await apifetch.json()
        setItem(data)
        // console.log(data)

    }

    // let total=price.reduce((prev)=>{
          
    // })

    let handledelete= async(id)=>{
        let bool=window.confirm("Do you want remove this item")
        if (bool) {
            await axios.delete(`http://localhost:4000/cartitems/${id}`)
            alert('item removed')
        }
        else{
            alert('item not removed')
        }
    }
    let total =item.reduce((prev,p)=> prev+Math.floor(p.price*5),0)
    useEffect(() => {
        api()
    }, [])

    return (
        <>
            <div className="showitem">
                <table border={1}>
                    <thead>
                        <tr>
                            <th>Slno</th>
                            <th>Title</th>
                            <th>Category</th>
                            <th>Price</th>
                            <th>Image</th>
                            <th>Delete</th>
                        </tr>
                    </thead>
                    <tbody>
                        {item.map((elem, index) => {
                            let { id, title, category, price, image } = elem
                            return (
                                <tr key={index}>
                                    <td>{index + 1}.</td>
                                    <td>{title}</td>
                                    <td>{category}</td>
                                    <td>₹{total}</td>
                                    <td><img src={image} alt="" /></td>
                                    <td><button onClick={()=>handledelete(id)}>Remove</button></td>
                                </tr>
                            )
                        })}
                    </tbody>
                </table>
            </div>
        </>
    )
}

export default Cartitem