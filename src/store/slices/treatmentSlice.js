import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  treatments: [],
  availableTreatments: [
    { id: 1, name: 'Physical Therapy', description: 'Rehabilitation therapy', category: 'Physical' },
    { id: 2, name: 'Occupational Therapy', description: 'Daily living skills', category: 'Mental' },
    { id: 3, name: 'Speech Therapy', description: 'Communication therapy', category: 'Communication' },
    { id: 4, name: 'Cognitive Therapy', description: 'Mental health therapy', category: 'Mental' },
    { id: 5, name: 'Music Therapy', description: 'Therapeutic music sessions', category: 'Creative' },
  ],
  loading: false,
  error: null,
};

const treatmentSlice = createSlice({
  name: 'treatments',
  initialState,
  reducers: {
    
    fetchTreatmentsStart: (state) => {
      state.loading = true;
    },
    fetchTreatmentsSuccess: (state, action) => {
      state.treatments = action.payload;
      state.loading = false;
      state.error = null;
    },
    fetchTreatmentsFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    
    
    addTreatment: (state, action) => {
      const treatmentExists = state.treatments.find(
        treatment => treatment.id === action.payload.id
      );
      if (!treatmentExists) {
        state.treatments.push(action.payload);
      }
    },
    
    
    removeTreatment: (state, action) => {
      state.treatments = state.treatments.filter(
        treatment => treatment.id !== action.payload
      );
    },
    
    
    saveTreatmentsSuccess: (state) => {
      state.error = null;
    },
    
    
    clearTreatments: (state) => {
      state.treatments = [];
      state.loading = false;
      state.error = null;
    },
    
    
    setError: (state, action) => {
      state.error = action.payload;
    },
  },
});

export const {
  fetchTreatmentsStart,
  fetchTreatmentsSuccess,
  fetchTreatmentsFailure,
  addTreatment,
  removeTreatment,
  saveTreatmentsSuccess,
  clearTreatments,
  setError,
} = treatmentSlice.actions;

export default treatmentSlice.reducer;