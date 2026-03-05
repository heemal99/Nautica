# Database Setup Guide

## How to Configure Your Database Connection

Your project uses PostgreSQL and requires a `.env` file in the `backend` directory with your database credentials.

### Step 1: Create/Update the .env File

Create or edit the `.env` file in the `backend` directory with the following variables:

```env
# Database Configuration
DB_NAME=your_database_name
DB_USER=your_postgres_username
DB_PASSWORD=your_postgres_password
DB_HOST=localhost
DB_PORT=5432

# JWT Secret Key (use a secure random string)
JWT_SECRET=your-secret-key-change-this-to-something-secure

# Server Port (optional, defaults to 5000)
PORT=5000
```

### Step 2: Update with Your Database Credentials

Replace the following values with your own PostgreSQL database information:

1. **DB_NAME**: The name of your PostgreSQL database (e.g., `mydatabase`)
2. **DB_USER**: Your PostgreSQL username (e.g., `postgres` or your custom username)
3. **DB_PASSWORD**: Your PostgreSQL password
4. **DB_HOST**: Usually `localhost` for local databases, or your server address for remote databases
5. **DB_PORT**: Usually `5432` (default PostgreSQL port)
6. **JWT_SECRET**: A secure random string for JWT token signing (generate a strong random string)

### Step 3: Get Your Database Credentials from pgAdmin

1. Open pgAdmin
2. Connect to your PostgreSQL server
3. Right-click on your database → Properties
4. Note the database name
5. Check your server connection settings for:
   - Host/Server address
   - Port (usually 5432)
   - Username
   - Password (if you set one)

### Step 4: Update Postman Configuration

If you're using Postman to test the API:

1. Open your Postman collection
2. Update the base URL variable to point to your backend:
   - If running locally: `http://localhost:5000`
   - If running on a server: `http://your-server-address:5000`
3. Check all requests use the correct base URL

### Step 5: Test the Connection

After updating the `.env` file:

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Start the server:
   ```bash
   npm start
   ```

3. You should see:
   - "Database connection has been established successfully."
   - "All models were synchronized successfully."
   - "Server is running on port 5000"

If you see connection errors, double-check your database credentials in the `.env` file.

### Current Configuration (to be updated)

Based on the existing setup, you need to change:
- Database name from `pacific` to your database name
- Username from `postgres` to your PostgreSQL username
- Password from `password` to your actual password
- Update JWT_SECRET to a secure value

### Troubleshooting

- **Connection refused**: Check if PostgreSQL is running and the port is correct
- **Authentication failed**: Verify username and password
- **Database does not exist**: Create the database in pgAdmin first
- **Permission denied**: Ensure your user has access to the database

