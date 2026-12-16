var loadMoreProductDetailsToPage = (productData) => {
  console.log("frm load more");
  axios
    .get("/templates/productMoreDetails.htm")
    .then((response) => {
      console.log(response);
        $("main").html(response.data);
        displayProductDetails(productData);
    })
    .catch((err) => {
      console.log(err);
    });
};

var viewSlectedProductDetails = (productId) => {
  axios
    .post("/get/productDetails", { id: productId })
    .then((response) => {
      var productDetails = response.data.productDetails;
      loadMoreProductDetailsToPage(productDetails);
    })
    .catch((err) => {
      console.log(err);
    });
};
