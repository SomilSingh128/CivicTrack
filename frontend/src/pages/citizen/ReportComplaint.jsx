import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, ChevronLeft, ChevronRight, Upload, X, ImagePlus } from 'lucide-react';
import CitizenLayout from '../../components/citizen/CitizenLayout.jsx';
import LocationPicker from '../../components/citizen/LocationPicker.jsx';
import { CATEGORIES, PRIORITY_LIST } from '../../utils/constants.js';
import { useToast } from '../../context/ToastContext.jsx';
import api from '../../api/axios.js';

const STEPS = ['Category', 'Details', 'Photos', 'Location', 'Review'];
const MAX_IMAGES = 5;
const MAX_SIZE = 5 * 1024 * 1024;
const ALLOWED_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];

const ReportComplaint = () => {
  const [step, setStep] = useState(0);
  const [category, setCategory] = useState(null);
  const [form, setForm] = useState({ title: '', description: '', subCategory: '', priority: 'Medium', address: '' });
  const [images, setImages] = useState([]); // { file, preview }
  const [location, setLocation] = useState({ lat: null, lng: null });
  const [submitting, setSubmitting] = useState(false);
  const [fileError, setFileError] = useState('');
  const fileInputRef = useRef(null);
  const { showToast } = useToast();
  const navigate = useNavigate();

  const canProceed = () => {
    if (step === 0) return Boolean(category);
    if (step === 1) return form.title.trim() && form.description.trim() && form.address.trim();
    return true;
  };

  const next = () => setStep((s) => Math.min(s + 1, STEPS.length - 1));
  const back = () => setStep((s) => Math.max(s - 1, 0));

  const handleFiles = (fileList) => {
    setFileError('');
    const files = Array.from(fileList);
    if (images.length + files.length > MAX_IMAGES) {
      setFileError(`You can upload a maximum of ${MAX_IMAGES} images.`);
      return;
    }
    const valid = [];
    for (const file of files) {
      if (!ALLOWED_TYPES.includes(file.type)) {
        setFileError('Only JPG, PNG and WEBP images are allowed.');
        continue;
      }
      if (file.size > MAX_SIZE) {
        setFileError('Each image must be smaller than 5MB.');
        continue;
      }
      valid.push({ file, preview: URL.createObjectURL(file) });
    }
    setImages((prev) => [...prev, ...valid]);
  };

  const removeImage = (index) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      const payload = new FormData();
      payload.append('category', category.name);
      payload.append('subCategory', form.subCategory);
      payload.append('title', form.title);
      payload.append('description', form.description);
      payload.append('address', form.address);
      payload.append('priority', form.priority);
      if (location.lat) payload.append('latitude', location.lat);
      if (location.lng) payload.append('longitude', location.lng);
      images.forEach((img) => payload.append('images', img.file));

      const { data } = await api.post('/complaints', payload, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      showToast('Complaint submitted successfully!', 'success');
      navigate(`/complaint-success/${data.complaint.complaintId}`);
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to submit complaint.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <CitizenLayout>
      <div className="mx-auto max-w-3xl">
        <h1 className="text-2xl font-bold text-civic-900">Report a New Issue</h1>
        <p className="mt-1 text-sm text-civic-500">Follow the steps below to submit your complaint.</p>

        {/* Stepper */}
        <div className="mt-6 flex items-center">
          {STEPS.map((label, i) => (
            <div key={label} className="flex flex-1 items-center last:flex-none">
              <div className="flex flex-col items-center">
                <div
                  className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition ${
                    i < step ? 'bg-signal-500 text-white' : i === step ? 'bg-civic-700 text-white ring-4 ring-civic-100' : 'bg-civic-100 text-civic-400'
                  }`}
                >
                  {i < step ? <Check size={14} /> : i + 1}
                </div>
                <span className={`mt-1.5 hidden text-[11px] font-medium sm:block ${i === step ? 'text-civic-800' : 'text-civic-400'}`}>{label}</span>
              </div>
              {i < STEPS.length - 1 && <div className={`mx-2 h-0.5 flex-1 ${i < step ? 'bg-signal-500' : 'bg-civic-100'}`} />}
            </div>
          ))}
        </div>

        <div className="card mt-8">
          {/* Step 0: Category */}
          {step === 0 && (
            <div>
              <h2 className="text-base font-semibold text-civic-900">Choose a category</h2>
              <p className="mt-1 text-sm text-civic-500">Select the type of issue you want to report.</p>
              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {CATEGORIES.map((cat) => (
                  <button
                    type="button"
                    key={cat.name}
                    onClick={() => setCategory(cat)}
                    className={`flex flex-col items-start gap-2 rounded-2xl border-2 p-4 text-left transition ${
                      category?.name === cat.name ? 'border-signal-500 bg-signal-50' : 'border-civic-100 hover:border-civic-300'
                    }`}
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl" style={{ backgroundColor: `${cat.color}1a`, color: cat.color }}>
                      <cat.icon size={18} />
                    </span>
                    <span className="text-sm font-semibold text-civic-900">{cat.name}</span>
                    <span className="text-xs text-civic-400">{cat.description}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 1: Details */}
          {step === 1 && (
            <div className="space-y-4">
              <h2 className="text-base font-semibold text-civic-900">Complaint details</h2>
              <div>
                <label className="label-text" htmlFor="title">Complaint title</label>
                <input
                  id="title"
                  className="input-field"
                  placeholder="e.g. Large pothole near bus stop"
                  value={form.title}
                  onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                />
              </div>
              <div>
                <label className="label-text" htmlFor="description">Detailed description</label>
                <textarea
                  id="description"
                  rows={4}
                  className="input-field resize-none"
                  placeholder="Describe the issue in detail — when you noticed it, how it's affecting the area, etc."
                  value={form.description}
                  onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                />
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="label-text" htmlFor="subCategory">Sub-category (optional)</label>
                  <input
                    id="subCategory"
                    className="input-field"
                    placeholder="e.g. Main road"
                    value={form.subCategory}
                    onChange={(e) => setForm((f) => ({ ...f, subCategory: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="label-text" htmlFor="priority">Priority</label>
                  <select
                    id="priority"
                    className="input-field"
                    value={form.priority}
                    onChange={(e) => setForm((f) => ({ ...f, priority: e.target.value }))}
                  >
                    {PRIORITY_LIST.map((p) => (
                      <option key={p} value={p}>{p}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="label-text" htmlFor="address">Address</label>
                <textarea
                  id="address"
                  rows={2}
                  className="input-field resize-none"
                  placeholder="Street, landmark, ward"
                  value={form.address}
                  onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))}
                />
              </div>
              <p className="text-xs text-civic-400">
                Note: priority is reviewed by municipal staff during verification and may be adjusted based on severity.
              </p>
            </div>
          )}

          {/* Step 2: Photos */}
          {step === 2 && (
            <div>
              <h2 className="text-base font-semibold text-civic-900">Upload photos</h2>
              <p className="mt-1 text-sm text-civic-500">Add up to {MAX_IMAGES} photos of the issue (JPG, PNG, WEBP — max 5MB each).</p>

              <div
                className="mt-4 flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-civic-200 bg-civic-50 px-6 py-10 text-center transition hover:border-signal-400"
                onClick={() => fileInputRef.current?.click()}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => { e.preventDefault(); handleFiles(e.dataTransfer.files); }}
              >
                <Upload className="text-civic-400" size={26} />
                <p className="mt-2 text-sm font-medium text-civic-700">Click to upload or drag and drop</p>
                <p className="text-xs text-civic-400">{images.length}/{MAX_IMAGES} photos added</p>
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  accept="image/jpeg,image/png,image/webp"
                  className="hidden"
                  onChange={(e) => handleFiles(e.target.files)}
                />
              </div>

              {fileError && <p className="mt-2 text-xs text-coral-500">{fileError}</p>}

              {images.length > 0 && (
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {images.map((img, i) => (
                    <div key={i} className="group relative overflow-hidden rounded-xl border border-civic-100">
                      <img src={img.preview} alt={`Upload preview ${i + 1}`} className="h-28 w-full object-cover" />
                      <button
                        type="button"
                        onClick={() => removeImage(i)}
                        aria-label="Remove image"
                        className="absolute right-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-civic-900/70 text-white opacity-0 transition group-hover:opacity-100"
                      >
                        <X size={13} />
                      </button>
                    </div>
                  ))}
                  {images.length < MAX_IMAGES && (
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="flex h-28 items-center justify-center rounded-xl border border-dashed border-civic-200 text-civic-400 hover:border-signal-400 hover:text-signal-600"
                    >
                      <ImagePlus size={20} />
                    </button>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Step 3: Location */}
          {step === 3 && (
            <div>
              <h2 className="text-base font-semibold text-civic-900">Pin the location</h2>
              <p className="mt-1 text-sm text-civic-500">Use your current location or select the spot manually on the map.</p>
              <div className="mt-4">
                <LocationPicker value={location} onChange={setLocation} />
              </div>
            </div>
          )}

          {/* Step 4: Review */}
          {step === 4 && (
            <div>
              <h2 className="text-base font-semibold text-civic-900">Review &amp; submit</h2>
              <div className="mt-4 space-y-4 text-sm">
                <div className="flex items-center gap-3 rounded-xl bg-civic-50 p-3">
                  {category && (
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg" style={{ backgroundColor: `${category.color}1a`, color: category.color }}>
                      <category.icon size={18} />
                    </span>
                  )}
                  <div>
                    <p className="font-semibold text-civic-900">{category?.name}</p>
                    <p className="text-xs text-civic-400">{form.subCategory || 'No sub-category'}</p>
                  </div>
                </div>
                <div>
                  <p className="font-semibold text-civic-800">{form.title}</p>
                  <p className="mt-1 text-civic-500">{form.description}</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-civic-400">Priority</p>
                    <p className="font-medium text-civic-700">{form.priority}</p>
                  </div>
                  <div>
                    <p className="text-xs text-civic-400">Photos attached</p>
                    <p className="font-medium text-civic-700">{images.length}</p>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-civic-400">Address</p>
                  <p className="font-medium text-civic-700">{form.address}</p>
                </div>
                <div>
                  <p className="text-xs text-civic-400">Location pin</p>
                  <p className="font-medium text-civic-700">
                    {location.lat ? `${location.lat.toFixed(5)}, ${location.lng.toFixed(5)}` : 'Not set (optional)'}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="mt-6 flex items-center justify-between">
          <button type="button" onClick={back} disabled={step === 0} className="btn-secondary disabled:opacity-40">
            <ChevronLeft size={16} /> Back
          </button>

          {step < STEPS.length - 1 ? (
            <button type="button" onClick={next} disabled={!canProceed()} className="btn-primary">
              Next <ChevronRight size={16} />
            </button>
          ) : (
            <button type="button" onClick={handleSubmit} disabled={submitting} className="btn-accent">
              {submitting ? 'Submitting...' : 'Submit Complaint'} <Check size={16} />
            </button>
          )}
        </div>
      </div>
    </CitizenLayout>
  );
};

export default ReportComplaint;
