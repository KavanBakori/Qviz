import React, { useState } from 'react';
import { Eye, EyeOff, Check, X, Zap } from 'lucide-react';
import {useNavigate} from 'react-router-dom';

// Move InputField component OUTSIDE of SignupPage
const InputField = ({ name, label, type = 'text', placeholder, formData, handleChange, handleBlur, touched, errors }) => (
  <div className="relative">
    <label className="block text-sm font-medium text-gray-300 mb-2">{label}</label>
    <input
      type={type}
      name={name}
      value={formData[name]}
      onChange={handleChange}
      onBlur={handleBlur}
      placeholder={placeholder}
      className={`w-full bg-[#2a2a2a]/50 border ${touched[name] ? (errors[name] ? 'border-red-500' : 'border-emerald-500') : 'border-gray-700'
        } rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 ${errors[name] ? 'focus:ring-red-500' : 'focus:ring-emerald-500'
        } transition-all`}
    />
    {touched[name] && (
      <div className="absolute right-3 top-11">
        {errors[name] ? (
          <X className="w-5 h-5 text-red-500" />
        ) : (
          <Check className="w-5 h-5 text-emerald-500" />
        )}
      </div>
    )}
    {touched[name] && errors[name] && (
      <p className="text-red-400 text-xs mt-1">{errors[name]}</p>
    )}
  </div>
);

