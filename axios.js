const axios = require("axios");
const { response } = require("express");

const data = JSON.stringify({
    title: "bao dep trai",
    body: "haha",
    userId: 123
})

async function getPosts() {
    try {
        const response = await axios.get('https://jsonplaceholder.typicode.com/posts?userId=1')
        console.log("Success");
        console.log(response.config);
    }
    catch(error) {
        console.error(error)
    }
}

getPosts()