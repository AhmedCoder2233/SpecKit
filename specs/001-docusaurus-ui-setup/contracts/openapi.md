# API Contracts

## Endpoints

*   `/`: Homepage - GET
    *   Description: Returns the HTML content of the homepage with all the required sections.
    *   Response:
        *   200 OK: HTML content of the homepage.
*   `/docs`: Chapters - GET
    *   Description: Returns a list of all the chapter resources.
    *   Response:
        *   200 OK: A list of chapter links.
*   `/hardware`: Hardware requirements - GET
    *   Description: Returns the hardware requirements page.
    *   Response:
        *   200 OK: A HTML page with the hardware requirements.