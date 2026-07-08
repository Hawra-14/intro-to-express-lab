const express = require('express')

const app = express()

const collectibles = [
    { name: 'shiny ball', price: 5.95 },
    { name: 'autographed picture of a dog', price: 10 },
    { name: 'vintage 1970s yogurt SOLD AS-IS', price: 0.99 }
];
const shoes = [
    { name: "Birkenstocks", price: 50, type: "sandal" },
    { name: "Air Jordans", price: 500, type: "sneaker" },
    { name: "Air Mahomeses", price: 501, type: "sneaker" },
    { name: "Utility Boots", price: 20, type: "boot" },
    { name: "Velcro Sandals", price: 15, type: "sandal" },
    { name: "Jet Boots", price: 1000, type: "boot" },
    { name: "Fifty-Inch Heels", price: 175, type: "heel" }
];


app.get('/test', function (req, res) {
    res.send('This is a test')
})

app.get('/greetings/:username', function (req, res) {
    const username = req.params.username
    res.send(`Hello there, ${username}! How are you doing?`)
})

app.get('/roll/:num', function (req, res) {
    const number = Number(req.params.num)
    // res.send(number)
    if (!isNaN(number)) {
        res.send(`You rolled a ${Math.floor(Math.random() * number)}`)
    }
    else {
        res.send('You must specify a number.')
    }
})

app.get('/collectibles/:index', function (req, res) {
    const num = Number(req.params.index)
    if (num < collectibles.length) {
        res.send(`So, you want the ${collectibles[num].name}? For ${collectibles[num].price}, it can be yours!`)
    }
    else {
        res.send(`This item is not yet in stock. Check back soon!`)
    }
})

app.get('/shoes', (req, res) => {
    const minPrice = req.query['min-price']
    const maxPrice = req.query['max-price']
    const type = req.query.type

    console.log(minPrice, maxPrice, type)

    let filteredShoes = shoes

    if (minPrice) {
        filteredShoes = filteredShoes.filter(function (shoe) {
            return shoe.price >= Number(minPrice)
        })
    }

    if (maxPrice) {
        filteredShoes = filteredShoes.filter(function (shoe) {
            return shoe.price <= Number(maxPrice)
        })
    }

    if (type) {
        filteredShoes = filteredShoes.filter(function (shoe) {
            return shoe.type === type
        })
    }

    res.send(filteredShoes)

    // const minPrice = Number(req.query.minPrice)
    // const maxPrice = Number(req.query.maxPrice)
    // const type = req.query.type

    // let result = shoes

    // if (minPrice) {
    //     result = result.filter(function (shoesPrice) {
    //         return shoesPrice.price >= minPrice
    //     })
    // }
    // if (maxPrice) {
    //     result = result.filter(function (shoesPrice) {
    //         return shoesPrice.price <= maxPrice
    //     })
    // }
    // if (type) {
    //     result = result.filter(function (shoesPrice) {
    //         return shoesPrice.type === type
    //     })
    // }

    // res.send(result)
})

app.listen(3000, function () {
    console.log('Listen on port 3000 💛')
})
