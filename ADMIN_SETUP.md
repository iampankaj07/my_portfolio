# Admin Panel Setup Guide

## Overview
Your portfolio now has a fully functional admin panel with:
- ✅ Secure login authentication using Firebase
- ✅ Dashboard with stats overview
- ✅ Manage Blog posts
- ✅ Manage Projects
- ✅ Manage Skills
- ✅ Manage Experiences
- ✅ View Contact Messages
- ✅ Protected routes

## 📍 Accessing the Admin Panel

1. **Go to Admin Login:**
   ```
   http://localhost:5173/admin
   ```

2. **Admin Dashboard:**
   ```
   http://localhost:5173/admin/dashboard
   ```

## 🔐 Setting Up Your First Admin Account

### Option 1: Firebase Console (Recommended)

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: `blog-95773`
3. Navigate to **Authentication** → **Users**
4. Click **Add User** (or Create user button)
5. Enter:
   - **Email:** admin@example.com
   - **Password:** admin123456 (or your secure password)
6. Click **Create User**

### Option 2: Using Admin Panel Code

Create a temporary admin registration script in your browser console:

```javascript
import { authService } from './services/authService';

// Register first admin
authService.registerAdmin('your-email@example.com', 'your-secure-password', 'Admin Name')
  .then(() => console.log('Admin registered successfully!'))
  .catch((error) => console.error('Registration error:', error));
```

## 📚 File Structure

```
src/
├── pages/
│   ├── AdminLogin.tsx          # Login page
│   ├── AdminDashboard.tsx      # Main dashboard
│   └── admin/
│       ├── AdminMessages.tsx   # Messages management
│       ├── AdminBlogs.tsx      # Blogs management
│       ├── BlogForm.tsx        # Blog form (create/edit)
│       ├── AdminProjects.tsx   # Projects management
│       ├── ProjectForm.tsx     # Project form (create/edit)
│       ├── AdminSkills.tsx     # Skills management
│       ├── SkillForm.tsx       # Skill form (create/edit)
│       ├── AdminExperiences.tsx # Experiences management
│       └── ExperienceForm.tsx  # Experience form (create/edit)
├── services/
│   ├── authService.ts          # Firebase authentication logic
│   └── adminDataService.ts     # Firestore CRUD operations
└── components/
    └── ProtectedRoute.tsx      # Route protection component
```

## 🔄 Available Routes

### Public Routes
- `/` - Home/Portfolio page

### Admin Routes
- `/admin` - Login page
- `/admin/dashboard` - Dashboard (Protected)
- `/admin/messages` - Messages (Protected)
- `/admin/blogs` - Blogs list (Protected)
- `/admin/blogs/new` - Create blog (Protected)
- `/admin/blogs/:id/edit` - Edit blog (Protected)
- `/admin/projects` - Projects list (Protected)
- `/admin/projects/new` - Create project (Protected)
- `/admin/projects/:id/edit` - Edit project (Protected)
- `/admin/skills` - Skills list (Protected)
- `/admin/skills/new` - Create skill (Protected)
- `/admin/skills/:id/edit` - Edit skill (Protected)
- `/admin/experiences` - Experiences list (Protected)
- `/admin/experiences/new` - Create experience (Protected)
- `/admin/experiences/:id/edit` - Edit experience (Protected)

## 🗄️ Firestore Collections

Your Firebase project uses the following Firestore collections:

### Collections Structure

1. **admins** - Stores admin user information
   ```
   {
     uid: string
     email: string
     displayName: string
     role: "admin"
     createdAt: timestamp
   }
   ```

2. **blogs** - Blog posts
   ```
   {
     title: string
     content: string
     author: string
     category: string
     image: string (URL)
     createdAt: timestamp
     updatedAt: timestamp
   }
   ```

3. **projects** - Portfolio projects
   ```
   {
     title: string
     description: string
     technology: string
     image: string (URL)
     link: string (URL)
     github: string (URL)
     createdAt: timestamp
     updatedAt: timestamp
   }
   ```

4. **skills** - Technical skills
   ```
   {
     name: string
     category: string
     proficiency: "Beginner" | "Intermediate" | "Advanced" | "Expert"
     icon: string (emoji or URL)
     createdAt: timestamp
   }
   ```

5. **experiences** - Work experiences
   ```
   {
     title: string
     company: string
     duration: string
     description: string
     technologies: string
     createdAt: timestamp
     updatedAt: timestamp
   }
   ```

6. **messages** - Contact form messages
   ```
   {
     name: string
     email: string
     subject: string
     message: string
     createdAt: timestamp
   }
   ```

## 🔒 Security

- All admin routes are protected with `ProtectedRoute` component
- Firebase Authentication handles user sessions
- Unauthorized users are redirected to login
- Session persists across page reloads
- Logout clears authentication

## 🎨 Customization

### Change Login Credentials
Update `AdminLogin.tsx` demo credentials section or use the setup form above.

### Styling
- All components use Tailwind CSS
- Dark theme with slate/slate-700/blue colors
- Responsive design with mobile support

### Add More Admin Users
1. Go to Firebase Console
2. Add new users in Authentication section
3. They can login at `/admin`

## ⚡ Quick Start

1. **Start development server:**
   ```bash
   npm run dev
   ```

2. **Go to admin panel:**
   ```
   http://localhost:5173/admin
   ```

3. **Login with:**
   - Email: admin@example.com
   - Password: admin123456 (or your created credentials)

4. **Start managing:**
   - Go to dashboard and manage content!

## 🐛 Troubleshooting

### "Cannot find module" errors
- Make sure all imports use correct file paths
- Check that all files are created in the right directories

### Login not working
- Verify Firebase project credentials in `firebaseConfig.ts`
- Ensure user exists in Firebase Authentication
- Check browser console for error messages

### Data not saving
- Ensure Firestore collections exist
- Check Firebase Firestore rules (allow read, write for authenticated users)
- Verify network connection to Firebase

### Protected routes not working
- Check browser console for auth state changes
- Verify user is properly authenticated
- Clear browser cache and try again

## 📞 Support

For Firebase issues, visit: [Firebase Documentation](https://firebase.google.com/docs)
