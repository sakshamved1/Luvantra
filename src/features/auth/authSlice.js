import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from 'firebase/auth';
import { auth, googleProvider, isFirebaseConfigured } from '../../services/firebase';

const AUTH_ERRORS = {
  'auth/invalid-email': 'Please enter a valid email address.',
  'auth/user-disabled': 'This account has been disabled.',
  'auth/user-not-found': 'No account found with this email.',
  'auth/wrong-password': 'Incorrect password. Please try again.',
  'auth/invalid-credential': 'Invalid email or password.',
  'auth/email-already-in-use': 'An account with this email already exists.',
  'auth/weak-password': 'Password should be at least 6 characters.',
  'auth/too-many-requests': 'Too many attempts. Please wait a moment and try again.',
  'auth/popup-closed-by-user': 'Google sign-in popup was closed before completing.',
};

// Translate raw Firebase error codes into readable UI messages
function mapAuthError(err) {
  if (err?.code && AUTH_ERRORS[err.code]) return AUTH_ERRORS[err.code];
  return err?.message || 'Authentication failed. Please try again.';
}

function serializeUser(user) {
  if (!user) return null;
  return {
    uid: user.uid,
    email: user.email,
    displayName: user.displayName || user.email?.split('@')[0] || 'User',
    photoURL: user.photoURL || null,
  };
}

export const signupUser = createAsyncThunk(
  'auth/signupUser',
  async ({ name, email, password }, { rejectWithValue }) => {
    if (!isFirebaseConfigured || !auth) {
      return rejectWithValue('Firebase is not configured. Check your .env file.');
    }
    try {
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      if (name?.trim()) {
        await updateProfile(cred.user, { displayName: name.trim() });
      }
      return serializeUser({ ...cred.user, displayName: name?.trim() || cred.user.displayName });
    } catch (err) {
      return rejectWithValue(mapAuthError(err));
    }
  }
);

export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async ({ email, password }, { rejectWithValue }) => {
    if (!isFirebaseConfigured || !auth) {
      return rejectWithValue('Firebase is not configured. Check your .env file.');
    }
    try {
      const cred = await signInWithEmailAndPassword(auth, email, password);
      return serializeUser(cred.user);
    } catch (err) {
      return rejectWithValue(mapAuthError(err));
    }
  }
);

export const loginWithGoogle = createAsyncThunk(
  'auth/loginWithGoogle',
  async (_, { rejectWithValue }) => {
    if (!isFirebaseConfigured || !auth || !googleProvider) {
      return rejectWithValue('Firebase is not configured. Check your .env file.');
    }
    try {
      const cred = await signInWithPopup(auth, googleProvider);
      return serializeUser(cred.user);
    } catch (err) {
      return rejectWithValue(mapAuthError(err));
    }
  }
);

export const logoutUser = createAsyncThunk('auth/logoutUser', async () => {
  if (auth) await signOut(auth);
});

const initialState = {
  user: null,
  isAuthenticated: false,
  // Wait for initial onAuthStateChanged check before gating protected routes
  authReady: !isFirebaseConfigured,
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setAuthUser(state, action) {
      state.user = action.payload;
      state.isAuthenticated = Boolean(action.payload);
      state.authReady = true;
    },
    clearAuthError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(signupUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(signupUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.isAuthenticated = true;
      })
      .addCase(signupUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.isAuthenticated = true;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(loginWithGoogle.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginWithGoogle.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.isAuthenticated = true;
      })
      .addCase(loginWithGoogle.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
        state.isAuthenticated = false;
      });
  },
});

export const { setAuthUser, clearAuthError } = authSlice.actions;
export default authSlice.reducer;
