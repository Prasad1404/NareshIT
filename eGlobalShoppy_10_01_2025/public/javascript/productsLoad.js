var singleProductTemplate;

document.addEventListener("DOMContentLoaded", () => {
    singleProductTemplate = Handlebars.compile($("#singleProductTmplt").html());
});
 


var loadProductsToPage = () => {
    
    axios.post('/get/productDetails', {}).then((response) => {
        console.log("response");
        console.log(response);
        var productDetails = response.data.productDetails;

        productDetails.forEach(details => {
            var subDesc = details.description;
            details.subDes = subDesc.substr(0, 40) + '...';
            $("#productDetailsContainer").append(singleProductTemplate(details));
        });
    }).catch((err) => {
        console.log(err);
    })
}
