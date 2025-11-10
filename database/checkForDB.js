// On page load, this script will check that the database exists
// If it does not exist, it will be created and populated with data

async function initializeDatabase() {
    try {
        const response = await fetch('./database/init_db.php');

        if(!response.ok) {
            throw new Error(`HTTP error - Status: ${response.status}`);
        }

        const data = await response.json();
        console.log(data.message);

    } catch(error) {
        console.error("Error initializing the database: ", error)
    }
}

document.addEventListener("DOMContentLoaded", initializeDatabase);