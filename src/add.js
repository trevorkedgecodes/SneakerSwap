import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Navigation from './navigation';


const Add = (props) => {
    const location = useLocation();
    const username = location.state.username;

    const [shoename, setShoename] = useState("");
    const [material, setMaterial] = useState("");
    const [brand, setBrand] = useState("");
    const [price, setPrice] = useState("");
    const [size, setSize] = useState("");
    const [condition, setCondition] = useState("");
    const [shoenameError, setShoenameError] = useState("");
    const [materialError, setMaterialError] = useState("");
    const [brandError, setBrandError] = useState("");
    const [priceError, setPriceError] = useState("");
    const [sizeError, setSizeError] = useState("");
    const [conditionError, setConditionError] = useState("");
    const [submitStatus, setSubmitStatus] = useState("");

    const handleDropdownChange = (ev) => {
        setCondition(ev.target.value);
    }

    const navigate = useNavigate();

    // Submit button function
    const handleSubmit = async () => {

        if ("" === shoename) {
            setShoenameError("Please enter the shoe name");
            return;
        }

        if ("" === material) {
            setMaterialError("Please enter the material");
            return;
        }

        if ("" === brand) {
            setBrandError("Please enter the brand");
            return;
        }

        if ("" === price) {
            setPriceError("Please enter the price");
            return;
        }

        if ("" === size) {
            setSizeError("Please enter the size");
            return;
        }

        if ("" === condition) {
            setConditionError("Please select the condition");
            return;
        }

        
        try {
            const response = await fetch("../api/add", {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ username, shoename, material, brand, price, size, condition}),
         })
            const data = await response.json();

            // Add item successful
            if (data.result === 'success') {
                console.log("Add item successfully", data.message)
                window.alert("Your \"" + shoename + "\" has been added successfully!")

                // Redirect to collection page after adding successfully
                navigate("/collection", { state: { username: username } });

            } else {

                // Adding item failed
                console.log("Failed to add the item", data.message)
                window.alert("Failed to add the item")
                setSubmitStatus('Failed to add the item');


            }

        } catch (error) {
            console.error('Error:', error);
            setSubmitStatus('An error occurred');
        }
    };

  

    

    return (<div className="mainContainer">
    <Navigation username={username} />

    <div className='titleContainer'>Add your item here </div>
        <br />
        <div className={"inputContainer"}>
            Shoe Name: <input
                value={shoename}
                placeholder="Enter the shoe name here"
                onChange={ev => {
                    setShoename(ev.target.value);
                    setShoenameError("");
                }}
                className={"inputBox"} />
            <label className="errorLabel">{shoenameError}</label>
        </div>
        <br />
        <div className={"inputContainer"}>
            Material: <input
                value={material}
                placeholder="Enter the material here"
                onChange={ev => {
                    setMaterial(ev.target.value);
                    setMaterialError("");
                }}
                className={"inputBox"} />
            <label className="errorLabel">{materialError}</label>
        </div>
        <br />
        <div className={"inputContainer"}>
            Brand: <input
                value={brand}
                placeholder="Enter the brand here"
                onChange={ev => {setBrand(ev.target.value);
                    setBrandError("");}
                }
                className={"inputBox"} />
            <label className="errorLabel">{brandError}</label>
        </div>
        <br />
        <div className={"inputContainer"}>
            Price: <input
                value={price}
                placeholder="Enter the price here"
                onChange={ev => {setPrice(ev.target.value);
                    setPriceError("");}
                }
                className={"inputBox"} />
            <label className="errorLabel">{priceError}</label>
        </div>
        <br />
        <div className={"inputContainer"}>
            Size: <input
                value={size}
                placeholder="Enter the size here"
                onChange={ev => {setSize(ev.target.value);
                    setSizeError("");}
                }
                className={"inputBox"} />
            <label className="errorLabel">{sizeError}</label>
        </div>
        <br />
        <div className={"inputContainer"}>
            Condition: <select value={condition} onChange={handleDropdownChange} className="dropdown">
            <option value="">Choose condition</option>
            <option value="New">New</option>
            <option value="Pre-owned">Pre-owned</option>
            </select>
            <label className="errorLabel">{conditionError}</label>
        </div>
        <br />
        <div className={"inputContainer"}>
            <input
                className={"inputButton"}
                type="ClickButton"
                onClick={handleSubmit}
                value={"Submit"} />
                <label className="errorLabel">{submitStatus}</label>

        </div>
    </div>)
}

export default Add;