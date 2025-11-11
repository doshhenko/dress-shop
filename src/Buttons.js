function Buttons ({filteredClothes}) {
    return(
        <div className="cont">
            <button className="change" onClick={() => filteredClothes("all")}>View all</button>
            <button className="change" onClick={() => filteredClothes("dress")}>Dresses</button>
            <button className="change" onClick={() => filteredClothes("skirt")}>Skirt</button>
            <button className="change" onClick={() => filteredClothes("shirt")}>Shirts</button>
            <button className="change" onClick={() => filteredClothes("necklace")}>Necklace</button>
            <button className="change" onClick={() => filteredClothes("gloves")}>Gloves</button>
            <button className="change" onClick={() => filteredClothes("shoes")}>Shoes</button>
        </div>
    )
}

export default Buttons;