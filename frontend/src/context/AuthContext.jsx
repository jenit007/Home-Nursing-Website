import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('demoUserLoggedIn');
    try {
      if (stored) {
        const parsedUser = JSON.parse(stored);
        // Sync with homeNursingUserProfile if it matches
        const storedProfile = localStorage.getItem('homeNursingUserProfile');
        if (storedProfile) {
          try {
            const parsedProfile = JSON.parse(storedProfile);
            if (parsedProfile.email === parsedUser.email || parsedProfile.mobile === parsedUser.mobile) {
              return parsedProfile;
            }
          } catch {}
        }
        return parsedUser;
      }
      return null;
    } catch {
      return stored ? { name: 'Demo User', email: stored } : null;
    }
  });

  const [admin, setAdmin] = useState(() => {
    const stored = localStorage.getItem('demoAdminLoggedIn');
    try {
      return stored ? JSON.parse(stored) : null;
    } catch {
      return stored ? { email: 'admin@homenursing.local' } : null;
    }
  });

  const registerUser = (userData) => {
    // Save registered user details in localStorage to retrieve later
    localStorage.setItem('registeredDemoUser', JSON.stringify(userData));
  };

  const loginUser = (emailOrMobile) => {
    // Check if there's a registered user matching
    let userData = {
      name: 'Demo User',
      email: emailOrMobile.includes('@') ? emailOrMobile : 'user@example.com',
      mobile: !emailOrMobile.includes('@') ? emailOrMobile : '+973 3900 0000',
      nationality: 'Bahraini',
      language: 'English',
      address: 'Flat 12, Building 34, Road 56',
      area: 'Manama / Capital Governorate',
      emergencyContact: '999'
    };

    // First check if there is an edited profile in localStorage
    const storedProfile = localStorage.getItem('homeNursingUserProfile');
    if (storedProfile) {
      try {
        const parsedProfile = JSON.parse(storedProfile);
        if (parsedProfile.email === emailOrMobile || parsedProfile.mobile === emailOrMobile) {
          userData = parsedProfile;
        }
      } catch {}
    } else {
      const registeredStr = localStorage.getItem('registeredDemoUser');
      if (registeredStr) {
        try {
          const registered = JSON.parse(registeredStr);
          if (registered.email === emailOrMobile || registered.mobile === emailOrMobile) {
            userData = registered;
          }
        } catch (e) {
          console.error("Error reading registered user data", e);
        }
      }
    }

    localStorage.setItem('demoUserLoggedIn', JSON.stringify(userData));
    // Also ensure homeNursingUserProfile is set
    localStorage.setItem('homeNursingUserProfile', JSON.stringify(userData));
    setUser(userData);
  };

  const updateUser = (newUserData) => {
    localStorage.setItem('demoUserLoggedIn', JSON.stringify(newUserData));
    localStorage.setItem('homeNursingUserProfile', JSON.stringify(newUserData));
    setUser(newUserData);
  };

  const logoutUser = () => {
    localStorage.removeItem('demoUserLoggedIn');
    setUser(null);
  };

  const loginAdmin = () => {
    const adminData = {
      email: 'admin@homenursing.local',
      role: 'Administrator'
    };
    localStorage.setItem('demoAdminLoggedIn', JSON.stringify(adminData));
    setAdmin(adminData);
  };

  const logoutAdmin = () => {
    localStorage.removeItem('demoAdminLoggedIn');
    setAdmin(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        admin,
        registerUser,
        loginUser,
        logoutUser,
        loginAdmin,
        logoutAdmin,
        updateUser
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
