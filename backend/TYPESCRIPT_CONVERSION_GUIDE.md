# Backend TypeScript Conversion Guide

## Overview

This guide explains how to convert the Node.js/Express backend to TypeScript.

## Prerequisites

### 1. Install TypeScript Dependencies

```bash
cd backend
npm install --save-dev typescript @types/node @types/express @types/mongoose @types/bcryptjs @types/jsonwebtoken @types/cors @types/multer ts-node ts-node-dev nodemon
```

### 2. Initialize TypeScript Configuration

Create `tsconfig.json` in the backend directory:

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "lib": ["ES2020"],
    "outDir": "./dist",
    "rootDir": "./",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "moduleResolution": "node",
    "allowSyntheticDefaultImports": true,
    "types": ["node"]
  },
  "include": ["**/*"],
  "exclude": ["node_modules", "dist"]
}
```

### 3. Update package.json Scripts

Add TypeScript scripts to `package.json`:

```json
{
  "scripts": {
    "build": "tsc",
    "start": "node dist/server.js",
    "dev": "nodemon --exec ts-node src/server.ts",
    "dev:ts": "ts-node src/server.ts"
  }
}
```

## Conversion Steps

### Step 1: Convert Models

Convert each model file from `.js` to `.ts`:

**Example - Admin.js → Admin.ts:**

```typescript
import mongoose, { Document, Schema } from "mongoose";

export interface IAdmin extends Document {
  username: string;
  password: string;
  siteCode: string;
  createdAt: Date;
  updatedAt: Date;
}

const adminSchema = new Schema<IAdmin>({
  username: { type: String, required: true },
  password: { type: String, required: true },
  siteCode: { type: String, required: true, default: "gram-p" },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

export default mongoose.model<IAdmin>("Admin", adminSchema);
```

**Models to convert:**

- `models/Admin.js` → `models/Admin.ts`
- `models/AdminNotice.js` → `models/AdminNotice.ts`
- `models/AdminScheme.js` → `models/AdminScheme.ts`
- `models/AdminGallery.js` → `models/AdminGallery.ts`
- `models/AdminContactMessage.js` → `models/AdminContactMessage.ts`
- And all other models...

### Step 2: Convert Middleware

Convert middleware files from `.js` to `.ts`:

**Example - auth.js → auth.ts:**

```typescript
import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export interface AuthRequest extends Request {
  siteCode?: string;
  adminId?: string;
}

export const verifyToken = (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "No token provided",
        error: "Authorization header missing or invalid format",
      });
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.siteCode = decoded.siteCode;
    req.adminId = decoded.adminId;

    next();
  } catch (error) {
    if (error.name === "JsonWebTokenError") {
      return res.status(401).json({
        message: "Invalid token",
        error: "Token is malformed or invalid",
      });
    }

    if (error.name === "TokenExpiredError") {
      return res.status(401).json({
        message: "Token expired",
        error: "Token has expired, please login again",
      });
    }

    return res.status(401).json({
      message: "Authentication failed",
      error: error.message,
    });
  }
};
```

### Step 3: Convert Routes

Convert each route file from `.js` to `.ts`:

**Example - auth.js → auth.ts:**

```typescript
import express, { Router, Request, Response } from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import Admin from "../models/Admin";
import { verifyToken, AuthRequest } from "../middleware/auth";

const router = Router();

router.post("/login", async (req: Request, res: Response) => {
  const { username, password } = req.body;

  const admin = await Admin.findOne({ username });
  if (!admin) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const isPasswordValid = await bcrypt.compare(password, admin.password);
  if (!isPasswordValid) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const token = jwt.sign(
    {
      adminId: admin._id.toString(),
      siteCode: admin.siteCode,
    },
    process.env.JWT_SECRET,
    { expiresIn: "1d" },
  );

  res.json({ token });
});

export default router;
```

**Routes to convert:**

- `routes/auth.js` → `routes/auth.ts`
- `routes/adminNotices.js` → `routes/adminNotices.ts`
- `routes/adminSchemes.js` → `routes/adminSchemes.ts`
- `routes/adminGallery.js` → `routes/adminGallery.ts`
- And all other routes...

### Step 4: Convert Server

Convert `server.js` to `server.ts`:

```typescript
import express, { Application } from "express";
import mongoose from "mongoose";
import cors from "cors";
import path from "path";
import dotenv from "dotenv";

dotenv.config();

const app: Application = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Connect to MongoDB
mongoose
  .connect(
    process.env.MONGO_URI || "mongodb://127.0.0.1:27017/panchayat_system",
  )
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

// Routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/notices", require("./routes/notices"));
// ... add all other routes

const PORT = process.env.PORT || 54112;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
```

### Step 5: Build and Run

```bash
# Build TypeScript
npm run build

# Run development server
npm run dev

# Run production server
npm start
```

## Benefits of TypeScript

1. **Type Safety** - Catch errors at compile time instead of runtime
2. **Better IDE Support** - Autocomplete, type hints, and refactoring
3. **Self-Documenting** - Types serve as documentation
4. **Easier Maintenance** - Easier to understand and modify code
5. **Better Collaboration** - Clear interfaces and contracts

## Migration Checklist

- [ ] Install TypeScript dependencies
- [ ] Create tsconfig.json
- [ ] Update package.json scripts
- [ ] Convert all models to TypeScript
- [ ] Convert all middleware to TypeScript
- [ ] Convert all routes to TypeScript
- [ ] Convert server.js to TypeScript
- [ ] Build and test
- [ ] Update documentation

## Notes

1. **Incremental Migration** - You can convert files one at a time while keeping the server running
2. **Mixed Mode** - TypeScript allows `.js` and `.ts` files to coexist during migration
3. **Strict Mode** - Start with `strict: true` in tsconfig.json for maximum type safety
4. **Testing** - Test each converted file before moving to the next one

## Common TypeScript Patterns

### Express Request/Response Types

```typescript
import { Request, Response } from "express";

interface CustomRequest extends Request {
  siteCode?: string;
  adminId?: string;
  user?: any;
}

app.get("/api/endpoint", (req: CustomRequest, res: Response) => {
  const siteCode = req.siteCode; // Type-safe access
  res.json({ data: "response" });
});
```

### Mongoose Document Types

```typescript
import { Document } from "mongoose";

interface IUser extends Document {
  username: string;
  email: string;
  createdAt: Date;
}

const User = mongoose.model<IUser>("User", userSchema);
```

### Async/Await Error Handling

```typescript
try {
  const result = await someAsyncOperation();
  res.json(result);
} catch (error) {
  console.error("Error:", error);
  res.status(500).json({ message: "Server error", error: error.message });
}
```

## Troubleshooting

### Type Errors

If you encounter type errors:

1. Check if you've imported the correct types
2. Verify your interfaces match the data structure
3. Use `any` type sparingly - only when necessary
4. Check tsconfig.json settings

### Build Errors

If build fails:

1. Check for syntax errors in converted files
2. Verify all imports are correct
3. Check for missing type definitions
4. Review tsconfig.json configuration

## Next Steps

1. Review this guide
2. Install TypeScript dependencies
3. Create tsconfig.json
4. Start converting files incrementally
5. Test after each conversion
6. Update documentation

## Resources

- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [Express TypeScript Guide](https://expressjs.com/en/guide/routing.html)
- [Mongoose TypeScript](https://mongoosejs.com/docs/typescript.html)
