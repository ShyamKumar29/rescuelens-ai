import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AlertTriangle,
  Camera,
  Image as ImageIcon,
  Video,
  MapPin,
  CheckCircle2,
  Loader2,
  X,
  PlusCircle,
  ShieldAlert,
  ChevronRight,
  ChevronLeft,
  Navigation,
  Clock,
} from 'lucide-react';
import type { CitizenDisasterType, CitizenReportMedia } from '../../../types';
import { submitCitizenReport } from '../../../services/citizenReportService';

const DISASTER_TYPES: CitizenDisasterType[] = [
  'Flood',
  'Fire',
  'Earthquake',
  'Landslide',
  'Storm',
  'Medical Emergency',
  'Road Block',
  'Bridge Damage',
  'Other',
];

const ValidationMessage: React.FC<{ message?: string }> = ({ message }) => (
  <AnimatePresence>
    {message && (
      <motion.p
        initial={{ opacity: 0, y: -4 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -4 }}
        transition={{ duration: 0.2 }}
        className="text-[12px] font-semibold text-[#EF4444] mt-1.5 flex items-center gap-1.5"
      >
        <span>{message}</span>
      </motion.p>
    )}
  </AnimatePresence>
);

export const ReportEmergencyCard: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [maxUnlockedStep, setMaxUnlockedStep] = useState<number>(1);
  const [disasterType, setDisasterType] = useState<CitizenDisasterType | ''>('');
  const [mediaList, setMediaList] = useState<CitizenReportMedia[]>([]);
  const [description, setDescription] = useState<string>('');
  const [coordinates, setCoordinates] = useState<{ lat: number; lng: number } | null>(null);
  const [region, setRegion] = useState<string>('');
  const [isLocating, setIsLocating] = useState<boolean>(false);

  // Submission States
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  const [errors, setErrors] = useState<{
    category?: string;
    photo?: string;
    description?: string;
    location?: string;
  }>({});

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const categoryRef = useRef<HTMLDivElement | null>(null);
  const photoRef = useRef<HTMLDivElement | null>(null);
  const descriptionRef = useRef<HTMLTextAreaElement | null>(null);
  const locationRef = useRef<HTMLDivElement | null>(null);

  const validateStep = (stepToValidate: number): boolean => {
    if (stepToValidate === 1) {
      if (!disasterType) {
        setErrors((prev) => ({ ...prev, category: 'Please select a disaster category.' }));
        setTimeout(() => categoryRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 50);
        return false;
      }
    } else if (stepToValidate === 2) {
      const hasPhoto = mediaList.some((m) => m.type === 'photo');
      if (!hasPhoto) {
        setErrors((prev) => ({ ...prev, photo: 'Evidence photo is required.' }));
        setTimeout(() => photoRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 50);
        return false;
      }
    } else if (stepToValidate === 3) {
      if (!description || description.trim().length < 15) {
        setErrors((prev) => ({ ...prev, description: 'Please provide a brief description of the incident.' }));
        setTimeout(() => descriptionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 50);
        return false;
      }
    } else if (stepToValidate === 4) {
      if (!coordinates && !region.trim()) {
        setErrors((prev) => ({ ...prev, location: 'Location is required.' }));
        setTimeout(() => locationRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 50);
        return false;
      }
    }
    return true;
  };

  const handleNextStep = (nextStep: 1 | 2 | 3 | 4 | 5) => {
    if (validateStep(currentStep)) {
      setMaxUnlockedStep((prev) => Math.max(prev, nextStep));
      setCurrentStep(nextStep);
    }
  };

  const handleIndicatorClick = (targetStep: number) => {
    if (targetStep > maxUnlockedStep) {
      return;
    }
    if (targetStep > currentStep) {
      if (!validateStep(currentStep)) {
        return;
      }
      setMaxUnlockedStep((prev) => Math.max(prev, targetStep));
    }
    setCurrentStep(targetStep as 1 | 2 | 3 | 4 | 5);
  };

  const handleSelectDisasterType = (type: CitizenDisasterType) => {
    setDisasterType(type);
    if (errors.category) {
      setErrors((prev) => ({ ...prev, category: undefined }));
    }
  };

  // Simulate acquiring high-precision GPS coordinates
  const handleUseCurrentLocation = () => {
    setIsLocating(true);
    setTimeout(() => {
      // Slightly shift coordinates to simulate live GPS refresh
      const newLat = Number((34.0522 + (Math.random() - 0.5) * 0.015).toFixed(4));
      const newLng = Number((-118.2437 + (Math.random() - 0.5) * 0.015).toFixed(4));
      setCoordinates({ lat: newLat, lng: newLng });
      setRegion('Sector 4 • North River Corridor (High Precision GPS Active)');
      setIsLocating(false);
      if (errors.location) {
        setErrors((prev) => ({ ...prev, location: undefined }));
      }
    }, 850);
  };

  // Simulate or attach file upload
  const handleSimulateAddMedia = (type: 'photo' | 'video') => {
    const randomNum = Math.floor(100 + Math.random() * 900);
    const newMedia: CitizenReportMedia = {
      id: `MEDIA-${Date.now()}-${randomNum}`,
      url:
        type === 'photo'
          ? 'https://images.unsplash.com/photo-1574482620811-1aa16ffe3c82?auto=format&fit=crop&w=600&q=80'
          : 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80',
      type,
      name: type === 'photo' ? `evidence_capture_${randomNum}.jpg` : `field_video_${randomNum}.mp4`,
    };
    setMediaList((prev) => {
      const updated = [...prev, newMedia];
      if (updated.some((m) => m.type === 'photo') && errors.photo) {
        setErrors((errs) => ({ ...errs, photo: undefined }));
      }
      return updated;
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const files = Array.from(e.target.files);
      const newEntries: CitizenReportMedia[] = files.map((file, idx) => ({
        id: `FILE-${Date.now()}-${idx}`,
        url: URL.createObjectURL(file),
        type: file.type.startsWith('video') ? 'video' : 'photo',
        name: file.name,
      }));
      setMediaList((prev) => {
        const updated = [...prev, ...newEntries];
        if (updated.some((m) => m.type === 'photo') && errors.photo) {
          setErrors((errs) => ({ ...errs, photo: undefined }));
        }
        return updated;
      });
    }
  };

  const handleRemoveMedia = (idToRemove: string) => {
    setMediaList((prev) => prev.filter((m) => m.id !== idToRemove));
  };

  const handleSubmitReport = () => {
    if (!disasterType) {
      setErrors((prev) => ({ ...prev, category: 'Please select a disaster category.' }));
      setCurrentStep(1);
      setTimeout(() => categoryRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 100);
      return;
    }
    if (!mediaList.some((m) => m.type === 'photo')) {
      setErrors((prev) => ({ ...prev, photo: 'Evidence photo is required.' }));
      setCurrentStep(2);
      setTimeout(() => photoRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 100);
      return;
    }
    if (!description || description.trim().length < 15) {
      setErrors((prev) => ({ ...prev, description: 'Please provide a brief description of the incident.' }));
      setCurrentStep(3);
      setTimeout(() => descriptionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 100);
      return;
    }
    if (!coordinates && !region.trim()) {
      setErrors((prev) => ({ ...prev, location: 'Location is required.' }));
      setCurrentStep(4);
      setTimeout(() => locationRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 100);
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      const created = submitCitizenReport({
        disasterType: (disasterType || 'Flood') as CitizenDisasterType,
        description: description.trim() || `Urgent citizen report filed for ${disasterType} near ${region}.`,
        coordinates: coordinates || { lat: 34.0522, lng: -118.2437 },
        region: region || 'Sector 4 • North River Corridor',
        mediaList,
      });
      setIsSubmitting(false);
      setSubmittedId(created.id);
    }, 1250);
  };

  const handleResetForm = () => {
    setSubmittedId(null);
    setCurrentStep(1);
    setMaxUnlockedStep(1);
    setDisasterType('');
    setDescription('');
    setMediaList([]);
    setCoordinates(null);
    setRegion('');
    setErrors({});
  };

  return (
    <div className="w-full bg-[#FFFFFF] border border-[#E5E7EB] rounded-3xl p-6 md:p-8 shadow-sm flex flex-col gap-8 select-none">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#E5E7EB] pb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-[#FEF2F2] border border-[#FECACA] flex items-center justify-center text-[#EF4444]">
            <ShieldAlert className="w-6 h-6 animate-pulse" strokeWidth={2.2} />
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#111827] tracking-tight">
              Report Emergency
            </h2>
            <p className="text-xs font-medium text-[#6B7280]">
              Submit verified field reports directly to regional authorities and emergency teams.
            </p>
          </div>
        </div>

        {/* Step Indicator Progress Bar (Hidden once submitted successfully) */}
        {!submittedId && (
          <div className="flex items-center gap-2 overflow-x-auto py-1">
            {[1, 2, 3, 4, 5].map((step) => {
              const isActive = currentStep === step;
              const isLocked = step > maxUnlockedStep;
              const isDone = maxUnlockedStep > step && currentStep !== step;
              return (
                <button
                  key={step}
                  onClick={() => handleIndicatorClick(step)}
                  disabled={isLocked}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                    isActive
                      ? 'bg-[#111827] text-white shadow-xs cursor-pointer'
                      : isDone
                      ? 'bg-[#ECFDF5] text-[#10B981] border border-[#A7F3D0] cursor-pointer'
                      : isLocked
                      ? 'bg-[#F3F4F6] text-[#9CA3AF] opacity-60 cursor-not-allowed'
                      : 'bg-[#F3F4F6] text-[#6B7280] cursor-pointer'
                  }`}
                >
                  <span className="w-5 h-5 rounded-lg bg-white/20 flex items-center justify-center text-[11px]">
                    {isDone ? '✓' : step}
                  </span>
                  <span>
                    {step === 1 && 'Type'}
                    {step === 2 && 'Evidence'}
                    {step === 3 && 'Description'}
                    {step === 4 && 'Location'}
                    {step === 5 && 'Review'}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Hidden file input for native uploads */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        multiple
        accept="image/*,video/*"
        className="hidden"
      />

      {/* ========================================================= */}
      {/* SUCCESS SCREEN POST-SUBMISSION */}
      {/* ========================================================= */}
      {submittedId ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="flex flex-col items-center justify-center text-center py-12 gap-6"
        >
          <div className="w-20 h-20 rounded-full bg-[#ECFDF5] border-4 border-[#D1FAE5] flex items-center justify-center text-[#10B981] shadow-lg animate-bounce">
            <CheckCircle2 className="w-10 h-10" strokeWidth={2.5} />
          </div>

          <div className="flex flex-col gap-2 max-w-lg">
            <h3 className="text-2xl font-bold text-[#111827]">
              Emergency Report Submitted Successfully
            </h3>
            <p className="text-sm font-medium text-[#4B5563] leading-relaxed">
              Your report has been forwarded for verification to RescueLens AI Command Center and assigned sector emergency response teams.
            </p>
          </div>

          {/* Simulated Report ID Card */}
          <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-2xl p-6 flex flex-col gap-2 w-full max-w-md shadow-2xs">
            <span className="text-xs font-bold text-[#6B7280] uppercase tracking-wider">
              Simulated Tracking & Verification ID
            </span>
            <div className="text-xl font-mono font-extrabold text-[#111827] bg-white px-4 py-2.5 rounded-xl border border-[#E5E7EB]">
              {submittedId}
            </div>
            <span className="text-[11px] text-[#6B7280]">
              Status: <strong className="text-[#D97706]">Awaiting Verification</strong> • Forwarded to Case Management
            </span>
          </div>

          <div className="flex items-center gap-3 pt-4">
            <button
              onClick={handleResetForm}
              className="px-6 py-3 bg-[#111827] hover:bg-[#1F2937] text-white rounded-xl text-xs font-bold shadow-md transition-all flex items-center gap-2 cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Submit Another Emergency Report</span>
            </button>
          </div>
        </motion.div>
      ) : (
        /* ========================================================= */
        /* 5-STEP FORM WORKFLOW */
        /* ========================================================= */
        <AnimatePresence mode="wait">
          {/* STEP 1: DISASTER TYPE */}
          {currentStep === 1 && (
            <motion.div
              key="step-1"
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 16 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col gap-6"
            >
              <div>
                <h3 className="text-base font-bold text-[#111827]">
                  Step 1: Select Disaster / Emergency Type
                </h3>
                <p className="text-xs text-[#6B7280]">
                  Select the category that best matches the active emergency or hazardous incident.
                </p>
              </div>

              {/* Dropdown Selector */}
              <div ref={categoryRef} className="flex flex-col gap-4">
                <div className="flex flex-col gap-2 max-w-md">
                  <label className="text-xs font-bold text-[#374151]">Disaster Category</label>
                  <select
                    value={disasterType}
                    onChange={(e) => handleSelectDisasterType(e.target.value as CitizenDisasterType)}
                    className="w-full px-4 py-3 bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl text-sm font-bold text-[#111827] outline-none focus:ring-2 focus:ring-[#111827] transition-all cursor-pointer"
                  >
                    <option value="" disabled>Select a category...</option>
                    {DISASTER_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Quick Select Grid Cards */}
                <div className="flex flex-col gap-2 pt-2">
                  <span className="text-xs font-bold text-[#6B7280] uppercase tracking-wider">
                    Or Tap Category Card
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                    {DISASTER_TYPES.map((type) => {
                      const isSelected = disasterType === type;
                      return (
                        <button
                          key={type}
                          onClick={() => handleSelectDisasterType(type)}
                          className={`p-4 rounded-2xl border text-left font-bold text-xs transition-all flex flex-col justify-between h-20 cursor-pointer ${
                            isSelected
                              ? 'bg-[#111827] text-white border-[#111827] shadow-md scale-[1.02]'
                              : 'bg-[#F9FAFB] hover:bg-[#F3F4F6] text-[#374151] border-[#E5E7EB]'
                          }`}
                        >
                          <AlertTriangle
                            className={`w-4 h-4 ${isSelected ? 'text-[#FDE68A]' : 'text-[#6B7280]'}`}
                          />
                          <span>{type}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
                <ValidationMessage message={errors.category} />
              </div>

              {/* Step Navigation Bar */}
              <div className="flex items-center justify-end pt-4 border-t border-[#E5E7EB]">
                <button
                  onClick={() => handleNextStep(2)}
                  className="px-6 py-3 bg-[#111827] hover:bg-[#1F2937] text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow-md transition-all cursor-pointer"
                >
                  <span>Next: Capture Evidence</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 2: CAPTURE EVIDENCE */}
          {currentStep === 2 && (
            <motion.div
              key="step-2"
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 16 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col gap-6"
            >
              <div>
                <h3 className="text-base font-bold text-[#111827]">
                  Step 2: Capture & Upload Evidence
                </h3>
                <p className="text-xs text-[#6B7280]">
                  Attach field photos or videos to verify disaster severity and assist AI situational synthesis.
                </p>
              </div>

              {/* Action Buttons */}
              <div ref={photoRef} className="flex flex-col gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="px-5 py-3 bg-[#111827] hover:bg-[#1F2937] text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow-md transition-all cursor-pointer"
                  >
                    <Camera className="w-4 h-4" />
                    <span>Take Photo / Upload Device Media</span>
                  </button>

                  <button
                    onClick={() => handleSimulateAddMedia('photo')}
                    className="px-4 py-3 bg-[#F9FAFB] hover:bg-[#F3F4F6] border border-[#E5E7EB] text-[#374151] rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer"
                  >
                    <ImageIcon className="w-4 h-4 text-[#3B82F6]" />
                    <span>Simulate Add Photo</span>
                  </button>

                  <button
                    onClick={() => handleSimulateAddMedia('video')}
                    className="px-4 py-3 bg-[#F9FAFB] hover:bg-[#F3F4F6] border border-[#E5E7EB] text-[#374151] rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer"
                  >
                    <Video className="w-4 h-4 text-[#10B981]" />
                    <span>Simulate Add Video</span>
                  </button>
                </div>

                {/* Uploaded Media Preview Grid */}
                <div className="flex flex-col gap-3">
                  <span className="text-xs font-bold text-[#6B7280] uppercase tracking-wider">
                    Attached Media Files ({mediaList.length})
                  </span>

                  {mediaList.length > 0 ? (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                      {mediaList.map((m) => (
                        <div
                          key={m.id}
                          className="group relative bg-[#F9FAFB] border border-[#E5E7EB] rounded-2xl overflow-hidden shadow-2xs aspect-video flex flex-col justify-end p-3"
                        >
                          <img
                            src={m.url}
                            alt={m.name}
                            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                          <button
                            onClick={() => handleRemoveMedia(m.id)}
                            className="absolute top-2 right-2 w-7 h-7 rounded-lg bg-black/60 hover:bg-black text-white flex items-center justify-center transition-colors cursor-pointer z-10"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>

                          <div className="relative z-10 text-white flex items-center gap-1.5 text-xs font-bold truncate">
                            {m.type === 'photo' ? (
                              <ImageIcon className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" />
                            ) : (
                              <Video className="w-3.5 h-3.5 text-[#4ADE80] shrink-0" />
                            )}
                            <span className="truncate">{m.name}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-2xl p-8 text-center text-xs text-[#6B7280] italic">
                      No media attached yet. Tap buttons above to capture or attach visual proof.
                    </div>
                  )}
                </div>
                <ValidationMessage message={errors.photo} />
              </div>

              {/* Step Navigation Bar */}
              <div className="flex items-center justify-between pt-4 border-t border-[#E5E7EB]">
                <button
                  onClick={() => setCurrentStep(1)}
                  className="px-5 py-2.5 bg-[#F9FAFB] hover:bg-[#F3F4F6] border border-[#E5E7EB] text-[#374151] rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>

                <button
                  onClick={() => handleNextStep(3)}
                  className="px-6 py-3 bg-[#111827] hover:bg-[#1F2937] text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow-md transition-all cursor-pointer"
                >
                  <span>Next: Description</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 3: DESCRIPTION */}
          {currentStep === 3 && (
            <motion.div
              key="step-3"
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 16 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col gap-6"
            >
              <div>
                <h3 className="text-base font-bold text-[#111827]">
                  Step 3: Emergency Description & Details
                </h3>
                <p className="text-xs text-[#6B7280]">
                  Provide details about what is happening, immediate hazards, trapped individuals, or property damage.
                </p>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-[#374151]">Disaster Narrative</label>
                <textarea
                  ref={descriptionRef}
                  value={description}
                  onChange={(e) => {
                    const val = e.target.value;
                    setDescription(val);
                    if (val.trim().length >= 15 && errors.description) {
                      setErrors((prev) => ({ ...prev, description: undefined }));
                    }
                  }}
                  rows={5}
                  placeholder="Describe what is happening... (e.g. Rapidly rising floodwaters over the levee, two cars trapped on Main St near the bridge intersection...)"
                  className="w-full p-4 bg-[#F9FAFB] border border-[#E5E7EB] rounded-2xl text-xs font-medium text-[#111827] outline-none focus:ring-2 focus:ring-[#111827] transition-all min-h-[140px] resize-y"
                />
                <ValidationMessage message={errors.description} />
              </div>

              {/* Step Navigation Bar */}
              <div className="flex items-center justify-between pt-4 border-t border-[#E5E7EB]">
                <button
                  onClick={() => setCurrentStep(2)}
                  className="px-5 py-2.5 bg-[#F9FAFB] hover:bg-[#F3F4F6] border border-[#E5E7EB] text-[#374151] rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>

                <button
                  onClick={() => handleNextStep(4)}
                  className="px-6 py-3 bg-[#111827] hover:bg-[#1F2937] text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow-md transition-all cursor-pointer"
                >
                  <span>Next: Location</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 4: LOCATION */}
          {currentStep === 4 && (
            <motion.div
              key="step-4"
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 16 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col gap-6"
            >
              <div>
                <h3 className="text-base font-bold text-[#111827]">
                  Step 4: Location & Sector Coordinates
                </h3>
                <p className="text-xs text-[#6B7280]">
                  Verify your current GPS coordinates so dispatch teams can triangulate exact response routes.
                </p>
              </div>

              {/* Location Telemetry Card */}
              <div ref={locationRef} className="flex flex-col gap-2">
                <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-2xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center gap-2">
                      {coordinates ? (
                        <span className="px-3 py-1 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] text-[#10B981] text-xs font-bold flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
                          GPS Enabled
                        </span>
                      ) : (
                        <span className="px-3 py-1 rounded-full bg-[#FEF2F2] border border-[#FECACA] text-[#EF4444] text-xs font-bold flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-[#EF4444]" />
                          GPS Not Acquired
                        </span>
                      )}
                      <span className="text-xs font-mono font-bold text-[#6B7280]">
                        {coordinates ? 'Precision Satellite Lock' : 'Awaiting Satellite Telemetry'}
                      </span>
                    </div>

                    <div>
                      {coordinates ? (
                        <>
                          <div className="text-sm font-bold text-[#111827] flex items-center gap-1.5">
                            <MapPin className="w-4 h-4 text-[#EF4444]" />
                            Current Coordinates: {coordinates.lat.toFixed(4)}° N, {coordinates.lng.toFixed(4)}° W
                          </div>
                          <div className="text-xs font-medium text-[#4B5563] mt-0.5">
                            Current Region: <strong className="text-[#111827]">{region}</strong>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="text-sm font-bold text-[#6B7280] flex items-center gap-1.5">
                            <MapPin className="w-4 h-4 text-[#94A3B8]" />
                            No GPS Coordinates Acquired Yet
                          </div>
                          <div className="text-xs font-medium text-[#94A3B8] mt-0.5">
                            Tap the button on the right to acquire precision coordinates.
                          </div>
                        </>
                      )}
                    </div>
                  </div>

                  <button
                    onClick={handleUseCurrentLocation}
                    disabled={isLocating}
                    className="px-5 py-3 bg-[#111827] hover:bg-[#1F2937] disabled:bg-[#6B7280] text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow-md transition-all cursor-pointer shrink-0"
                  >
                    {isLocating ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Navigation className="w-4 h-4 text-[#38BDF8]" />
                    )}
                    <span>{isLocating ? 'Acquiring GPS...' : 'Use Current Location'}</span>
                  </button>
                </div>
                <ValidationMessage message={errors.location} />
              </div>

              {/* Step Navigation Bar */}
              <div className="flex items-center justify-between pt-4 border-t border-[#E5E7EB]">
                <button
                  onClick={() => setCurrentStep(3)}
                  className="px-5 py-2.5 bg-[#F9FAFB] hover:bg-[#F3F4F6] border border-[#E5E7EB] text-[#374151] rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>

                <button
                  onClick={() => handleNextStep(5)}
                  className="px-6 py-3 bg-[#111827] hover:bg-[#1F2937] text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow-md transition-all cursor-pointer"
                >
                  <span>Next: Review Submission</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 5: REVIEW SUBMISSION */}
          {currentStep === 5 && (
            <motion.div
              key="step-5"
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 16 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col gap-6"
            >
              <div>
                <h3 className="text-base font-bold text-[#111827]">
                  Step 5: Review Submission & Confirm
                </h3>
                <p className="text-xs text-[#6B7280]">
                  Please review your emergency report details below before final submission to rescue authorities.
                </p>
              </div>

              {/* Summary Card */}
              <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-2xl p-6 flex flex-col gap-4 text-xs">
                <div className="flex items-center justify-between pb-3 border-b border-[#E5E7EB]">
                  <div>
                    <span className="font-bold text-[#6B7280] block">Selected Disaster Type:</span>
                    <span className="text-sm font-extrabold text-[#EF4444] mt-0.5 flex items-center gap-1.5">
                      <AlertTriangle className="w-4 h-4" />
                      {disasterType || 'No Category Selected'}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="font-bold text-[#6B7280] block">Timestamp:</span>
                    <span className="font-mono text-[#111827] font-semibold mt-0.5 block flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#6B7280]" />
                      {new Date().toLocaleTimeString()} • {new Date().toLocaleDateString()}
                    </span>
                  </div>
                </div>

                <div>
                  <span className="font-bold text-[#6B7280] block mb-1">Emergency Narrative:</span>
                  <p className="bg-white p-3 rounded-xl border border-[#E5E7EB] font-medium text-[#111827]">
                    "{description.trim() || `Urgent citizen report filed for ${disasterType} near ${region}.`}"
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                  <div className="bg-white p-3 rounded-xl border border-[#E5E7EB]">
                    <span className="font-bold text-[#6B7280] block mb-0.5">Coordinates & Region:</span>
                    <span className="font-bold text-[#111827] block">
                      {coordinates ? `${coordinates.lat.toFixed(4)}° N, ${coordinates.lng.toFixed(4)}° W` : 'Coordinates Pending'}
                    </span>
                    <span className="text-[11px] text-[#4B5563] block">{region || 'No Region Identified'}</span>
                  </div>

                  <div className="bg-white p-3 rounded-xl border border-[#E5E7EB]">
                    <span className="font-bold text-[#6B7280] block mb-0.5">Attached Media Files:</span>
                    <span className="font-bold text-[#111827] block">
                      {mediaList.length} field evidence file(s) attached
                    </span>
                    <span className="text-[11px] text-[#4B5563] block truncate font-mono">
                      {mediaList.map((m) => m.name).join(', ')}
                    </span>
                  </div>
                </div>
              </div>

              {/* Step Navigation & Submit Action */}
              <div className="flex items-center justify-between pt-4 border-t border-[#E5E7EB]">
                <button
                  onClick={() => setCurrentStep(4)}
                  disabled={isSubmitting}
                  className="px-5 py-2.5 bg-[#F9FAFB] hover:bg-[#F3F4F6] border border-[#E5E7EB] text-[#374151] rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer disabled:opacity-50"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>

                <button
                  onClick={handleSubmitReport}
                  disabled={isSubmitting}
                  className="px-8 py-3.5 bg-[#EF4444] hover:bg-[#DC2626] text-white rounded-xl text-sm font-extrabold flex items-center gap-2.5 shadow-lg transition-all cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-5 h-5" />
                      <span>Submit Emergency Report</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </div>
  );
};
export default ReportEmergencyCard;
