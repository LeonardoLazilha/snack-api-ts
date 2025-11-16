# Snack API 

<p align="left">
  <img src="https://img.shields.io/badge/NestJS-E0234E?style=for-the-badge&logo=nestjs&logoColor=white" />
  <img src="https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" />
</p>

REST API built with NestJS, MongoDB, and TypeScript to manage snacks.  


## Structure
```
src/
│   main.ts
│   app.module.ts
│
└───snacks/
    │   snacks.module.ts
    │   snacks.controller.ts
    │   snacks.service.ts
    │
    ├───dto/
    │       create-snack.dto.ts
    │       update-snack.dto.ts
    │
    ├───entities/
    │       snack.entity.ts
    │
    └───schemas/
            snack.schema.ts
```

## How to run the project

#### 1. Clone the repository

```
git clone https://github.com/LeonardoLazilha/snack-api-ts
```

#### 2. Install dependencies

```
npm install
```

#### 3. Configure local MongoDB

```
mongodb://localhost:27017/mySnackDB
```

#### 4. Start the server

```
npm run start:dev
```

#### 4. Server will run at

```
http://localhost:3000
```

## Routes

### POST /snacks

```
{
  "name": "Sweet Potato Chips",
  "calories": 150,
  "flavor": "Savory",
  "isVegan": true
}
```

### GET /snacks

### GET /snacks/:id

### PATCH /snacks/:id

### DELETE /snacks:id

## Model

```
{
  name: string;
  calories: number;
  flavor: string;
  isVegan: boolean;
}
```

## Architecture

The API follows a modular and clean architecture using NestJS:

- **Schema/Entity:** defines the MongoDB snack structure (Snack class in schemas/snack.schema.ts).

- **DTO:** defines how data is sent and validated (CreateSnackDto / UpdateSnackDto).

- **Service:** contains business logic and database operations (SnacksService).

- **Controller:** handles incoming requests and returns responses (SnacksController).

This separation ensures the code is modular, testable, and maintainable, following NestJS best practices.


## Tests

To run the integration tests (e2e), run:
```
npm run test:e2e
```
