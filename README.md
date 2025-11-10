# ShoppyGlobe E-Commerce Web Application
This is a basic E-commerce website built using React.js and vite. 
* User can look for variety of daily-use items in the home page
* On clicking the item, its description can be read on a new page
* To buy items, one can add to cart
* Look for all the items in the cart, make changes and grand total price to pay
* Once checkout button is clicked, some basic details like name, email and address is to be filled by the user
* Finally your order is placed

# Installation
* Download the entire Web application zip from the Github repository: https://github.com/hrudendu2050/ShoppyGlobe_E-Commerce_App.git
* Extract the folder
* Open the terminal and change directory to the application folder
* Install the node modules: npm install
* Run the command: npm run dev
* The application is now live on your localhost:5173, click the link to run

# Documentation
* It has number of components based on functionalities:
  - Header: Displays the navigation menu(Home) and shopping cart icon. It stays in all the pages
  - ProductList: Displays a list of products.
  - ProductItem: Represents a single product including an “Add to Cart” button.
  - Product Detail: Shows detailed information about a selected product.
  - Cart: Displays the items added to the cart with options to modify quantities or remove items.
  - CartItem: Represents a single item in the cart.
  - NotFound: Display a 404 page for unknown routes. In the 404 page, display proper error details on the UI.
* Props are used to pass data from one component to other
* useState hook is used to handle the change in states
* useEffect hook is used to fetch list of products from an API endpoint ('https://dummyjson.com/products') when the component mounts
* All the buttons like add to cart, checkout, increase or decrease items are event handled.
* Routing is done using Router and routes in React Router
* All the product details are dynamically routed to the product ID
* Lazy loading is used in the Product details component
* Simple CSS styling is implemented
