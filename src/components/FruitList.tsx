const fruitItems = ["Pineapple", "Watermelon", "Lemon", "Orange",];

function FruitList() {
    return (
        <>
            <h2> Fruit Types</h2>
            <ul className="list-group">
                {fruitItems.map((fruit) => (
                    <li className="list-group-item" key={fruit}>{fruit} </li>
                ))}

            </ul>


        </>
    )
}

export default FruitList