
var selectedProductId = '';
var loadMoreProductDetailsToPage = (productData) => {
  //location.hash = "moreDetails";
  history.pushState({}, null, "?testing=abc&a=10");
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
  selectedProductId = productId;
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


var addUserFeedback = () => {
  var userFeedbackData = {
    id: selectedProductId,
    name: 'Test',

  };
  userFeedbackData.rating = $("#userRatingStars .fas").length;
  
  userFeedbackData.comment = $("#userFeedback").val();
  console.log(userFeedbackData);

  resetCommentsDFields();


  axios.post('/add/userComment', userFeedbackData).then((response) => {
    console.log(response);
  }).catch((error) => {
    console.log(error);
  })
}

var resetCommentsDFields = () => {
  $("#userFeedback").val('');
  $("#userRatingStars i").removeClass("fas").addClass("far");
}