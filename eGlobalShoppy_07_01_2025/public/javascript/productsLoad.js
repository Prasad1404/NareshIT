var loadProductsToPage = () => {
    
    axios.post('/get/productDetails', {}).then((response) => {
        console.log("response");
        console.log(response);
    }).catch((err) => {
        console.log(err);
    })
}