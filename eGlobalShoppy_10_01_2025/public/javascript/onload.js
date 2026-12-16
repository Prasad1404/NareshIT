document.addEventListener("DOMContentLoaded", () => {
    // loadSelectedPage('onload');
    loadSelectedPage('productsLoad');
    // loadSelectedPage('onload');
   //TODO test product display page on load - remove this line
    // loadSelectedPage('productDisplay');
});

var loadSelectedPage = (pageType) => {
    var templateUrl = '';
    switch(pageType) {
        case 'onload':
            templateUrl = '/templates/onload.htm';
            break;
        case 'productsLoad':
            location.hash = "productDetailsPage";
           
            history.pushState({}, null, "?q=123&a=abc");
            templateUrl = '/templates/productDetails.htm';
            break;
        case 'viewCart':
            templateUrl = '/templates/viewCart.htm';
            break;
        case "productDisplay":
            templateUrl = '/templates/productDisplay.htm';
            break;
    }
    axios.get(templateUrl).then((response) => {
        console.log(response);
        $("main").html(response.data);
        if (pageType == 'productsLoad') {
            loadProductsToPage();
        }
        if (pageType == 'productDisplay') {
            displayProductDetails();
        }
    })
}

window.addEventListener("popstate", () => {
    alert("test")
})