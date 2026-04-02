**SCENARIO 1 — Student Management System (CRUD + Validation)**
**Difficulty:** Beginner → Intermediate  
**Goal:** Build a full CRUD API for managing students.

### Requirements:
- Connect Express.js to MongoDB
- Create a `Student` model with:
    - `name` (required)
    - `email` (unique)
    - `course`
    - `createdAt`
- Implement routes:
    - `POST /students` → Add student
    - `GET /students` → Get all
    - `GET /students/:id` → Get one
    - `PUT /students/:id` → Update
    - `DELETE /students/:id` → Remove
- Validate email format
- Return proper error messages

### Bonus:
- Add pagination
- Add search by name

---