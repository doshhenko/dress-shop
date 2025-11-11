import './App.css';
import { useState } from "react";
import { data } from './data';
import Clothes from './Clothes.js';
import Buttons from './Buttons';
function Home() {
    const [clothes, setClothes] = useState(data);

    const chosenClothes = (searchTerm) => {
        if (searchTerm === "all") {
            setClothes(data);
            return;
        }
        const newClothes = data.filter(item => item.searchTerm === searchTerm);
        setClothes(newClothes);
    }

    return(<div>
    <div className='cont'>
    <h2 className='back products'>Free Standart Shipping</h2>
    </div>
    <Buttons filteredClothes = {chosenClothes}/>
    <Clothes itemsForSale = {clothes}/>
    </div>)
}
export default Home;