import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/router';
import { auth } from '@lib/firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const router = useRouter();
  const unsubscribeRef = useRef(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUser(user);
      } else {
        router.push('/professional-signin');
      }
      setLoading(false);
    });

    unsubscribeRef.current = unsubscribe;

    return () => {
      unsubscribe();
      unsubscribeRef.current = null;
    };
  }, [router]);

  const handleLogout = async () => {
    try {
      // Unsubscribe to prevent the auth listener from redirecting to sign-in
      unsubscribeRef.current?.();

      await signOut(auth);
      // Use replace so the history doesn't keep the protected page
      router.replace('/');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center"
        >
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white text-lg">Loading Dashboard...</p>
        </motion.div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  // Color mapping for consistent styling
  const colorClasses = {
    blue: {
      bg: 'bg-blue-500/20',
      icon: 'bg-blue-500',
      text: 'text-blue-400'
    },
    green: {
      bg: 'bg-green-500/20',
      icon: 'bg-green-500',
      text: 'text-green-400'
    },
    yellow: {
      bg: 'bg-yellow-500/20',
      icon: 'bg-yellow-500',
      text: 'text-yellow-400'
    },
    purple: {
      bg: 'bg-purple-500/20',
      icon: 'bg-purple-500',
      text: 'text-purple-400'
    }
  };

  const stats = [
    { title: 'Today\'s Appointments', value: '12', change: '+2', color: 'blue' },
    { title: 'Active Patients', value: '156', change: '+8', color: 'green' },
    { title: 'Pending Reports', value: '5', change: '-1', color: 'yellow' },
    { title: 'Messages', value: '3', change: '+3', color: 'purple' }
  ];

  const activities = [
    { time: '2 min ago', action: 'New appointment booked', patient: 'John Smith', type: 'appointment' },
    { time: '1 hour ago', action: 'Lab results received', patient: 'Sarah Johnson', type: 'report' },
    { time: '3 hours ago', action: 'Prescription renewed', patient: 'Mike Davis', type: 'prescription' },
    { time: '5 hours ago', action: 'Follow-up scheduled', patient: 'Emily Wilson', type: 'appointment' }
  ];

  const quickActions = [
    { icon: '📅', label: 'Schedule Appointment' },
    { icon: '👨‍⚕️', label: 'Add New Patient' },
    { icon: '📊', label: 'Generate Report' },
    { icon: '💊', label: 'Write Prescription' },
    { icon: '💬', label: 'Send Message' }
  ];

  const appointments = [
    { time: '10:00 AM', patient: 'Robert Brown', type: 'Consultation' },
    { time: '11:30 AM', patient: 'Lisa Anderson', type: 'Follow-up' },
    { time: '2:15 PM', patient: 'David Miller', type: 'Check-up' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Header */}
        <header className="bg-white/10 backdrop-blur-lg border-b border-white/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg">H</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">HealConnect</h1>
              <p className="text-blue-200 text-sm">Professional Dashboard</p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="text-right">
              <p className="text-white font-medium">
            {user.displayName || `User ${user.phoneNumber}`}
              </p>
              <p className="text-blue-200 text-sm">{user.phoneNumber}</p>
            </div>
            <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm">
            {(user.displayName || user.phoneNumber).charAt(0).toUpperCase()}
              </span>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              title="Logout and return to home"
              className="bg-red-500/20 hover:bg-red-500/30 text-white px-4 py-2 rounded-lg transition-all duration-200 flex items-center space-x-2 border border-red-500/30"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              <span className="font-medium">Logout</span>
            </button>
          </div>
            </div>
          </div>
        </header>

        {/* Navigation */}
      <nav className="bg-white/5 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            {['overview', 'patients', 'appointments', 'reports', 'settings'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-all duration-200 ${
                  activeTab === tab
                    ? 'border-blue-500 text-blue-400'
                    : 'border-transparent text-gray-300 hover:text-white'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 p-6 mb-8"
        >
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">
                Welcome back, {user.displayName || 'Doctor'}!
              </h2>
              <p className="text-blue-200 font-medium">
                Here's what's happening with your practice today.
              </p>
            </div>
            <div className="text-right">
              <p className="text-gray-300 text-sm font-medium">Last login</p>
              <p className="text-white font-semibold">
                {new Date().toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const colorClass = colorClasses[stat.color];
            return (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/10 backdrop-blur-lg rounded-xl border border-white/20 p-6"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-300 text-sm font-medium">{stat.title}</p>
                    <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
                  </div>
                  <div className={`w-12 h-12 ${colorClass.bg} rounded-lg flex items-center justify-center`}>
                    <div className={`w-6 h-6 ${colorClass.icon} rounded-full`}></div>
                  </div>
                </div>
                <p className={`${colorClass.text} text-sm mt-2 font-medium`}>
                  {stat.change} from yesterday
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Main Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Activity */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2 bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 p-6"
          >
            <h3 className="text-lg font-semibold text-white mb-4">Recent Activity</h3>
            <div className="space-y-4">
              {activities.map((activity, index) => (
                <div key={index} className="flex items-center space-x-4 p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-all duration-200">
                  <div className={`w-2 h-2 rounded-full ${
                    activity.type === 'appointment' ? 'bg-blue-500' :
                    activity.type === 'report' ? 'bg-green-500' :
                    'bg-purple-500'
                  }`}></div>
                  <div className="flex-1">
                    <p className="text-white font-medium">{activity.action}</p>
                    <p className="text-gray-300 text-sm font-medium">{activity.patient}</p>
                  </div>
                  <span className="text-gray-400 text-sm font-medium">{activity.time}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 p-6"
          >
            <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
            <div className="space-y-3">
              {quickActions.map((action, index) => (
                <button
                  key={action.label}
                  className="w-full flex items-center space-x-3 p-3 bg-white/5 hover:bg-white/10 rounded-lg transition-all duration-200 group border border-white/10 hover:border-white/20"
                >
                  <span className="text-2xl">{action.icon}</span>
                  <span className="text-white font-medium group-hover:text-blue-300 transition-colors duration-200">
                    {action.label}
                  </span>
                </button>
              ))}
            </div>

            {/* Upcoming Appointments */}
            <div className="mt-8">
              <h4 className="text-md font-semibold text-white mb-3">Upcoming Appointments</h4>
              <div className="space-y-3">
                {appointments.map((appointment, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-all duration-200 border border-white/10">
                    <div>
                      <p className="text-white font-medium">{appointment.time}</p>
                      <p className="text-gray-300 text-sm font-medium">{appointment.patient}</p>
                    </div>
                    <span className="text-blue-400 text-sm font-medium bg-blue-500/20 px-2 py-1 rounded">
                      {appointment.type}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-white/5 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="flex items-center space-x-4">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">H</span>
              </div>
              <p className="text-gray-300 text-sm font-medium">
                © 2024 HealConnect. All rights reserved.
              </p>
            </div>
            <div className="flex items-center space-x-6 text-sm text-gray-300 font-medium">
              <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-xs">
                HIPAA Compliant
              </span>
              <span className="bg-blue-500/20 text-blue-400 px-3 py-1 rounded-full text-xs">
                Secure & Encrypted
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}