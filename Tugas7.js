const restaurants = [
    { restaurant: "Krabby patty", rating: 4.5, status: "open" },
    { restaurant: "chum bucket", rating: 4.2, status: "closed" },
    { restaurant: "Masterchef", rating: 4.8, status: "open" },
    { restaurant: "Spongebob's kitchen", rating: 4.9, status: "open" },
    { restaurant: "Squidward's cafe", rating: 4.1, status: "closed" },
]; function filterRestaurants(restaurants) {
    const ratingMin = 4.5;
    const statusOpen = "open";
    let hasilRestaurant = [];
    for (let i = 0; i < restaurants.length; i++) {
        if (restaurants[i].rating >= ratingMin && restaurants[i].status === statusOpen) {
            hasilRestaurant[hasilRestaurant.length] = restaurants[i].restaurant;
        } 
     }
     return hasilRestaurant;
 }
 console.log(filterRestaurants(restaurants));
    
    
    
    

    