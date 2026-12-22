# FoodBridge

**FoodBridge** is a web platform for **food donation** that connects establishments with surplus food, such as restaurants, bakeries and supermarkets, to social organizations that need it. Donors publish the food still fit for consumption, organizations request what they need, and donors accept or deny each request, while every step is notified by email. After a donation, organizations rate the donor, which builds a public reputation and feeds the donor's impact statistics.

The system is a monorepo with a **static front-end** (HTML, CSS, JavaScript and Bootstrap) and a **REST API** (Spring Boot and Java 21) on top of PostgreSQL. It was developed as the **Interdisciplinary Project II** of the Software Engineering program at **PUC Minas**, modeled around four business processes: donor management, organization management, donation management and donation evaluation.

---

## 🚧 Project Status

![Status](https://img.shields.io/badge/Status-Complete-2ea44f?style=for-the-badge)
![Business processes](https://img.shields.io/badge/Business_processes-4-007ec6?style=for-the-badge)
![Tests](https://img.shields.io/badge/Tests-JUnit_and_MockMvc-2ea44f?style=for-the-badge&logo=junit5&logoColor=white)
[![License](https://img.shields.io/badge/Code-MIT-007ec6?style=for-the-badge&logo=opensourceinitiative&logoColor=white)](./LICENSE.md)
[![Docs license](https://img.shields.io/badge/Docs-CC_BY_4.0-007ec6?style=for-the-badge&logo=creativecommons&logoColor=white)](./docs/LICENSE.md)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES2020-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)
![jQuery](https://img.shields.io/badge/jQuery-3.7-0769AD?style=for-the-badge&logo=jquery&logoColor=white)
![Chart.js](https://img.shields.io/badge/Chart.js-4-FF6384?style=for-the-badge&logo=chartdotjs&logoColor=white)
![Java](https://img.shields.io/badge/Java-21-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-3.5-6DB33F?style=for-the-badge&logo=springboot&logoColor=white)
![Spring Security](https://img.shields.io/badge/Spring_Security-JWT-6DB33F?style=for-the-badge&logo=springsecurity&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-JPA-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)
![Maven](https://img.shields.io/badge/Maven-Wrapper-C71A36?style=for-the-badge&logo=apachemaven&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?style=for-the-badge&logo=docker&logoColor=white)

---

## 📚 Table of Contents

- [Project Status](#-project-status)
- [Table of Contents](#-table-of-contents)
- [Useful Links](#-useful-links)
- [About the Project](#-about-the-project)
- [Key Features](#-key-features)
- [Tech Stack](#-tech-stack)
- [Architecture](#-architecture)
    - [Diagrams](#diagrams)
- [Getting Started](#-getting-started)
    - [Prerequisites](#prerequisites)
    - [Environment Variables](#-environment-variables)
    - [Database](#-database)
    - [Running the Application](#-running-the-application)
- [Project Structure](#-project-structure)
- [Demo](#-demo)
- [Tests](#-tests)
- [Code Quality](#-code-quality)
- [Documentation and References](#-documentation-and-references)
- [Authors](#-authors)
    - [Author](#author)
    - [Collaborators](#collaborators)
- [Contributing](#-contributing)
- [Acknowledgements](#-acknowledgements)
- [License](#-license)

---

## 🔗 Useful Links

- **Project documentation:** [documentation directory](./docs/README.md), with the business process modeling (BPMN), the data model, the performance indicators and the user interface of every process.
- **Citation:** [`CITATION.cff`](./CITATION.cff), with the metadata to cite this software.
- **Contributing:** [contribution guide](./CONTRIBUTING.md), with the branching model, commit rules and review process.

---

## 📝 About the Project

Every day, restaurants, bakeries and markets throw away food that is still safe to eat, while social organizations struggle to feed the people they serve. The two sides rarely meet: donations depend on personal contacts, phone calls and messaging groups, there is no record of what was offered or delivered, and neither side knows whether it can trust the other.

**FoodBridge** brings that process into a single platform: donors announce what they have available, organizations request the donations that fit their needs, and both sides follow each request until it is accepted, denied or cancelled. Ratings and statistics make the impact of each donor visible and help organizations choose reliable partners. The project was the product of the **Interdisciplinary Project II** course of the **Software Engineering program at PUC Minas**, and its requirements were derived from the business process modeling described in the [documentation](./docs/README.md).

The platform serves two user profiles, each with its own area and set of permissions:

- **Donor:** signs up the establishment, manages its profile, publishes, edits and removes donations, accepts or denies the requests it receives and follows its statistics.
- **Organization:** signs up with its main social cause, manages its profile, browses the available donations, requests them, cancels pending requests and rates the donors after accepted donations.

Visitors can browse the available donations and the partner donors, with their ratings and statistics, without an account.

---

## ✨ Key Features

- **Donor and organization accounts:** sign-up with CNPJ, address lookup by ZIP code (ViaCEP), logo upload, profile editing and account deletion.
- **Authentication:** JWT login per profile, password reset with a new random password sent by email, and access control on every private page.
- **Donation management:** donors publish donations with title, manufacturing date, expiration date, quantity and image, and edit or remove them later.
- **Available donations:** a public list of the donations that have not been requested yet, with the details of the donation and its donor.
- **Donation requests:** organizations request a donation, which becomes unavailable to others until the donor accepts or denies it, or the organization cancels the request.
- **Email notifications:** welcome, account removal, password reset, request sent, request accepted and request denied.
- **Donor ratings:** organizations rate the donor from 1 to 5 stars after an accepted donation, with an optional comment.
- **Donor statistics:** average satisfaction, number of organizations benefited, the percentage of donations per social cause (Chart.js) and the comments received.
- **Partners on the home page:** a carousel with every donor and its average rating, linking to its statistics.

---

## 🧰 Tech Stack

### 💻 Front-end ([`client`](./client))

- **HTML5**, **CSS3** and **JavaScript** (no build step, served as static files)
- **[Bootstrap 5.3](https://getbootstrap.com/)**: layout and components
- **[jQuery 3.7](https://jquery.com/)** + **[Inputmask](https://github.com/RobinHerbots/Inputmask)**: input masks (CNPJ, phone number, ZIP code and dates)
- **[SweetAlert2](https://sweetalert2.github.io/)**: confirmation dialogs
- **[Chart.js 4](https://www.chartjs.org/)**: donation per cause chart in the donor statistics
- **[Font Awesome 6](https://fontawesome.com/)** and **[Google Fonts](https://fonts.google.com/)** (Inter and Plus Jakarta Sans): icons and typography
- **ViaCEP**: address lookup by ZIP code
- **Prettier**: code standards

### 🖥️ Back-end ([`server`](./server))

- **Java 21** + **[Spring Boot 3.5](https://spring.io/projects/spring-boot)**
- **Spring Web**: REST controllers and multipart uploads
- **Spring Data JPA** + **Hibernate**: persistence and schema generation
- **PostgreSQL**: relational database
- **Bean Validation**: request validation, with validation groups for creation and update
- **Spring Security** + **jjwt**: JWT generation, CORS and BCrypt password hashing
- **Spring Mail**: transactional emails over SMTP
- **Lombok**: boilerplate reduction
- **JUnit 5**, **MockMvc** and **H2**: integration tests with an in-memory database
- **Maven Wrapper**: build and dependency management

### 🔌 Infrastructure and DevOps

- **Docker Compose**: runs PostgreSQL locally
- **Dockerfile**: container image of the API, built from the packaged JAR
- **Live Server**: serves the front-end locally
- **Figma**: wireframes and interface prototypes

---

## 🧱 Architecture

FoodBridge is organized as a **monorepo** with two independent projects, `client/` (static front-end) and `server/` (Spring Boot), which communicate exclusively over HTTP/JSON and multipart forms.

### Back-end: package by feature

The server is organized **by feature**: each domain is a package with its own `controller`, `dto`, `model`, `repository` and `service`, which keeps responsibilities separated and makes maintenance easier:

- **`auth`**: login, password reset and the account types (donor and organization).
- **`donor`**: donors, their logos and their metrics (satisfaction, organizations benefited and donations per cause).
- **`organization`**: organizations, their logos and their social causes.
- **`donation`**: donations and their images.
- **`donationrequest`**: donation requests and their life cycle (pending, accepted, rejected and cancelled).
- **`evaluation`**: the ratings organizations give to donors.
- **`security`**: JWT generation, CORS and the password encoder.
- **`common`**: the shared company model, the global exception handler, file storage, email sending and validation groups.

**Key architectural decisions:**

- **Business rules on the server:** the API validates dates, availability and the status of each request, so a donation can only be requested while available and a request can only be accepted, denied or cancelled while pending.
- **Consistent error responses:** a global exception handler turns every error into the same JSON format, with the right HTTP status (400, 401, 404, 409 or 500) and a message ready to be shown to the user.
- **Files on local storage:** logos and donation images are saved under a configurable folder and served by the API itself, and files are only removed after the database change succeeds.
- **Emails that never block the flow:** a failure to send an email is logged without undoing the operation that triggered it.
- **Configuration through environment variables:** database, SMTP, JWT secret, upload folder and allowed origins have local defaults and can be overridden in any environment.

### Front-end: static pages and shared scripts

The front-end is a set of **static pages** with no build step:

- **`pages/`**: the pages of each area, split into `auth`, `donor`, `organization` and `donation`, with `index.html` as the public home page.
- **`assets/js/shared/`**: the scripts shared by every page: the API client (`api.js`), access control by profile (`auth-check.js`), formatters, input masks, the ZIP code lookup and the company form helpers.
- **`assets/js/<area>/`**: one script per page, with the behavior of that page only.
- **`assets/css/`**: the global stylesheet (`style.css`) and one stylesheet per page, following the same folders as the scripts.

### Diagrams

The main modeling diagrams are available below and described in the [documentation directory](./docs/README.md).

|                                    Data model                                    |                                            Donation management process                                             |
| :------------------------------------------------------------------------------: | :----------------------------------------------------------------------------------------------------------------: |
| <img src="docs/diagrams/data-model.png" alt="FoodBridge data model" width="400"> | <img src="docs/diagrams/bpmn/03-donation-management.png" alt="FoodBridge donation management process" width="400"> |

The BPMN diagrams of all four processes are in [`docs/diagrams/bpmn`](./docs/diagrams/bpmn).

---

## 🔧 Getting Started

### Prerequisites

- **Java 21** (or later)
- **Docker Desktop** (or Docker Engine + Compose): for the local PostgreSQL
- **Git**
- **Visual Studio Code** with the **Live Server** extension, or any static server on port `5500`
- Optionally, an **SMTP** account, such as Gmail with an App Password, to send the emails

### 🔑 Environment Variables

The API reads the variables below and falls back to the default values for local development, so no variable is required to run it locally:

| Variable               | Default                                           | Description                                                     |
| ---------------------- | ------------------------------------------------- | --------------------------------------------------------------- |
| `DB_URL`               | `jdbc:postgresql://localhost:5433/pg_food_bridge` | PostgreSQL JDBC URL                                             |
| `DB_USERNAME`          | `admin`                                           | Database user                                                   |
| `DB_PASSWORD`          | `admin`                                           | Database password                                               |
| `MAIL_HOST`            | `smtp.gmail.com`                                  | SMTP host                                                       |
| `MAIL_PORT`            | `587`                                             | SMTP port                                                       |
| `MAIL_USERNAME`        | empty                                             | SMTP user. Without it, the API works and only logs the failures |
| `MAIL_PASSWORD`        | empty                                             | SMTP password (an App Password, in the case of Gmail)           |
| `JWT_SECRET`           | local development key                             | Secret key used to sign the JWT tokens (at least 32 bytes)      |
| `UPLOAD_DIR`           | `uploads`                                         | Folder where logos and donation images are saved                |
| `CORS_ALLOWED_ORIGINS` | `http://127.0.0.1:5500,http://localhost:5500`     | Origins allowed to call the API                                 |

The front-end has no environment variables: the API address is set in `API_BASE_URL`, in [`client/assets/js/shared/api.js`](./client/assets/js/shared/api.js) (`http://localhost:8080` by default).

### 💾 Database

`server/docker-compose.yml` starts the PostgreSQL used in local development:

```bash
cd server
docker compose up -d
```

| Service    | Container              | Port                    | Purpose       |
| ---------- | ---------------------- | ----------------------- | ------------- |
| PostgreSQL | `postgres_food_bridge` | `5433` (host) to `5432` | Main database |

The tables are created and updated automatically by Hibernate when the API starts.

### ⚡ Running the Application

**Terminal 1: back-end (Spring Boot)**

```bash
cd server
./mvnw spring-boot:run
```

The API is available at [http://localhost:8080](http://localhost:8080).

**Front-end**

Open the `client` folder in Visual Studio Code, right-click `index.html` and choose **Open with Live Server**. The front-end is available at [http://127.0.0.1:5500](http://127.0.0.1:5500).

---

## 📂 Project Structure

```
.
├── CITATION.cff                     # Metadata to cite this software
├── CONTRIBUTING.md                  # Contribution guide (branching, commits, pull requests)
├── LICENSE.md                       # MIT license for the source code
├── docs/                            # Business processes, diagrams, interface specifications and the CC BY 4.0 license
│
├── client/                          # Front-end (HTML, CSS and JavaScript)
│   ├── index.html                   # Public home page
│   ├── pages/
│   │   ├── auth/                    # Login and password reset
│   │   ├── donor/                   # Sign-up, profile, donations, requests and statistics
│   │   ├── organization/            # Sign-up, profile, requests and evaluation
│   │   └── donation/                # Available donations, details and editing
│   └── assets/
│       ├── css/                     # Global stylesheet and one stylesheet per page
│       ├── images/                  # Logos, illustrations and placeholders
│       └── js/
│           ├── shared/              # API client, access control, formatters and form helpers
│           └── auth/ donor/ organization/ donation/ home/   # One script per page
│
└── server/                          # Back-end (Spring Boot)
    ├── docker-compose.yml           # PostgreSQL (local environment)
    ├── Dockerfile                   # API container image
    ├── pom.xml
    └── src/
        ├── main/
        │   ├── resources/
        │   │   └── application.properties   # Settings read from environment variables
        │   └── java/site/foodbridge/backend/
        │       ├── FoodBridgeApplication.java   # API entry point
        │       ├── auth/                # Login and password reset
        │       ├── donor/               # Donors and their metrics
        │       ├── organization/        # Organizations and their causes
        │       ├── donation/            # Donations
        │       ├── donationrequest/     # Donation requests
        │       ├── evaluation/          # Donor ratings
        │       ├── security/            # JWT, CORS and password encoder
        │       └── common/              # Shared model, exceptions, storage, email and validation
        └── test/                        # Integration tests (H2)
```

---

## 🎥 Demo

The screenshots below were taken with the platform running locally and populated with fictitious data: companies, organizations, people and contacts were created only for this demonstration. Food photos come from openly licensed sources (Wikimedia Commons and Flickr, via Openverse).

### Public Pages

|                                                                                                                        Home                                                                                                                         |                                                                                                  Available Donations                                                                                                   |
| :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------: | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------: |
|           <img src="https://arturbomtempo-dev.github.io/arturbomtempo-cdn/assets/images/projects/food-bridge/home.png" alt="FoodBridge home page, with the partner companies carousel and the latest available donations" width="100%"/>            |      <img src="https://arturbomtempo-dev.github.io/arturbomtempo-cdn/assets/images/projects/food-bridge/available-donations.png" alt="List of every donation currently available on the platform" width="100%"/>       |
|                                                                                                                **Donation Details**                                                                                                                 |                                                                                                       **Login**                                                                                                        |
|          <img src="https://arturbomtempo-dev.github.io/arturbomtempo-cdn/assets/images/projects/food-bridge/donation-details.png" alt="Donation details page, with product data, donor information and the request button" width="100%"/>           |        <img src="https://arturbomtempo-dev.github.io/arturbomtempo-cdn/assets/images/projects/food-bridge/login.png" alt="Login page, where donors and organizations choose their account type" width="100%"/>         |
|                                                                                                                  **Donor Sign Up**                                                                                                                  |                                                                                                **Organization Sign Up**                                                                                                |
|                                     <img src="https://arturbomtempo-dev.github.io/arturbomtempo-cdn/assets/images/projects/food-bridge/donor-sign-up.png" alt="Sign up form for donor companies" width="100%"/>                                     | <img src="https://arturbomtempo-dev.github.io/arturbomtempo-cdn/assets/images/projects/food-bridge/organization-sign-up.png" alt="Sign up form for social organizations, including the supported cause" width="100%"/> |
|                                                                                                                **Donor Statistics**                                                                                                                 |                                                                                                  **Forgot Password**                                                                                                   |
| <img src="https://arturbomtempo-dev.github.io/arturbomtempo-cdn/assets/images/projects/food-bridge/donor-statistics.png" alt="Donor statistics page, with average rating, benefited organizations, percentage per cause and reviews" width="100%"/> |    <img src="https://arturbomtempo-dev.github.io/arturbomtempo-cdn/assets/images/projects/food-bridge/forgot-password.png" alt="Password reset page, which sends a new temporary password by email" width="100%"/>     |

### Donor Area

|                                                                                                        Donor Profile                                                                                                        |                                                                                                   Edit Profile                                                                                                    |
| :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------: | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------: |
|                  <img src="https://arturbomtempo-dev.github.io/arturbomtempo-cdn/assets/images/projects/food-bridge/donor-profile.png" alt="Donor profile page with company data and logo" width="100%"/>                   |           <img src="https://arturbomtempo-dev.github.io/arturbomtempo-cdn/assets/images/projects/food-bridge/donor-edit-profile.png" alt="Form for donors to update their company data" width="100%"/>            |
|                                                                                                      **My Donations**                                                                                                       |                                                                                                 **New Donation**                                                                                                  |
| <img src="https://arturbomtempo-dev.github.io/arturbomtempo-cdn/assets/images/projects/food-bridge/manage-donations.png" alt="Donor page listing the published donations with view, edit and delete actions" width="100%"/> |                    <img src="https://arturbomtempo-dev.github.io/arturbomtempo-cdn/assets/images/projects/food-bridge/create-donation.png" alt="Form to publish a new donation" width="100%"/>                    |
|                                                                                                      **Edit Donation**                                                                                                      |                                                                                               **Received Requests**                                                                                               |
|                        <img src="https://arturbomtempo-dev.github.io/arturbomtempo-cdn/assets/images/projects/food-bridge/edit-donation.png" alt="Form to edit an existing donation" width="100%"/>                         | <img src="https://arturbomtempo-dev.github.io/arturbomtempo-cdn/assets/images/projects/food-bridge/donor-requests.png" alt="Requests received by the donor, with options to accept or reject them" width="100%"/> |

### Organization Area

|                                                                                                Organization Profile                                                                                                 |                                                                                                          Edit Profile                                                                                                           |
| :-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------: | :-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------: |
|      <img src="https://arturbomtempo-dev.github.io/arturbomtempo-cdn/assets/images/projects/food-bridge/organization-profile.png" alt="Organization profile page with its data, cause and logo" width="100%"/>      |          <img src="https://arturbomtempo-dev.github.io/arturbomtempo-cdn/assets/images/projects/food-bridge/organization-edit-profile.png" alt="Form for organizations to update their data and cause" width="100%"/>           |
|                                                                                                   **My Requests**                                                                                                   |                                                                                                      **Evaluate Donation**                                                                                                      |
| <img src="https://arturbomtempo-dev.github.io/arturbomtempo-cdn/assets/images/projects/food-bridge/organization-requests.png" alt="Requests sent by the organization, with their status and actions" width="100%"/> | <img src="https://arturbomtempo-dev.github.io/arturbomtempo-cdn/assets/images/projects/food-bridge/evaluate-donation.png" alt="Form for the organization to rate the donor from 1 to 5 stars and leave a review" width="100%"/> |

---

## ✅ Tests

The API has **integration tests** that start the application with an in-memory H2 database and exercise the HTTP routes with MockMvc, covering the whole donation flow (sign-up, login, donation, request, acceptance and evaluation), the rejection of a request, invalid credentials, duplicated sign-ups and profile updates. They do not depend on Docker:

```bash
cd server
./mvnw test
```

---

## 🧪 Code Quality

- **Front-end:** code standards are enforced by **Prettier** (4 spaces, single quotes, line length 100), configured in `.prettierrc`:
    ```bash
    npx prettier --check client
    ```
- **Back-end:** the code follows the Spring Boot conventions, with packages by feature, constructor injection, DTOs as Java records and a global exception handler.

---

## 🔗 Documentation and References

- **Front-end:** [Bootstrap](https://getbootstrap.com/docs/5.3/), [Chart.js](https://www.chartjs.org/docs/latest/), [SweetAlert2](https://sweetalert2.github.io/) and [Inputmask](https://github.com/RobinHerbots/Inputmask)
- **Back-end framework:** [Spring Boot documentation](https://docs.spring.io/spring-boot/index.html)
- **Persistence and security:** [Spring Data JPA](https://docs.spring.io/spring-data/jpa/reference/) and [Spring Security](https://docs.spring.io/spring-security/reference/)
- **Address lookup:** [ViaCEP](https://viacep.com.br/)
- **Process modeling:** [BPMN 2.0](https://www.omg.org/spec/BPMN/2.0/)
- **Style guide:** [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) and the [contribution guide](./CONTRIBUTING.md)

---

## 👥 Authors

### Author

| 👤 Name              | 🖼️ Photo                                                                                                                         | :octocat: GitHub                                                                                                                                                                               | 💼 LinkedIn                                                                                                                                                                                               | 📤 Gmail                                                                                                                                                                             |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Artur Bomtempo Colen | <div align="center"><img src="https://avatars.githubusercontent.com/u/96635074?v=4" width="70" alt="Artur Bomtempo Colen"></div> | <div align="center"><a href="https://github.com/arturbomtempo-dev"><img src="https://arturbomtempo-dev.github.io/arturbomtempo-cdn/assets/icons/github.png" width="50" alt="GitHub"></a></div> | <div align="center"><a href="https://www.linkedin.com/in/artur-bomtempo/"><img src="https://arturbomtempo-dev.github.io/arturbomtempo-cdn/assets/icons/linkedin.png" width="50" alt="LinkedIn"></a></div> | <div align="center"><a href="mailto:arturbcolen@gmail.com"><img src="https://arturbomtempo-dev.github.io/arturbomtempo-cdn/assets/icons/gmail.png" width="60" alt="Gmail"></a></div> |

### Collaborators

FoodBridge was built as a team project. These are the students who developed it together with the author.

| 👤 Name                          | 🖼️ Photo                                                                                                                                      | :octocat: GitHub                                                                                                                                                                               |
| -------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Eduarda Vieira Gonçalves         | <div align="center"><img src="https://avatars.githubusercontent.com/u/159597766?v=4" width="70" alt="Eduarda Vieira Gonçalves"></div>         | <div align="center"><a href="https://github.com/eduardavieira-dev"><img src="https://arturbomtempo-dev.github.io/arturbomtempo-cdn/assets/icons/github.png" width="50" alt="GitHub"></a></div> |
| Eric Gregório Leal               | <div align="center"><img src="https://avatars.githubusercontent.com/u/181984841?v=4" width="70" alt="Eric Gregório Leal"></div>               | <div align="center"><a href="https://github.com/Eric-Leal"><img src="https://arturbomtempo-dev.github.io/arturbomtempo-cdn/assets/icons/github.png" width="50" alt="GitHub"></a></div>         |
| Giuliano Libanio Beghini Percope | <div align="center"><img src="https://avatars.githubusercontent.com/u/112990487?v=4" width="70" alt="Giuliano Libanio Beghini Percope"></div> | <div align="center"><a href="https://github.com/GiulianoLBP"><img src="https://arturbomtempo-dev.github.io/arturbomtempo-cdn/assets/icons/github.png" width="50" alt="GitHub"></a></div>       |
| Laura Campos Pontara Lopes       | <div align="center"><img src="https://avatars.githubusercontent.com/u/179180583?v=4" width="70" alt="Laura Campos Pontara Lopes"></div>       | <div align="center"><a href="https://github.com/LauraPontara"><img src="https://arturbomtempo-dev.github.io/arturbomtempo-cdn/assets/icons/github.png" width="50" alt="GitHub"></a></div>      |

---

## 🤝 Contributing

Contributions are welcome. The short version:

1. Fork the project.
2. Create a branch for your change (`git checkout -b feat/my-feature`).
3. Commit your changes using [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) (`git commit -m 'feat: add my feature'`).
4. Push the branch (`git push origin feat/my-feature`).
5. Open a **Pull Request**.

Before opening it, run `./mvnw test` in `server` and `npx prettier --check client` in the repository root. Branch naming, commit rules and the review process are described in [`CONTRIBUTING.md`](./CONTRIBUTING.md).

---

## 🙏 Acknowledgements

FoodBridge started as a team project of the Software Engineering course at PUC Minas, designed to bring food donors and social organizations closer and to reduce food waste. This repository would not exist without the people involved:

- **The team:** the [collaborators](#collaborators) who designed, built and tested the project together with the author.
- **Professors Eveline Alonso Veloso and Juliana Amaral Baroni de Carvalho:** for guiding the project throughout the course.
- [**Software Engineering at PUC Minas**](https://www.pucminas.br/): for the academic structure, the interdisciplinary project format and the emphasis on sound engineering practices.
- **Open source communities:** the maintainers of Spring Boot, Bootstrap, Chart.js and the many libraries that make a project like this possible.

---

## 📄 License

The source code is distributed under the **[MIT License](./LICENSE.md)**. The documentation, diagrams and images in [`docs`](./docs) are licensed under **[CC BY 4.0](./docs/LICENSE.md)**.
