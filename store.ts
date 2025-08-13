import { configureStore, createSlice, PayloadAction } from '@reduxjs/toolkit';

// Types for user registration
export type CommonFields = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
};

export type PatientFields = {
  dob: string;
  gender: string;
  address: string;
  emergencyContact?: string;
};
export type DoctorFields = {
  hospital: string;
  hospitalId: string;
  department: string;
};
export type NurseFields = {
  hospital: string;
  department: string;
};

export type RoleFields = {
  Patient: PatientFields;
  Doctor: DoctorFields;
  Nurse: NurseFields;
};

export interface RegistrationState {
  common: CommonFields;
  role: string;
  roleFields: RoleFields;
  registeredUsers: RegisteredUser[];
}

export type RegisteredUser = CommonFields & { role: string } & (PatientFields | DoctorFields | NurseFields);

const initialState: RegistrationState = {
  common: {
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
  },
  role: '',
  roleFields: {
    Patient: { dob: '', gender: '', address: '', emergencyContact: '' },
    Doctor: { hospital: '', hospitalId: '', department: '' },
    Nurse: { hospital: '', department: '' },
  },
  registeredUsers: [],
};

// Utility to load and save to localStorage
function loadUsersFromStorage(): RegisteredUser[] {
  if (typeof window !== 'undefined') {
    try {
      const data = window.localStorage.getItem('registeredUsers');
      if (data) return JSON.parse(data);
    } catch {}
  }
  return [];
}
function saveUsersToStorage(users: RegisteredUser[]) {
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem('registeredUsers', JSON.stringify(users));
    } catch {}
  }
}

const registrationSlice = createSlice({
  name: 'registration',
  initialState: {
    ...initialState,
    registeredUsers: typeof window !== 'undefined' ? loadUsersFromStorage() : [],
  },
  reducers: {
    setCommon(state, action: PayloadAction<Partial<CommonFields>>) {
      state.common = { ...state.common, ...action.payload };
    },
    setRole(state, action: PayloadAction<string>) {
      state.role = action.payload;
    },
    setRoleFields(state, action: PayloadAction<{ role: keyof RoleFields; fields: Partial<PatientFields & DoctorFields & NurseFields> }>) {
      state.roleFields = {
        ...state.roleFields,
        [action.payload.role]: { ...state.roleFields[action.payload.role], ...action.payload.fields },
      };
    },
    registerUser(state) {
      const role = state.role;
      const roleFields = state.roleFields[role] || {};
      const newUser: RegisteredUser = {
        ...state.common,
        role,
        ...roleFields,
      };
      state.registeredUsers.push(newUser);
      saveUsersToStorage(state.registeredUsers);
    },
    resetRegistration(state) {
      state.common = initialState.common;
      state.role = '';
      state.roleFields = initialState.roleFields;
    },
  },
});

export const { setCommon, setRole, setRoleFields, registerUser, resetRegistration } = registrationSlice.actions;

export const store = configureStore({
  reducer: {
    registration: registrationSlice.reducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
