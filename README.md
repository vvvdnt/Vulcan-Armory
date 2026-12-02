# Vulcan Armory

A high-end, production-ready e-commerce frontend for tactical gear and firearms, built with React and Vite. 

This project was engineered as the final deliverable for the SkillMe Frontend Virtual Internship, transitioning from a static UI into a fully routed, state-persistent web application.

## Core Architecture & Features

* **Global State Management:** Centralized cart logic using React Context API (`CartContext`) to eliminate prop-drilling across the component tree.
* **Local Storage Persistence:** Cart data syncs automatically to browser `localStorage`, ensuring cross-session persistence and surviving hard refreshes.
* **Dynamic Routing:** Multi-page navigation implemented via `react-router-dom`, featuring dynamic asset detail pages (`/product/:id`) and a dedicated `/checkout` route.
* **Live API Integration:** Inventory data is fetched dynamically from a custom JSON endpoint using strict `useEffect` lifecycles, complete with loading and error states.
* **Secure Checkout Pipeline:** Fully controlled React forms with strict regex validation for operative commlinks (10-digit) and sector routing (6-digit pincode), generating randomized order IDs upon clearance.
* **Real-Time Filtering:** Live search and category toggles that dynamically filter the active catalog.
* **Custom UI/UX:** Built entirely with CSS Grid and Flexbox, featuring a strict dark monochrome aesthetic, Times New Roman typography, and INR currency formatting.

## Tech Stack
* React 18
* Vite
* React Router v6
* Context API

## Local Deployment

To run this application locally:

1. Clone the repository:
   ```bash
   git clone [https://github.com/vvvdnt/Vulcan-Armory.git](https://github.com/vvvdnt/Vulcan-Armory.git)