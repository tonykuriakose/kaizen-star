import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addTreatment } from '../../store/slices/treatmentSlice';

const AddTreatmentModal = ({ isOpen, onClose }) => {
  const [selectedTreatment, setSelectedTreatment] = useState('');
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState('success');
  
  const dispatch = useDispatch();
  const { availableTreatments, treatments } = useSelector((state) => state.treatments);

  const showToastMessage = (message, type = 'success') => {
    setToastMessage(message);
    setToastType(type);
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 3000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!selectedTreatment) {
      showToastMessage('Please select a treatment', 'error');
      return;
    }

    const treatment = availableTreatments.find(t => t.id === parseInt(selectedTreatment));
    const isDuplicate = treatments.some(t => t.id === treatment.id);

    if (isDuplicate) {
      showToastMessage('This treatment is already added to your list', 'error');
      return;
    }

    dispatch(addTreatment(treatment));
    showToastMessage('Treatment added successfully', 'success');
    setSelectedTreatment('');
    setTimeout(() => {
      onClose();
    }, 1500);
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Modal Overlay */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4"
        style={{ zIndex: 9999 }}
        onClick={onClose}
      >
        {/* Modal Content */}
        <div 
          className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-full overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-medium text-gray-900">
                Add Treatment
              </h3>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600 text-2xl leading-none"
              >
                ×
              </button>
            </div>
            
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label htmlFor="treatment" className="block text-sm font-medium text-gray-700 mb-2">
                  Select Treatment
                </label>
                <select
                  id="treatment"
                  value={selectedTreatment}
                  onChange={(e) => setSelectedTreatment(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                >
                  <option value="">Choose a treatment...</option>
                  {availableTreatments.map((treatment) => (
                    <option key={treatment.id} value={treatment.id}>
                      {treatment.name} - {treatment.category}
                    </option>
                  ))}
                </select>
              </div>

              {selectedTreatment && (
                <div className="mb-4 p-3 bg-gray-50 rounded-md">
                  {(() => {
                    const treatment = availableTreatments.find(t => t.id === parseInt(selectedTreatment));
                    return treatment ? (
                      <div>
                        <h4 className="font-medium text-gray-900">{treatment.name}</h4>
                        <p className="text-sm text-gray-600 mt-1">{treatment.description}</p>
                        <span className="inline-block mt-2 px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
                          {treatment.category}
                        </span>
                      </div>
                    ) : null;
                  })()}
                </div>
              )}

              <div className="flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 border border-transparent rounded-md text-sm font-medium text-white hover:bg-indigo-700"
                >
                  Add Treatment
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Toast Notification */}
      {showToast && (
        <div 
          className="fixed bottom-4 right-4"
          style={{ zIndex: 10000 }}
        >
          <div className={`px-4 py-3 rounded-lg shadow-lg ${
            toastType === 'success' 
              ? 'bg-green-500 text-white' 
              : 'bg-red-500 text-white'
          }`}>
            <div className="flex items-center">
              <span className="text-sm font-medium">{toastMessage}</span>
              <button
                onClick={() => setShowToast(false)}
                className="ml-3 text-white hover:text-gray-200"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AddTreatmentModal;