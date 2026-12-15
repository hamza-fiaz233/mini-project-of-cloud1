# API Testing Results — Events REST API (Branch 1)

| Method | Endpoint | Request Body | Expected Status | Actual Status | Result |
| :--- | :--- | :--- | :--- | :--- | :--- |
| GET | `/api/events` | - | 200 OK | 200 OK | Pass (4 events returned) |
| POST | `/api/events` | `{"title":"Hackathon","date":"2027-02-01","venue":"Lab 3","category":"Technical","capacity":80}` | 201 Created | 201 Created | Pass |
| POST | `/api/events` | `{"title":"Hi"}` | 400 Bad Request | 400 Bad Request | Pass (Validation error) |
| PUT | `/api/events/5` | `{"title":"Annual Hackathon","date":"2027-02-01","venue":"Lab 3","category":"Technical","capacity":80}` | 200 OK | 200 OK | Pass |
| DELETE | `/api/events/5` | - | 200 OK | 200 OK | Pass |
