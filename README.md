CoachTrack

CoachTrack is a CRUD-based website that is meant to help you catalog, review and manage your
handbag collection all in one place. It was built with Node.js, Express.js, Bootstrap, and MongoDB Atlas.
Bag collectors often keep track of their collections through random spreadsheets, camera roll photos, or a
random list on their notes app. CoachTrack fixes this by creating something specifically designed for bag
collectors. 

Features

Home Page: Landing page with a Bootstrap photo carousel and navigation into the catalog.

Collection Catalog (Read): Displays handbags stored in MongoDB Atlas (Model, Style Number, Colour, Price, and Rating).

Add Bag (Create): Form to add new handbag entries to the database.

Edit Bag (Update): Pre-filled form to update existing bag information.

Delete Bag (Delete): Removes a bag from the database 

Shared Layout: Reusable header, navigation bar, and footer partials across all views.

Technologies Used:

Backend: Node.js, Express.js
Frontend: EJS, Bootstrap 5, Custom CSS
Database: MongoDB Atlas, Mongoose
Tools: Git, GitHub, Render (Deployment)

Folder Structure (Generated with AI)

CoachTrack/
├── config/
│   └── db.js               # MongoDB connection setup
├── models/
│   └── bag.js              # Mongoose schema for handbags
├── public/
│   └── assets/images/      # Carousel & static images
├── routes/
│   ├── index.js            # Landing page route
│   └── coach.js            # CRUD routes (/bags)
├── views/
│   ├── partials/           # Shared header, nav, and footer
│   ├── coach/              # Catalog, add, and edit EJS views
│   └── index.ejs           # Splash/home page
├── .env                    # Environment variables (ignored by Git)
├── .gitignore
├── package.json
└── server.js               # App entry point

Bag Model:
model: String - The name of the handbag
style_number - String  The catalog to be able to quicky ID the bag
colour: String - The leather or colourway of the bag
price: Number - Price
rating: Number - Rating given out of 5


Setup & Installation

Clone the repository

git clone https://github.com/your-username/CoachTrack.git
cd CoachTrack

Install dependencies
npm install

Configure environment variables
Create a .env file in the root directory and add your MongoDB Atlas connection string:
URI=your_mongodb_atlas_connection_string


Run the application
npm start


Open http://localhost:3000 in your browser.


Credits & References
Inspiration Taken from the Coach Official Website

All images taken from the Coach Official Website - https://ca.coach.com/en

Express Generator: Used to scaffold the initial Node.js, Express, and EJS folder structure.

Node Package Manager: https://www.npmjs.com/

Bootstrap 5 Documentation: Referenced for grid layout, cards, form styling, and fixed-bottom navbar components (https://getbootstrap.com/docs/5.3/).

Font Awesome: Used for UI and social media icons (https://fontawesome.com/).

Course Lecture Content: Watched Lecture Week 9 and 10 

Render for Deployment: https://render.com/

Used Gemini for Troubleshooting and Generating a Read Me File Template.

Links GitHub: github.com/ManasviNN Linkedin: https://www.linkedin.com/in/manasvi-nnaik/