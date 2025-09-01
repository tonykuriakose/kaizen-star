import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTreatmentsStart, fetchTreatmentsSuccess } from '../../store/slices/treatmentSlice';
import AddTreatmentModal from './AddTreatmentModal';
import TreatmentItem from './TreatmentItem';

const TreatmentList = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const dispatch = useDispatch();
  const { treatments, loading } = useSelector((state) => state.treatments);

  useEffect(() => {
    dispatch(fetchTreatmentsStart());
    setTimeout(() => {
      dispatch(fetchTreatmentsSuccess([]));
    }, 500);
  }, [dispatch]);

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Treatment Management</h1>
            <p className="mt-2 text-gray-600">Manage your patient treatments</p>
          </div>
          <button
            onClick={openModal}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded-lg shadow-sm transition duration-200"
          >
            Add Treatment
          </button>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
            <span className="ml-2 text-gray-600">Loading treatments...</span>
          </div>
        ) : (
          <div className="bg-white shadow-sm rounded-lg border">
            {treatments.length === 0 ? (
              <div className="text-center py-12">
                <svg
                  className="mx-auto h-12 w-12 text-gray-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                <h3 className="mt-2 text-sm font-medium text-gray-900">No treatments</h3>
                <p className="mt-1 text-sm text-gray-500">Get started by adding a treatment.</p>
                <div className="mt-6">
                  <button
                    onClick={openModal}
                    className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
                  >
                    Add your first treatment
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="px-6 py-3 bg-gray-50 border-b border-gray-200">
                  <p className="text-sm text-gray-600">
                    {treatments.length} treatment{treatments.length !== 1 ? 's' : ''} selected
                  </p>
                </div>
                <div className="divide-y divide-gray-200">
                  {treatments.map((treatment) => (
                    <TreatmentItem key={treatment.id} treatment={treatment} />
                  ))}
                </div>
              </>
            )}
          </div>
        )}

        <AddTreatmentModal isOpen={isModalOpen} onClose={closeModal} />
      </div>
    </div>
  );
};

export default TreatmentList;