import React, { useState, useEffect } from 'react'



export default function Content() {

    // const [num, setNum] = React.useState(0)
    // useEffect(() => (
    //     console.log('num has changed:', num)
    // ), [num])

    // const handleClick = () => {
    //     setNum(num + 1)
    // }

    // const handleClear = () => {
    //     setNum(0)
    // }

    const [testString, setTestString] = useState("")

    useEffect(() => {
        fetch("http://127.0.0.1:5000/test")
            .then(res => res.text())
            .then(text => setTestString(text))
            .catch(err => console.log(err))
    }, [])


    return (
        <div>
            {testString}
            <div>
                What is our plan?
                <br></br>
                - have different pizza toppings/materials, display materials and units
                <br></br>
                - be able to order supplies (increase existing number of pepperonis, etc)
                <br></br>
                - have a "recipe" for a pizza. we can start with a standard one, then in the next version make it customizable
                <br></br>
                - make pizza function - subtracts existing ingredients -- if there's not enough ingredients, cancell the transaction and return a message that says it couldn't be made.
                <br></br>
                - i could potentially create a png of toppings and combine them together which would be really cute...
            </div>
        </div>
    )
  } 