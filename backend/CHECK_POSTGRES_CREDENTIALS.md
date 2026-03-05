# How to Check PostgreSQL Username and Password

## Quick Methods to Find Your PostgreSQL Credentials

### Method 1: Check pgAdmin (Easiest)

If you have pgAdmin installed:

1. **Open pgAdmin**
2. **Check Server Connections:**
   - In the left panel, expand "Servers"
   - Right-click on your PostgreSQL server → **Properties**
   - Go to the **Connection** tab
   - You'll see:
     - **Host name/address** (usually `localhost`)
     - **Port** (usually `5432`)
     - **Maintenance database** (usually `postgres`)
     - **Username** (this is your DB_USER)
   - **Note:** Passwords are not shown for security, but you can see the username here

3. **Test the Connection:**
   - Try to connect using pgAdmin with different passwords you might have used
   - If it connects, that's your password

### Method 2: Try Connecting via Command Line (psql)

1. **Open PowerShell or Command Prompt**
2. **Try connecting with common defaults:**

```powershell
# Try with default username 'postgres' and no password
psql -U postgres

# Or try with common passwords
psql -U postgres -d postgres
# When prompted, try common passwords like:
# - (blank/Enter for no password)
# - postgres
# - password
# - admin
# - root
```

3. **If you can connect, you'll know the username works**
4. **The password prompt will tell you if it's wrong**

### Method 3: Check PostgreSQL Service

1. **Open Services** (Win + R, type `services.msc`)
2. **Look for "postgresql" service**
   - Usually named something like "postgresql-x64-XX" (where XX is version)
3. **Right-click → Properties → Log On tab**
   - Shows the account PostgreSQL runs under (usually a system account, not your DB user)

### Method 4: Common Default Credentials

Many PostgreSQL installations use these defaults:
- **Username:** `postgres`
- **Password:** 
  - `postgres`
  - `password`
  - `admin`
  - (blank/empty - no password)
  - Whatever you set during installation

### Method 5: Check Installation Notes or Configuration Files

Check if you have any installation notes or documentation where you saved the credentials.

### Method 6: Reset PostgreSQL Password (If Needed)

If you can't remember the password and can't connect, you may need to reset it:

#### Option A: Using pgAdmin (if you can still connect with another user)

1. Connect to pgAdmin
2. Navigate to: Servers → PostgreSQL → Login/Group Roles
3. Right-click on `postgres` user → Properties → Definition tab
4. Enter a new password

#### Option B: Using Command Line (if you have admin access)

1. **Edit pg_hba.conf file** to temporarily allow passwordless connections:
   - Usually located at: `C:\Program Files\PostgreSQL\{version}\data\pg_hba.conf`
   - Find the line: `host all all 127.0.0.1/32 md5`
   - Change `md5` to `trust` (temporarily!)

2. **Restart PostgreSQL service**

3. **Connect without password:**
```powershell
psql -U postgres
```

4. **Reset password:**
```sql
ALTER USER postgres WITH PASSWORD 'your_new_password';
```

5. **Change pg_hba.conf back to `md5`**
6. **Restart PostgreSQL service again**

#### Option C: Windows Authentication (if enabled)

If PostgreSQL is configured to use Windows authentication, you might be able to connect using your Windows credentials.

### Method 7: Check Environment Variables or Previous .env Files

If you've used this database before:
- Check other projects' `.env` files
- Check system environment variables (unlikely, but possible)

---

## Quick Test: Update Your .env File

Once you think you know the credentials, test them:

1. **Update your `.env` file** in the backend directory:
```env
DB_NAME=pacific
DB_USER=postgres
DB_PASSWORD=your_password_here
DB_HOST=localhost
DB_PORT=5432
JWT_SECRET=your-secret-key
PORT=5000
```

2. **Try starting the server:**
```powershell
npm start
```

3. **If you see "Database connection has been established successfully"** - you got it right!
4. **If you see "password authentication failed"** - try a different password

---

## Need Help?

- **PostgreSQL Documentation:** https://www.postgresql.org/docs/
- **pgAdmin Documentation:** https://www.pgadmin.org/docs/







