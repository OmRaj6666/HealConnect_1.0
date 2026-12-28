import { useState, useEffect, useRef } from 'react';
import { auth } from '@lib/firebase';
import { RecaptchaVerifier, signInWithPhoneNumber, onAuthStateChanged, signOut } from "firebase/auth";
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/router';

export default function ProfessionalSignIn() {
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [confirmation, setConfirmation] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [step, setStep] = useState('phone');
  const [particles, setParticles] = useState([]);
  const [recaptchaReady, setRecaptchaReady] = useState(false);
  const [error, setError] = useState('');
  const [firebaseReady, setFirebaseReady] = useState(false);
  const [user, setUser] = useState(null);
  const [userName, setUserName] = useState('');
  
  const recaptchaVerifierRef = useRef(null);
  const router = useRouter();

  // Check if user is already logged in
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        console.log('✅ User is already logged in:', user);
        setUser(user);
        // Set a default name or get from user profile
        setUserName(user.displayName || `User ${user.phoneNumber}`);
      } else {
        console.log('❌ No user logged in');
        setUser(null);
        setUserName('');
      }
      setFirebaseReady(true);
    });

    return () => unsubscribe();
  }, []);

  // Initialize reCAPTCHA only when Firebase is ready and user is not logged in
  useEffect(() => {
    if (!firebaseReady || user) {
      console.log('⏳ Waiting for Firebase or user is already logged in...');
      return;
    }

    const initializeRecaptcha = async () => {
      try {
        console.log('🔄 Starting reCAPTCHA initialization...');
        
        if (recaptchaVerifierRef.current) {
          try {
            recaptchaVerifierRef.current.clear();
            console.log('✅ Cleared previous reCAPTCHA');
          } catch (e) {
            console.log('ℹ️ No previous reCAPTCHA to clear or already cleared');
          }
        }

        if (!auth) {
          throw new Error('Firebase Auth is not available');
        }

        console.log('🎯 Creating reCAPTCHA verifier...');
        
        recaptchaVerifierRef.current = new RecaptchaVerifier(
          auth,
          'recaptcha-container',
          {
            size: 'invisible',
            callback: (response) => {
              console.log('✅ reCAPTCHA solved automatically');
              setRecaptchaReady(true);
              setError('');
            },
            'expired-callback': () => {
              console.log('🔄 reCAPTCHA expired, resetting...');
              setRecaptchaReady(false);
              setTimeout(() => {
                initializeRecaptcha();
              }, 1000);
            }
          }
        );

        console.log('🎨 Rendering reCAPTCHA...');
        await recaptchaVerifierRef.current.render();
        console.log('✅ reCAPTCHA rendered successfully');
        setRecaptchaReady(true);
        setError('');

      } catch (error) {
        console.error('❌ reCAPTCHA initialization failed:', error);
        setRecaptchaReady(false);
        
        if (error.message.includes('appVerificationDisabledForTesting')) {
          setError('Firebase configuration error. Please check your Firebase project settings.');
        } else {
          setError(`Security setup failed: ${error.message}`);
        }
      }
    };

    initializeRecaptcha();

    return () => {
      if (recaptchaVerifierRef.current) {
        try {
          recaptchaVerifierRef.current.clear();
          recaptchaVerifierRef.current = null;
          console.log('🧹 reCAPTCHA cleaned up');
        } catch (e) {
          console.log('ℹ️ reCAPTCHA cleanup completed');
        }
      }
    };
  }, [firebaseReady, user]);

  // Particle background effect
  useEffect(() => {
    const generateParticles = () => {
      const newParticles = [];
      for (let i = 0; i < 20; i++) {
        newParticles.push({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: Math.random() * 3 + 1,
          duration: Math.random() * 15 + 10,
          delay: Math.random() * 3
        });
      }
      setParticles(newParticles);
    };
    generateParticles();
  }, []);

  const sendOTP = async () => {
    setError('');

    if (!phone.match(/^[6-9]\d{9}$/)) {
      setError('Please enter a valid 10-digit Indian phone number starting with 6-9');
      return;
    }

    if (!recaptchaReady || !recaptchaVerifierRef.current) {
      setError('Security verification is not ready. Please wait...');
      return;
    }

    if (!firebaseReady || !auth) {
      setError('Authentication service is not available. Please refresh the page.');
      return;
    }

    try {
      setIsLoading(true);
      const formattedPhone = '+91' + phone;

      console.log('📱 Attempting to send OTP to:', formattedPhone);
      
      const confirmationResult = await signInWithPhoneNumber(
        auth, 
        formattedPhone, 
        recaptchaVerifierRef.current
      );
      
      setConfirmation(confirmationResult);
      setStep('otp');
      setError('');
      console.log('✅ OTP sent successfully');
      
    } catch (error) {
      console.error('❌ OTP sending failed:', error);
      
      switch (error.code) {
        case 'auth/invalid-app-credential':
          setError('Server configuration issue. Please ensure Phone Auth is enabled in Firebase Console.');
          break;
        case 'auth/operation-not-allowed':
          setError('Phone authentication is not enabled. Please enable it in Firebase Console.');
          break;
        case 'auth/quota-exceeded':
          setError('SMS quota exceeded. Please try again later.');
          break;
        case 'auth/captcha-check-failed':
          setError('Security check failed. Please refresh and try again.');
          setRecaptchaReady(false);
          break;
        case 'auth/invalid-phone-number':
          setError('Invalid phone number format.');
          break;
        case 'auth/too-many-requests':
          setError('Too many attempts. Please try again later.');
          break;
        default:
          setError(`Failed to send OTP: ${error.message}`);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const verifyOTP = async () => {
    setError('');

    if (!otp.match(/^\d{6}$/)) {
      setError('Please enter a valid 6-digit OTP');
      return;
    }
    
    if (!confirmation) {
      setError('Session expired. Please request a new OTP.');
      setStep('phone');
      return;
    }
    
    try {
      setIsLoading(true);
      const result = await confirmation.confirm(otp);
      
      // Set user data after successful login
      setUser(result.user);
      setUserName(`User ${result.user.phoneNumber}`);
      
      setStep('success');
      setError('');
      
      // Redirect to dashboard after success
      setTimeout(() => {
        console.log('🔄 Redirecting to dashboard...');
        router.push('/dashboard'); // Change this to your desired route
      }, 2000);
      
    } catch (error) {
      console.error('❌ OTP verification failed:', error);
      
      switch (error.code) {
        case 'auth/invalid-verification-code':
          setError('Invalid OTP. Please check and try again.');
          break;
        case 'auth/code-expired':
          setError('OTP expired. Please request a new one.');
          setStep('phone');
          break;
        default:
          setError(`Verification failed: ${error.message}`);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setUser(null);
      setUserName('');
      setStep('phone');
      setPhone('');
      setOtp('');
      setConfirmation(null);
      console.log('✅ User logged out successfully');
    } catch (error) {
      console.error('❌ Logout failed:', error);
      setError('Logout failed. Please try again.');
    }
  };

  const goToHomePage = () => {
    router.push('/'); // Change this to your actual home page route
  };

  const goBackToLogin = () => {
    setUser(null);
    setUserName('');
    setStep('phone');
    setPhone('');
    setOtp('');
    setConfirmation(null);
  };

  const handlePhoneChange = (e) => {
    const value = e.target.value.replace(/\D/g, '');
    if (value.length <= 10) {
      setPhone(value);
      setError('');
    }
  };

  const handleOtpChange = (e) => {
    const value = e.target.value.replace(/\D/g, '');
    if (value.length <= 6) {
      setOtp(value);
      setError('');
    }
  };

  const resendOTP = async () => {
    setOtp('');
    await sendOTP();
  };

  const resetForm = () => {
    setPhone('');
    setOtp('');
    setConfirmation(null);
    setStep('phone');
    setIsLoading(false);
    setError('');
  };

  const refreshPage = () => {
    window.location.reload();
  };

  // If user is already logged in, show welcome message
  if (user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white/10 backdrop-blur-lg rounded-3xl border border-white/20 shadow-2xl p-8 max-w-md w-full"
        >
          {/* Header with Back Button */}
          <div className="flex items-center justify-between mb-6">
            <button
              onClick={goToHomePage}
              className="flex items-center text-blue-300 hover:text-white transition-colors duration-200"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to Home
            </button>
            
            <button
              onClick={handleLogout}
              className="flex items-center text-red-300 hover:text-red-100 transition-colors duration-200"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              Logout
            </button>
          </div>

          {/* User Welcome Content */}
          <div className="text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6"
            >
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </motion.div>
            
            <h1 className="text-2xl font-bold text-white mb-2">Welcome back!</h1>
            <p className="text-xl text-blue-100 mb-2 font-semibold">{userName}</p>
            <p className="text-gray-300 text-sm mb-8">
              You are successfully logged in with<br />
              <span className="text-white font-medium">{user.phoneNumber}</span>
            </p>
            
            <div className="space-y-4">
              <button
                onClick={() => router.push('/dashboard')}
                className="w-full bg-gradient-to-r from-green-600 to-blue-600 text-white py-3 rounded-xl font-semibold transition-all duration-200 hover:scale-105 flex items-center justify-center"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                Go to Dashboard
              </button>
              
              <button
                onClick={() => router.push('/profile')}
                className="w-full bg-white/10 border border-white/20 text-white py-3 rounded-xl font-semibold transition-all duration-200 hover:bg-white/20 flex items-center justify-center"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                View Profile
              </button>

              <button
                onClick={goBackToLogin}
                className="w-full bg-transparent border border-gray-500 text-gray-300 py-3 rounded-xl font-semibold transition-all duration-200 hover:bg-gray-500/20 hover:text-white flex items-center justify-center"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                Switch Account
              </button>
            </div>
          </div>

          {/* Security Footer */}
          <div className="border-t border-white/20 mt-8 pt-4">
            <div className="flex items-center justify-center space-x-2 text-xs text-gray-300">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
              </svg>
              <span>Secure Session • HIPAA Compliant</span>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  // Show login form if user is not logged in
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Particles */}
      <div className="absolute inset-0">
        {particles.map(particle => (
          <motion.div
            key={particle.id}
            className="absolute bg-blue-400 rounded-full opacity-20"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
            }}
            animate={{
              y: [0, -100, 0],
              x: [0, Math.random() * 30 - 15, 0],
              opacity: [0, 0.6, 0]
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              delay: particle.delay
            }}
          />
        ))}
      </div>

      {/* Main Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="relative w-full max-w-md"
      >
        <div className="bg-white/10 backdrop-blur-lg rounded-3xl border border-white/20 shadow-2xl overflow-hidden">
          {/* Header with Home Button */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 text-center relative">
            {/* Home Button */}
            <button
              onClick={goToHomePage}
              className="absolute left-4 top-4 text-blue-100 hover:text-white transition-colors duration-200"
              title="Back to Home"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
            </button>

            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4"
            >
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </motion.div>
            <h1 className="text-2xl font-bold text-white mb-2">HealConnect</h1>
            <p className="text-blue-100 text-sm">Secure Patient Authentication</p>
            
            {/* Status Indicators */}
            <div className="mt-2 space-y-1">
              {!firebaseReady && (
                <p className="text-yellow-200 text-xs">🔄 Initializing authentication...</p>
              )}
              {firebaseReady && !recaptchaReady && (
                <p className="text-yellow-200 text-xs">🔄 Preparing security...</p>
              )}
              {firebaseReady && recaptchaReady && (
                <p className="text-green-200 text-xs">✅ Ready to send OTP</p>
              )}
            </div>
          </div>

          <div className="p-6">
            {error && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mb-4 p-3 bg-red-500/20 border border-red-500/30 rounded-lg"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <svg className="w-4 h-4 text-red-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                    <span className="text-red-200 text-sm">{error}</span>
                  </div>
                  {(error.includes('refresh') || error.includes('Firebase configuration')) && (
                    <button
                      onClick={refreshPage}
                      className="text-red-300 hover:text-white text-xs underline ml-2"
                    >
                      Refresh
                    </button>
                  )}
                </div>
              </motion.div>
            )}

            <AnimatePresence mode="wait">
              {step === 'phone' && (
                <motion.div
                  key="phone"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <h2 className="text-xl font-semibold text-white mb-2">Enter Phone Number</h2>
                  <p className="text-gray-300 text-sm mb-4">We'll send a 6-digit verification code</p>

                  <div className="space-y-4">
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <span className="text-gray-700 font-bold">+91</span>
                      </div>
                      <input
                        type="text"
                        placeholder="10-digit phone number"
                        className="w-full pl-12 pr-4 py-3 bg-white border border-gray-300 rounded-xl text-gray-900 font-medium placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        value={phone}
                        onChange={handlePhoneChange}
                        maxLength={10}
                        disabled={isLoading || !recaptchaReady}
                      />
                    </div>

                    <button
                      onClick={sendOTP}
                      disabled={isLoading || phone.length !== 10 || !recaptchaReady || !firebaseReady}
                      className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-semibold disabled:opacity-50 transition-all duration-200 flex items-center justify-center"
                    >
                      {isLoading ? (
                        <>
                          <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          Sending...
                        </>
                      ) : !firebaseReady ? (
                        'Initializing...'
                      ) : !recaptchaReady ? (
                        'Preparing Security...'
                      ) : (
                        'Send Verification Code'
                      )}
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 'otp' && (
                <motion.div
                  key="otp"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <div className="text-center mb-6">
                    <h2 className="text-xl font-semibold text-white mb-2">Enter OTP</h2>
                    <p className="text-gray-300 text-sm">
                      Sent to <span className="text-white font-medium">+91 {phone}</span>
                    </p>
                    <button
                      onClick={resetForm}
                      className="text-blue-400 text-sm hover:text-blue-300 mt-1"
                    >
                      Change number
                    </button>
                  </div>

                  <div className="space-y-4">
                    <input
                      type="text"
                      placeholder="Enter 6-digit OTP"
                      className="w-full px-4 py-3 bg-white border border-gray-300 rounded-xl text-gray-900 text-center text-xl font-mono font-bold placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500"
                      value={otp}
                      onChange={handleOtpChange}
                      maxLength={6}
                      style={{ letterSpacing: '6px' }}
                    />

                    <div className="flex space-x-3">
                      <button
                        onClick={verifyOTP}
                        disabled={isLoading || otp.length !== 6}
                        className="flex-1 bg-gradient-to-r from-green-600 to-blue-600 text-white py-3 rounded-xl font-semibold disabled:opacity-50 transition-all duration-200"
                      >
                        {isLoading ? 'Verifying...' : 'Verify OTP'}
                      </button>
                      <button
                        onClick={resendOTP}
                        disabled={isLoading}
                        className="px-4 bg-white/10 border border-white/20 text-white rounded-xl hover:bg-white/20 transition-all duration-200"
                        title="Resend OTP"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 'success' && (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center"
                >
                  <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h2 className="text-2xl font-bold text-white mb-2">Authentication Successful!</h2>
                  <p className="text-gray-300 mb-6">Welcome to HealConnect! Redirecting to your dashboard...</p>
                  <div className="w-full bg-white/20 rounded-full h-2 mb-2">
                    <motion.div 
                      className="bg-green-500 h-2 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 2 }}
                    />
                  </div>
                  <p className="text-gray-400 text-sm">Please wait while we redirect you...</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="border-t border-white/20 p-4 bg-white/5">
            <div className="flex items-center justify-center space-x-2 text-xs text-gray-300">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
              </svg>
              <span>Secure Authentication • HIPAA Compliant</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* reCAPTCHA Container */}
      <div 
        id="recaptcha-container" 
        style={{ 
          position: 'absolute', 
          bottom: 10, 
          left: 10, 
          opacity: 0.01,
          height: 1,
          width: 1
        }}
      ></div>
    </div>
  );
}