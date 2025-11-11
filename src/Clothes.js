function Clothes({itemsForSale}){
    return(
        <div className="products">
            {itemsForSale.map((element => {
                const {id, name, searchTerm, price, image} = element;
                return(
                    <div className="product-card" key={id}>
                        <img src={image} width="400px" height="600px" alt="some clothes"/>
                    <div className="product-info">
                        <h3>{name}</h3>
                        <h3>{searchTerm}</h3>
                        <h3>$ {price}</h3>
                    </div>
                    </div>
                )
            }))}
        </div>
    )
}

export default Clothes