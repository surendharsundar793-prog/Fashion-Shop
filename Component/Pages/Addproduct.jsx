import React, { useState } from 'react'
import '../../assets/styles/addproduct.css'

const Addproduct = () => {
    let [formdata, setFormdata] = useState({
        title: "",
        price: "",
        description: "",
        category: "",
        image: "",
        rating: {
            rate: "",
            count: ""
        } 
    })

    let handleinput = (e) => {
        let key = e.target.name
        let val = e.target.value
        if (key === 'rate' || key === 'count') {
            setFormdata({
                ...formdata,rating:{
                    ...formdata.rating,
                    [key] : val
                }
            })
        }
        else{
            setFormdata({
                ...formdata,
                [key] : val
            })
        }
        // let newproduct = {
        //     ...formdata,
        //     [key] : val
        // }
        // setFormdata(newproduct)
    }
    // let handlerate=(e)=>{
    //     let key =e.target.name
    //     let val =e.target.value

    //     let ratingg ={
    //         ...formdata,rating:
    //         (
    //         [key] = val
    //         )
    //     }
    //     setFormdata(ratingg)

    // }

    let handlesubmit = (e) => {
        e.preventDefault()
        // console.log(formdata)

        fetch(`http://localhost:4000/products`, {
            method : 'POST',
            headers : {'content-type' : 'application/json'},
            body : JSON.stringify(formdata)

        })
        alert('Product added')
        window.location.reload()
    }
    return (
        <>
            <div className="addproduct">
                <div className="header">
                    <h2>Add Product</h2>
                </div>
                <div className="form-box">
                    <form onSubmit={handlesubmit}>
                        <input
                            type="text"
                            placeholder='Enter Title'
                            name='title'
                            value={formdata.title}
                            onChange={handleinput}
                        />

                        <input
                            type="number"
                            placeholder='Enter Price'
                            name='price'
                            value={formdata.price}
                            onChange={handleinput}
                        />

                        <input
                            type="text"
                            placeholder='Enter Description'
                            name='description'
                            value={formdata.description}
                            onChange={handleinput}
                        />

                        <select value={formdata.category} name='category' onChange={handleinput}>

                            <option value="select">--select--</option>
                            <option value="men's clothing">men's clothing</option>
                            <option value="jewelry">jewelry</option>
                            <option value="electronics">electronics</option>
                            <option value="women's clothing">women's clothing</option>

                        </select>

                        <input
                            type="text"
                            placeholder='Enter image url'
                            name='image'
                            value={formdata.image}
                            onChange={handleinput}
                        />
                        <input
                            type="number"
                            placeholder='Enter Rating'
                            name='rate'
                            value={formdata.rating.rate}
                            onChange={handleinput}
                        />
                        <input
                            type="number"
                            placeholder='enter count'
                            name='count'
                            value={formdata.rating.count}
                            onChange={handleinput}

                        />

                        <button type='submit'>Submit</button>

                    </form>
                </div>
            </div>

        </>
    )
}

export default Addproduct