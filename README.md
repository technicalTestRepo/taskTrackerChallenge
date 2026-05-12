# HMCTS Task Management – Angular Frontend

This is the frontend application for the HMCTS Task Management system.  
It is built using **=Angular 17**, **Standalone Components**, **Reactive Forms**, and **TailwindCSS**.

## Features
- View list of tasks  
- Create a new task  
- Update task status  
- Delete tasks  
- Communicates with a Spring Boot backend API  
- Uses HttpClient for CRUD operations  

## Project Structure
src/app
─ service/
 ─ task.service.ts
 ─ task.model.ts
─ app.component.ts
─ app.config.ts

## Running the App

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
ng serve
```

The app runs at:

```
http://localhost:4200
```

---

## API Configuration

The frontend communicates with the backend using:

```
environment.serverUrl = 'http://localhost:8080/api/hmcts';
```

Example request:

```ts
this.http.get<Page<Task>>(`${this.url}`);
```

---

## Angular Testing

Run all frontend unit tests:

```bash
ng test
```

Includes tests for:
- Component creation  
- Service HTTP calls (using HttpTestingController)

---

## Requirements
- Node.js 18+
- Angular CLI
- Spring Boot backend running locally


# HMCTS Task Management – Spring Boot Backend

This is the backend API for the HMCTS Task Management system.  
Built using Spring Boot

## Features
- Full CRUD REST API for Task management  
- PostgreSQL database integration  
- Service and repository layers  
- JPA entity modelling  
- CORS enabled for Angular frontend  


## Project Structure
src/main/java/com.technicaltest.hmcts
 ─ controller      → API endpoints
 ─ service         → Interfaces
 ─ serviceImpl     → Implementations
 ─ repository      → Spring Data JPA repositories
 ─ entity          → Task entity model

## Configure Connection in `application.properties`

## REST API Endpoints
| Method | Endpoint | Description |

| GET | `/tasks` | Get all tasks |
| POST | `/tasks` | Create task |
| PUT | `/tasks/{id}` | Update task |
| DELETE | `/tasks/{id}` | Delete task |

## Tests
Includes:
- Service layer unit tests with Mockito  
- CRUD logic validation  

## Requirements
- Java 17+
- Maven 3+
- PostgreSQL running locally

