// ===============================
//   TRAVELBLOOM FINAL SCRIPT
//   Tasks 6, 7, 8, 9, 10 Complete
// ===============================

// Global storage for fetched JSON data
let travelData = {};


// -------------------------------------------
// Task 10 Helper: Get local time for a timezone
// -------------------------------------------
function getLocalTime(timezone) {
    try {
        const options = {
            timeZone: timezone,
            hour12: true,
            hour: 'numeric',
            minute: 'numeric',
            second: 'numeric'
        };
        return new Date().toLocaleTimeString('en-US', options);
    } catch (e) {
        return "Time unavailable";
    }
}


// -------------------------------------------
// Task 6: Fetch JSON Data on Page Load
// -------------------------------------------
fetch("travel_recommendation_api.json")
    .then(response => response.json())
    .then(data => {
        travelData = data;
        console.log("Fetched travel data:", travelData);
    })
    .catch(error => console.error("Error loading JSON:", error));



// -------------------------------------------
// Task 7, 8, 9: SEARCH FUNCTION
// -------------------------------------------
function search() {
    let input = document.getElementById("searchInput").value.trim().toLowerCase();
    const resultsDiv = document.getElementById("results");

    resultsDiv.innerHTML = ""; // Clear old results

    if (!input) {
        resultsDiv.innerHTML = "<p>Please enter a keyword to search.</p>";
        return;
    }

    // Normalize keywords (Task 7)
    const keywordMap = {
        beaches: "beach",
        beach: "beach",
        temple: "temple",
        temples: "temple"
        // Note: countries are handled separately
    };

    if (keywordMap[input]) {
        input = keywordMap[input];
    }

    let matchedResults = [];

    // ----------------------------
    // BEACHES (Task 8)
    // ----------------------------
    if (input === "beach" && travelData.beaches) {
        matchedResults = travelData.beaches;
    }

    // ----------------------------
    // TEMPLES (Task 8)
    // ----------------------------
    if (input === "temple" && travelData.temples) {
        matchedResults = travelData.temples;
    }

    // ----------------------------
    // COUNTRIES (Task 8 + Task 10)
    // ----------------------------
    if (!matchedResults.length && travelData.countries) {
        travelData.countries.forEach(countryObj => {
            if (countryObj.country.toLowerCase() === input) {
                matchedResults = matchedResults.concat(countryObj.cities);
            }
        });
    }

    // If no match found
    if (matchedResults.length === 0) {
        resultsDiv.innerHTML = `<p>No results found for "${input}".</p>`;
        return;
    }

    // ---------------------------------------
    // DISPLAY RESULTS (Task 8 + Task 10)
    // ---------------------------------------
    matchedResults.forEach(place => {

        // Show local time only if a timezone is provided (Task 10)
        let timeHTML = "";
        if (place.timezone) {
            const localTime = getLocalTime(place.timezone);
            timeHTML = `<p><strong>Local Time:</strong> ${localTime}</p>`;
        }

        const card = `
            <div style="
                border: 1px solid #ccc;
                margin: 15px;
                padding: 15px;
                width: 300px;
                border-radius: 10px;
                background: #fff;
            ">
                <img src="${place.imageUrl}" style="width:100%; border-radius: 10px;">
                <h3>${place.name}</h3>
                <p>${place.description}</p>
                ${timeHTML}
            </div>
        `;
        resultsDiv.innerHTML += card;
    });
}



// -------------------------------------------
// Task 10: RESET FUNCT
