# Auth Flow Fix - Implementation Steps

**Approved Plan Summary:**
- Backend: Add /api/register & /api/login with in-memory users (simple, no errors).
- Frontend: Real API calls, error handling, no auto-login after signup.
- Navbar: Add Signup button, distinguish flows.

**Steps to Complete:**
- [x] Step 0: Create this TODO.md
- [x] Step 1: Update backend/server.js with users map & auth endpoints
- [x] Step 2: Update src/components/AuthModal.jsx with fetch calls, states, error handling
- [x] Step 3: Update src/components/Navbar.jsx - add Signup button, adjust handleAuth
- [ ] Step 4: Start backend server (`cd backend && node server.js`)
- [ ] Step 5: Test flows in frontend:
  - Signup new user → success msg, stays logged out, prompts login
  - Login non-existent → \"Please sign up first\"
  - Login existing → success, logged in
- [ ] Step 6: Mark complete

**Notes:** Simple in-memory users (no DB/persist). Plain pw for demo (no hash to avoid deps/errors). Backend must run for frontend to work.


