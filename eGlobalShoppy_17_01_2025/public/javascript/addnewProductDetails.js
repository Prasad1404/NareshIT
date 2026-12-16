var addNewProductDetails = () => {
    var features = $("#s_features").val();
    features = features.split(",");
    var pdetails = {
        "id": $("#s_id").val(),
        "name": $("#s_name").val(),
        "title": $("#s_title").val(),
        "price": $("#s_price").val(),
        "image": $("#s_image").val(),
        "description": $("#s_prodDesc").val(),
        "discount": $("#s_discount").val(),
        "category": $("#s_category").val(), 
        "rating": $("#s_rating").val(),
        "images": [],
        "features": features,
        "reviews": []
    }
    
    axios.post("/add/newProduct", pdetails).then((result) => {
        console.log("result");
        console.log(result);
    }).catch((err) => {
        
    });
}