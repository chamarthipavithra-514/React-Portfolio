import recipeFinder from "../Images/Recipe-Finder.png";
import imageSearch from "../Images/Image.png";
import weatherForecast from "../Images/Weather.png";
import ecommerceWebsite from "../Images/Eccomerce.png";
import universityWebsite from "../Images/College.png";

const projectsData = [
    {
        id: 1,
        title: "Recipe Finder",
        description: "Responsive Recipe Finder web application using React.js (v19), Vite, and CSS3. Integrated TheMealDB REST API to fetch and display real-time recipe data.",
        tech: ["React 19", "Vite", "CSS3", "TheMealDB API"],
        github: "https://github.com/chamarthipavithra-514/Recipe-Finder-Website",
        live: "https://recipe-finder-website-kappa.vercel.app/",
        image: recipeFinder
    },
    {
        id: 2,
        title: "Image Search",
        description: "Built a responsive image search website using Unsplash API to fetch and display real-time images based on user input.",
        tech: ["HTML", "CSS", "JavaScript", "Unsplash API"],
        github: "https://github.com/chamarthipavithra-514/Image-Search_Website",
        live: "https://chamarthipavithra-514.github.io/Image-Search_Website/",
        image: imageSearch
    },
    {
        id: 3,
        title: "Weather Forecast",
        description: "Built a responsive weather forecast web application using HTML, CSS, and JavaScript. Integrated OpenWeatherMap API for real-time data.",
        tech: ["HTML", "CSS", "JavaScript", "OpenWeather API"],
        github: "https://github.com/chamarthipavithra-514/Weather-Website",
        live: "https://chamarthipavithra-514.github.io/Weather-Website/",
        image: weatherForecast
    },
    {
        id: 4,
        title: "E-Commerce Website",
        description: "Responsive e-commerce website with header, hero banner, product listings, offers, newsletter, and footer.",
        tech: ["HTML", "CSS", "JavaScript"],
        github: "https://github.com/chamarthipavithra-514/Ecommerce_Website",
        live: "https://chamarthipavithra-514.github.io/Ecommerce_Website/",
        image: ecommerceWebsite
    },
    {
        id: 5,
        title: "University Website",
        description: "Simple and responsive university website layout with hero, navigation, and courses sections.",
        tech: ["HTML", "CSS"],
        github: "https://github.com/chamarthipavithra-514/College-Web",
        live: "https://chamarthipavithra-514.github.io/College-Web/",
        image: universityWebsite
    }
];

export default projectsData;
