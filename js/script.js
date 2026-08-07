let defaultProducts = [
    {
        name: "OnePlus Nord 5G",
        price: 69900,
        image: "images/mobile1.jpg"
    },

    {
        name: "Samsung Galaxy M15",
        price: 59999,
        image: "images/mobile2.jpg"
    },

    {
        name: "Redmi Series",
        price: 20000,
        image: "images/mobile3.jpg"
    },

    {
        name: "iphone 16 Pro Max",
        price: 14999,
        image: "images/mobile4.jpg"
    },

    {
        name: "Google Pixel 10 Pro",
        price: 109999,
        image: "images/mobile5.jpg"
    },


    {
        name: "HP Victus Gaming",
        price: 75999,
        image: "images/laptop1.jpg"
    },

    {
        name: "Dell Inspiron 15",
        price: 62999,
        image: "images/laptop2.jpg"
    },
    {
        name: "Lenovo IdeaPad Slim 5",
        price: 54999,
        image: "images/laptop3.jpg"
    },
    {
        name: "ASUS VivoBook 15",
        price: 48999,
        image: "images/laptop4.jpg"
    },
    {
        name: "Apple MacBook Air M4",
        price: 114999,
        image: "images/laptop5.jpg"
    },

    {
        name: "Apple Watch Series 10",
        price: 49999,
        image: "images/watch1.jpg"
    },
    {
        name: "Samsung Galaxy Watch 7",
        price: 32999,
        image: "images/watch2.jpg"
    },

    {
        name: "Noise ColorFit Ultra",
        price: 4999,
        image: "images/watch3.jpg"
    },

    {
        name: "Fire-Boltt Ninja",
        price: 2499,
        image: "images/watch4.jpg"
    },

    {
        name: "boAt Storm Pro",
        price: 2999,
        image: "images/watch5.jpg"
    },

    {
        name: "Nike Air Max",
        price: 8999,
        image: "images/shoes1.jpg"
    },

    {
        name: "Adidas Ultraboost",
        price: 9999,
        image: "images/shoes2.jpg"
    },

    {
        name: "Puma RS-X",
        price: 6999,
        image: "images/shoes3.jpg"
    },

    {
        name: "Reebok Classic",
        price: 5499,
        image: "images/shoes4.jpg"
    },

    {
        name: "Skechers Go Walk",
        price: 6499,
        image: "images/shoes5.jpg"
    },

    {
        name: "Men's Cotton T-Shirt",
        price: 799,
        image: "images/cloth1.jpg"
    },

    {
        name: "Women's Kurti",
        price: 1299,
        image: "images/cloth2.jpg"
    },

    {
        name: "Denim Jeans",
        price: 1799,
        image: "images/cloth3.jpg"
    },

    {
        name: "Hoodie",
        price: 1999,
        image: "images/cloth4.jpg"
    },

    {
        name: "Formal Shirt",
        price: 1499,
        image: "images/cloth5.jpg"
    },

    {
        name: "Sony WH-1000XM5",
        price: 29999,
        image: "images/headphone1.jpg"
    },

    {
        name: "JBL Tune 760NC",
        price: 6999,
        image: "images/headphone2.jpg"
    },

    {
        name: "boAt Rockerz 550",
        price: 2499,
        image: "images/headphone3.jpg"
    },

    {
        name: "Noise Two Wireless",
        price: 1999,
        image: "images/headphone4.jpg"
    },

    {
        name: "OnePlus Buds Pro 3",
        price: 11999,
        image: "images/headphone5.jpg"
    },


    {
        name: "American Tourister Backpack",
        price: 2499,
        image: "images/bag1.jpg"
    },

    {
        name: "Wildcraft Travel Bag",
        price: 3499,
        image: "images/bag2.jpg"
    },

    {
        name: "Skybags Laptop Bag",
        price: 1899,
        image: "images/bag3.jpg"
    },

    {
        name: "Puma Duffel Bag",
        price: 2299,
        image: "images/bag4.jpg"
    },

    {
        name: "Safari Backpack",
        price: 1699,
        image: "images/bag5.jpg"
    },

    {
        name: "Wooden Wall Clock",
        price: 1499,
        image: "images/home1.jpg"
    },

    {
        name: "Modern Table Lamp",
        price: 1999,
        image: "images/home2.jpg"
    },

    {
        name: "Artificial Plant Pot",
        price: 899,
        image: "images/home3.jpg"
    },

    {
        name: "Decorative Wall Mirror",
        price: 2499,
        image: "images/home4.jpg"
    },

    {
        name: "Luxury Flower Vase",
        price: 1299,
        image: "images/home5.jpg"
    },

    {
        name: "Pigeon Induction Cooktop",
        price: 1899,
        image: "images/kitchen1.jpg"
    },

    {
        name: "Bajaj Majesty Electric Kettle",
        price: 999,
        image: "images/kitchen2.jpg"
    },

    {
        name: "Philips Hand Blender",
        price: 1499,
        image: "images/kitchen3.jpg"
    },

    {
        name: "Prestige Iris Mixer Grinder",
        price: 2999,
        image: "images/kitchen4.jpg"
    },

    {
        name: "AGARO Digital Air Fryer",
        price: 4999,
        image: "images/kitchen5.jpg"
    },

    {
        name: "Fortune Sunlite Sunflower Oil 5L",
        price: 750,
        image: "images/groc1.jpg"
    },

    {
        name: "Aashirvaad Whole Wheat Atta 10kg",
        price: 435,
        image: "images/groc2.jpg"
    },

    {
        name: "Tata Salt Vacuum Evaporated 1kg",
        price: 28,
        image: "images/groc3.jpg"
    },

    {
        name: "Amul Pasteurised Butter 500g",
        price: 275,
        image: "images/groc4.jpg"
    },

    {
        name: "India Gate Basmati Rice Mogra 5kg",
        price: 485,
        image: "images/groc5.jpg"
    }
]

