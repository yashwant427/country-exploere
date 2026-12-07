# 🌍 Country Explorer

A responsive web application built with React.js that allows users to explore countries around the world. Users can search countries, filter them by region, and view detailed information such as capital, population, area, and country flags.

## 🚀 Features

- **Country Listing:** Browse countries from around the world.
- **Search Countries:** Search for countries by name.
- **Region Filter:** Filter countries by geographical region.
- **Country Flags:** Display country flags using FlagCDN.
- **Country Details:** View detailed information about a selected country.
- **Population Data:** Fetch population information from the World Bank API.
- **Area Information:** Display land area in square kilometers.
- **Loading States:** Show loading messages while fetching API data.
- **Error Handling:** Display an error message if the country API request fails.
- **Clear Filters:** Reset search and region filters with one click.
- **Responsive Design:** Optimized for desktop and mobile screens.

## 🛠️ Technologies Used

- React.js
- JavaScript (ES6+)
- HTML5
- CSS3
- Vite
- Fetch API
- REST APIs

## 🌐 APIs Used

**1. World Bank Countries API**

Fetches country names, country codes, regions, and capital cities.

`https://api.worldbank.org/v2/country?format=json&per_page=300`

**2. World Bank Population API**

Fetches the latest available population data.

Indicator: `SP.POP.TOTL`

**3. World Bank Land Area API**

Fetches the latest available land area data in square kilometers.

Indicator: `AG.LND.TOTL.K2`

**4. FlagCDN**

Used to display country flags.

`https://flagcdn.com/`

## 💻 Installation and Setup

Follow these steps to run the project locally.

**1. Clone the repository**

```bash
git clone YOUR_REPOSITORY_URL
```

**2. Navigate to the project folder**

```bash
cd country-explorer
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

**5. Open the local URL**

Open the URL displayed in your terminal, usually:

`http://localhost:5173`

## 📁 Project Structure

```text
country-explorer/
│
├── public/
│
├── src/
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── assets/
│
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

## 📚 What I Learned

- Building reusable React components.
- Managing state using `useState`.
- Fetching API data using `useEffect`.
- Working with REST APIs.
- Handling asynchronous API requests.
- Implementing search and filtering functionality.
- Managing loading and error states.
- Creating responsive layouts using CSS.

## 👨‍💻 Author

**Yashwant Chauhan**

GitHub: [yashwant427](https://github.com/yashwant427)

---

⭐ If you find this project useful, consider giving it a star!
