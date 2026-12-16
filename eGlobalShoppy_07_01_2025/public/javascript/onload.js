document.addEventListener("DOMContentLoaded", () => {
    loadSelectedPage('onload');
});


var loadSelectedPage = (pageType) => {
    var templateUrl = '';
    switch(pageType) {
        case 'onload':
            templateUrl = '/templates/onload.htm';
            break;
        case 'productsLoad':
            templateUrl = '/templates/productDetails.htm';
            break;
        case 'viewCart':
            templateUrl = '/templates/viewCart.htm';
            break;
    }
    axios.get(templateUrl).then((response) => {
        console.log(response);
        $("main").html(response.data);
        if (pageType == 'productsLoad') {
            loadProductsToPage();
        }
    })
}