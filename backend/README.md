# Backend - Item Manager Lab Test

## Setup
1. Open a terminal inside the backend folder.
2. Run:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env`
4. Update `MONGO_URI` if needed. The default example points to a local MongoDB instance at `mongodb://127.0.0.1:27017/itemsdb`.
5. Start the server:
   ```bash
   npm run dev
   ```

If Atlas is unavailable in your environment, use a local MongoDB server or adjust `MONGO_URI` to a reachable database.

## API Endpoints
- `GET /api/items`
- `GET /api/items/:id`
- `POST /api/items`
- `PUT /api/items/:id`
- `DELETE /api/items/:id`