const SignupPage = () => {
  
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    WRONo: '',
    currentLevel: 'Foundation',
    mobileNo: '',
    examPeriod: '',
    birthDate: '',
    city: '',
    state: '',
    gender: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isSignedUp, setIsSignedUp] = useState(false);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const validateField = (name, value) => {
    switch (name) {
      case 'name':
        return value.length < 2 ? 'Name must be at least 2 characters' : '';
      case 'WRONo':
        return !/^[A-Z0-9]{6,12}$/.test(value) ? 'WRO No: 6-12 uppercase letters/numbers' : '';
      case 'mobileNo':
        return !/^[6-9]\d{9}$/.test(value) ? 'Invalid Indian mobile number' : '';
      case 'examPeriod':
        return !/^(Jan|May|Sep)\s*-\s*30(th)?$/i.test(value) ? 'Format: Jan-30th, May-30th, or Sep-30th' : '';
      case 'birthDate':
        const date = new Date(value);
        const today = new Date();
        return !value || date > today ? 'Please enter a valid birth date' : '';
      case 'city':
        return value.length < 2 ? 'City name required' : '';
      case 'state':
        return value.length < 2 ? 'State name required' : '';
      case 'gender':
        return !value ? 'Please select gender' : '';
      default:
        return '';
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (touched[name]) {
      setErrors(prev => ({ ...prev, [name]: validateField(name, value) }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    setErrors(prev => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handleSubmit = () => {
    const newErrors = {};
    Object.keys(formData).forEach(key => {
      const error = validateField(key, formData[key]);
      if (error) newErrors[key] = error;
    });

    if (Object.keys(newErrors).length === 0) {
      setIsSignedUp(true);
    } else {
      setErrors(newErrors);
      setTouched(Object.keys(formData).reduce((acc, key) => ({ ...acc, [key]: true }), {}));
    }
  };

  if (isSignedUp) {
    return (
      <div className="min-h-screen bg-[#1a1a1a]">
        <div className="absolute inset-0 opacity-50"></div>
        <div className="relative z-10 flex items-center justify-center min-h-screen p-4">
          <div className="bg-[#242424]/90 backdrop-blur-xl rounded-3xl p-8 max-w-md w-full text-center border border-gray-800 shadow-2xl">
            <div className="w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="w-12 h-12 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-white mb-4">Welcome to Matiks!</h2>
            <p className="text-gray-300 mb-6">Your account has been created successfully.</p>
            <div className="bg-[#2a2a2a]/50 rounded-lg p-4 mb-6">
              <p className="text-sm text-gray-400">Signed up as:</p>
              <p className="text-xl font-bold text-white">{formData.name}</p>
              <p className="text-sm text-gray-400 mt-2">Level: {formData.currentLevel}</p>
            </div>
            <button className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 rounded-lg transition-all transform hover:scale-105">
              Start Playing
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#1a1a1a] relative overflow-hidden">
      <div className="absolute inset-0 backdrop-blur-md">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-20 w-32 h-32 bg-emerald-400 rounded-full blur-3xl"></div>
          <div className="absolute top-40 right-40 w-40 h-40 bg-teal-400 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-1/3 w-36 h-36 bg-emerald-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-40 right-20 w-32 h-32 bg-green-400 rounded-full blur-3xl"></div>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-center min-h-screen p-4">
        <div className="bg-[#242424]/95 backdrop-blur-xl rounded-3xl p-8 max-w-2xl w-full border border-gray-800 shadow-2xl">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <div className="bg-emerald-500 p-3 rounded-2xl">
                <Zap className="w-8 h-8 text-white" />
              </div>
            </div>
            <h1 className="text-4xl font-bold text-white mb-2">Join Matiks</h1>
            <p className="text-gray-400">Create your account to start competing</p>
          </div>

          <div className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <InputField 
                name="name" 
                label="Name" 
                placeholder="Enter your full name" 
                formData={formData}
                handleChange={handleChange}
                handleBlur={handleBlur}
                touched={touched}
                errors={errors}
              />
              <InputField 
                name="WRONo" 
                label="WRO No" 
                placeholder="e.g., ABC123XY" 
                formData={formData}
                handleChange={handleChange}
                handleBlur={handleBlur}
                touched={touched}
                errors={errors}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Current Level</label>
                <select
                  name="currentLevel"
                  value={formData.currentLevel}
                  onChange={handleChange}
                  className="w-full bg-[#2a2a2a]/50 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                >
                  <option value="Foundation">Foundation</option>
                  <option disabled style={{ backgroundColor: "#111", color: "#4ade80", fontWeight: "600" }}>
                    ── Intermediate ──
                  </option>
                  <option value="Intermediate-A1" style={{ backgroundColor: "#1a1a1a", color: "white" }}>
                    Intermediate – G1
                  </option>
                  <option value="Intermediate-A2" style={{ backgroundColor: "#1a1a1a", color: "white" }}>
                    Intermediate – G2
                  </option>
                  <option value="Intermediate-A1&A2" style={{ backgroundColor: "#1a1a1a", color: "white" }}>
                    Intermediate – (G1 + G2)
                  </option>
                  <option disabled style={{ backgroundColor: "#111", color: "#4ade80", fontWeight: "600" }}>
                    ── Final ──
                  </option>
                  <option value="Final-A1" style={{ backgroundColor: "#1a1a1a", color: "white" }}>
                    Final – G1
                  </option>
                  <option value="Final-A2" style={{ backgroundColor: "#1a1a1a", color: "white" }}>
                    Final – G2
                  </option>
                  <option value="Final-A1&A2" style={{ backgroundColor: "#1a1a1a", color: "white" }}>
                    Final – (G1 + G2)
                  </option>
                </select>
              </div>
              <InputField 
                name="mobileNo" 
                label="Mobile No" 
                type="tel" 
                maxLength="10"
                placeholder="10-digit number" 
                formData={formData}
                handleChange={handleChange}
                handleBlur={handleBlur}
                touched={touched}
                errors={errors}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <InputField 
                name="examPeriod" 
                label="Exam Period" 
                type="date" 
                formData={formData}
                handleChange={handleChange}
                handleBlur={handleBlur}
                touched={touched}
                errors={errors}
              />
              <InputField 
                name="birthDate" 
                label="Birth Date" 
                type="date" 
                formData={formData}
                handleChange={handleChange}
                handleBlur={handleBlur}
                touched={touched}
                errors={errors}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <InputField 
                name="city" 
                label="City" 
                placeholder="Enter your city" 
                formData={formData}
                handleChange={handleChange}
                handleBlur={handleBlur}
                touched={touched}
                errors={errors}
              />
              <InputField 
                name="state" 
                label="State" 
                placeholder="Enter your state" 
                formData={formData}
                handleChange={handleChange}
                handleBlur={handleBlur}
                touched={touched}
                errors={errors}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Gender</label>
              <div className="flex gap-4">
                {['Male', 'Female'].map((option) => (
                  <label key={option} className="flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="gender"
                      value={option}
                      checked={formData.gender === option}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className="w-4 h-4 text-emerald-600 bg-[#2a2a2a] border-gray-600 focus:ring-2 focus:ring-emerald-500"
                    />
                    <span className="ml-2 text-gray-300">{option}</span>
                  </label>
                ))}
              </div>
              {touched.gender && errors.gender && (
                <p className="text-red-400 text-xs mt-1">{errors.gender}</p>
              )}
            </div>

            <button
              onClick={() => {navigate('/home')}}
              className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-4 rounded-lg transition-all transform hover:scale-105 shadow-lg mt-6"
            >
              Create Account & Start Playing
            </button>
          </div>

          <p className="text-center text-gray-400 text-sm mt-6">
            Already have an account?{' '}
            <a href="#" className="text-emerald-400 hover:text-emerald-300 font-medium">
              Sign In
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;