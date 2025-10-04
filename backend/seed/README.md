# Seed Data for Teacher Management

Files included:
- users.json
- positions.json
- teachers.json

## How to Import

1. Start MongoDB server.

2. Import users and positions first:
   ```bash
   mongoimport --uri="mongodb://localhost:27017/teacher_management" --collection=users --file=backend/seed/users.json --jsonArray
   mongoimport --uri="mongodb://localhost:27017/teacher_management" --collection=teacherpositions --file=backend/seed/positions.json --jsonArray
   ```

3. For teachers.json, it references `userEmail` and `teacherPositionsCodes`.
   After importing users and positions, you can write a small script to:
   - Find the user by email to get their _id.
   - Find the position by code to get _id.
   - Insert teacher documents accordingly.

You may also manually create teachers via the API if preferred.


---

Alternatively, run the Node.js script:
```bash
cd backend
node seed/import.js
```
