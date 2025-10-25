# Request Header Parser Microservice

This project is a simple Express application that provides a `/api/whoami` endpoint. When a request is made to this endpoint, it returns a JSON object containing the client's IP address, preferred language, and software information.

## Project Structure

```
request-header-parser
├── src
│   ├── app.js
│   ├── routes
│   │   └── whoami.js
│   └── controllers
│       └── whoamiController.js
├── package.json
└── README.md
```

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```
   cd request-header-parser
   ```

3. Install the dependencies:
   ```
   npm install
   ```

## Usage

1. Start the server:
   ```
   npm start
   ```

2. Make a request to the `/api/whoami` endpoint:
   ```
   GET /api/whoami
   ```

## Response

The response will be a JSON object with the following structure:

```json
{
  "ipaddress": "your_ip_address",
  "language": "your_preferred_language",
  "software": "your_software"
}
```

## License

This project is licensed under the MIT License.