// console.log(localStorage);
// localStorage.setItem("defaultProducts", JSON.stringify(defaultProducts));

function getProducts(parameter = localStorage.getItem("myparameter")) {
    document.querySelector('input').value = parameter;
    let filterProduct = JSON.parse(localStorage.getItem("defaultProducts"));

    if (parameter == "Price Low to High") {

        filterProduct.sort(function (a, b) {
            return a.price - b.price;
        });

    }
    else if (parameter == "Price High to Low") {

        filterProduct.sort(function (a, b) {
            return b.price - a.price;
        });

    }
    else if (parameter == "") {

    }
    else {
        console.log(parameter)
        filterProduct = filterProduct.filter((data) => {
            return data.name.toLowerCase().includes(parameter.toLowerCase());
        });

    }
    let section = document.createElement("section");
    let div = document.createElement("div");

    section.appendChild(div);
    document.querySelector("article").appendChild(section);

    console.log(JSON.parse(localStorage.getItem("defaultProducts")));

    for (const element of filterProduct) {

        let main = document.createElement("main");

        let h3 = document.createElement("h3");
        let img = document.createElement("img");
        let h5 = document.createElement("h5");

        let edit = document.createElement("button");
        let del = document.createElement("button");

        h3.append(element.name);
        img.src = element.image;
        h5.append(element.price);

        edit.append("Edit");
        del.append("Delete");

        edit.onclick = function () {

            let AllData = JSON.parse(localStorage.getItem("defaultProducts"));

            let updatename = prompt("Enter Company Name:", element.name);
            let updateprice = prompt("Enter Price:", element.price);
            let updateimage = prompt("Enter Image Path:", element.image);

            AllData = AllData.map((item) => {

                if (item.name == element.name) {

                    return {
                        name: updatename,
                        price: Number(updateprice),
                        image: updateimage
                    };

                }

                return item;

            });

            localStorage.setItem("defaultProducts", JSON.stringify(AllData));

            location.reload();

        };

        del.onclick = function () {

            let AllData = JSON.parse(localStorage.getItem("defaultProducts"));

            AllData = AllData.filter((item) => {

                return item.name != element.name;

            });

            localStorage.setItem("defaultProducts", JSON.stringify(AllData));

            location.reload();

        };

        main.appendChild(h3);
        main.appendChild(img);
        main.appendChild(h5);
        main.appendChild(edit);
        main.appendChild(del);

        div.appendChild(main);

    }
    document.querySelector("input").onchange = function (e) {
        localStorage.setItem("myparameter", e.target.value);
        location.reload();
    }

    }

document.querySelector(".add").onclick = function () {

        let name = prompt("Enter Company Name:");
        let price = prompt("Enter Price:");
        let img = prompt("Enter Image Path:");

        let newdata = {
            name: name,
            price: Number(price),
            image: img,
        };

        let data = JSON.parse(localStorage.getItem("defaultProducts"));

        data.push(newdata);
        localStorage.setItem("defaultProducts", JSON.stringify(data));

        location.reload();
    };
getProducts();