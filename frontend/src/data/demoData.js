/**
 * Optional demo-data initializer.
 * Creates 3 sample requests ONLY if 'homeNursingRequests' does not already exist in localStorage.
 * Ensures the initializer does NOT overwrite real user-created requests.
 */
export const initializeDemoData = () => {
  const existing = localStorage.getItem('homeNursingRequests');
  if (!existing) {
    const demoRequests = [
      {
        requestId: 'HC-10245',
        userEmail: 'user@example.com',
        userName: 'Demo User',
        selectedService: 'Elder Care',
        patientInfo: {
          fullName: 'John',
          age: '72',
          gender: 'Male',
          mobile: '+973 3900 1111',
          email: 'john@example.com',
          nationality: 'Bahraini',
          relationship: 'Parent',
          houseNumber: '12',
          street: '34',
          area: 'Manama',
          governorate: 'Capital Governorate',
          landmark: 'Near Manama Souq',
          googleMapsUrl: ''
        },
        medicalInfo: {
          currentConditions: ['Requires Partial Assistance', 'Mobility Assistance Required'],
          medicalConditions: ['Hypertension', 'Diabetes'],
          additionalDetails: 'John requires daily assistance with vital monitoring and morning routines.'
        },
        careRequirements: {
          assistanceList: ['Personal hygiene', 'Vital sign monitoring', 'Medication assistance'],
          additionalRequirements: 'Please assign a caregiver experienced in elder care.'
        },
        schedule: {
          duration: '8 Hours',
          shift: 'Morning',
          startDate: '2026-08-25',
          expectedDuration: 'Long Term'
        },
        documents: [],
        status: 'Under Review',
        createdAt: new Date(Date.now() - 24 * 3600 * 1000).toISOString() // 1 day ago
      },
      {
        requestId: 'HC-10246',
        userEmail: 'user@example.com',
        userName: 'Demo User',
        selectedService: 'Wound Care',
        patientInfo: {
          fullName: 'Mary',
          age: '45',
          gender: 'Female',
          mobile: '+973 3900 2222',
          email: 'mary@example.com',
          nationality: 'Bahraini',
          relationship: 'Spouse',
          houseNumber: '56',
          street: '78',
          area: 'Riffa',
          governorate: 'Southern Governorate',
          landmark: 'Opposite Riffa Views',
          googleMapsUrl: ''
        },
        medicalInfo: {
          currentConditions: ['Requires Partial Assistance'],
          medicalConditions: ['Post-Surgery'],
          additionalDetails: 'Surgical wound dressing is required daily.'
        },
        careRequirements: {
          assistanceList: ['Wound dressing', 'Personal hygiene'],
          additionalRequirements: 'Sterile technique is critical. Nurse should bring wound care kit.'
        },
        schedule: {
          duration: '4 Hours',
          shift: 'Afternoon',
          startDate: '2026-08-26',
          expectedDuration: 'Few Days'
        },
        documents: [],
        status: 'Home Assessment Scheduled',
        createdAt: new Date(Date.now() - 6 * 3600 * 1000).toISOString() // 6 hours ago
      },
      {
        requestId: 'HC-10247',
        userEmail: 'user@example.com',
        userName: 'Demo User',
        selectedService: 'Newborn Care',
        patientInfo: {
          fullName: 'Ali',
          age: '1',
          gender: 'Male',
          mobile: '+973 3900 3333',
          email: 'ali@example.com',
          nationality: 'Bahraini',
          relationship: 'Child',
          houseNumber: '89',
          street: '10',
          area: 'Muharraq',
          governorate: 'Muharraq Governorate',
          landmark: 'Near Airport Garden',
          googleMapsUrl: ''
        },
        medicalInfo: {
          currentConditions: ['Normal / Independent'],
          medicalConditions: [],
          additionalDetails: 'Healthy newborn baby. Mother needs assistance with feeding and night schedules.'
        },
        careRequirements: {
          assistanceList: ['Feeding', 'Changing clothes', 'Personal hygiene'],
          additionalRequirements: 'Requires overnight shift support for sleep training.'
        },
        schedule: {
          duration: '12 Hours',
          shift: 'Night',
          startDate: '2026-08-28',
          expectedDuration: 'One Month'
        },
        documents: [],
        status: 'Staff Matching',
        createdAt: new Date(Date.now() - 2 * 3600 * 1000).toISOString() // 2 hours ago
      }
    ];
    localStorage.setItem('homeNursingRequests', JSON.stringify(demoRequests));
  }
};
