// REAL timetables, Department of Technology, Fall 2026.
//   'My Timetable' : my own timetable (section I courses, with Mobile Application and
//                    Advanced Front End Development taken from section L). No clashes.
//   'IET-5-I', 'IET-5-L' : the university Excel timetable (version V-1.3, effective Monday 21 September 2026).
// Machine Learning in 'IET-5-I' comes from the picture (the Excel has the same Thursday slot, but its
// section label is written as BSIET-6-I).
//
// Shape of this data:
//   timetable[ section ][ day ]  ->  a list (array) of classes
// Every class has its own id number (React needs it later as the "key").
// "teacher" is stored for later use. We do not show it yet.

const timetable = {
  'My Timetable': {
    Monday: [
      { id: 1, subject: 'Artificial Intelligence', start: '09:00', end: '10:50', room: 'E2-424', teacher: 'Dr. Syed Hamedoon' },
      { id: 2, subject: 'Database Management System', start: '12:00', end: '13:50', room: 'T-303', teacher: 'Aqsa Ajaz' },
    ],
    Tuesday: [
      { id: 3, subject: 'Database Management System', start: '11:00', end: '13:50', room: 'IT Lab E2-506', teacher: 'Aqsa Ajaz' },
      { id: 4, subject: 'Technical & Business Writing', start: '14:00', end: '15:50', room: 'T-401', teacher: 'Arslan Ilyas' },
    ],
    Wednesday: [
      { id: 5, subject: 'Mobile Application', start: '11:00', end: '13:50', room: 'AI Computing Lab-503', teacher: 'Amish Hassan' },
      { id: 6, subject: 'Database Management System', start: '14:00', end: '16:50', room: 'T-401', teacher: 'Aqsa Ajaz' },
    ],
    Thursday: [
      { id: 7, subject: 'Machine Learning', start: '08:00', end: '10:50', room: 'IT Lab E2-508', teacher: 'Amish Hassan' },
      { id: 8, subject: 'Artificial Intelligence', start: '11:00', end: '13:50', room: 'IT Lab E2-507', teacher: 'Dr. Syed Hamedoon' },
      { id: 9, subject: 'Mobile Application', start: '14:00', end: '16:50', room: 'IT Lab E2-506', teacher: 'Amish Hassan' },
    ],
    Friday: [
      { id: 10, subject: 'Advanced Front End Development', start: '09:00', end: '11:50', room: 'IT Lab E2-504', teacher: 'Amish Hassan' },
      { id: 11, subject: 'Mobile Application', start: '12:00', end: '12:50', room: 'IT Lab E2-504', teacher: 'Amish Hassan' }
    ],
  },
  'IET-5-I': {
    Monday: [
      { id: 12, subject: 'Artificial Intelligence', start: '09:00', end: '10:50', room: 'E2-424', teacher: 'Dr. Syed Hamedoon' },
      { id: 13, subject: 'Database Management System', start: '12:00', end: '13:50', room: 'T-303', teacher: 'Aqsa Ajaz' },
      { id: 14, subject: 'Mobile Application', start: '14:00', end: '16:50', room: 'IT Lab E2-505', teacher: 'Sadaf Naz' },
    ],
    Tuesday: [
      { id: 15, subject: 'Database Management System', start: '11:00', end: '13:50', room: 'IT Lab E2-506', teacher: 'Aqsa Ajaz' },
      { id: 16, subject: 'Technical & Business Writing', start: '14:00', end: '15:50', room: 'T-401', teacher: 'Arslan Ilyas' },
      { id: 17, subject: 'Mobile Application', start: '16:00', end: '16:50', room: 'E2-423', teacher: 'Sadaf Naz' },
    ],
    Wednesday: [
      { id: 18, subject: 'Cloud Computing', start: '08:00', end: '10:50', room: 'IT Lab E2-506', teacher: 'Dr. Nasir Nauman' },
      { id: 19, subject: 'Database Management System', start: '14:00', end: '16:50', room: 'T-401', teacher: 'Aqsa Ajaz' },
    ],
    Thursday: [
      { id: 20, subject: 'Mobile Application', start: '08:00', end: '10:50', room: 'IT Lab E2-507', teacher: 'Sadaf Naz' },
      { id: 21, subject: 'Machine Learning', start: '08:00', end: '10:50', room: 'IT Lab E2-508', teacher: 'Amish Hassan' },
      { id: 22, subject: 'Artificial Intelligence', start: '11:00', end: '13:50', room: 'IT Lab E2-507', teacher: 'Dr. Syed Hamedoon' },
    ],
    Friday: [
      { id: 23, subject: 'Advanced Front End Development', start: '14:00', end: '16:50', room: 'IT Lab E2-504', teacher: 'Sadia Khalid' },
    ],
  },
  'IET-5-L': {
    Monday: [
      { id: 24, subject: 'Artificial Intelligence', start: '09:00', end: '10:50', room: 'E1-401', teacher: 'Hammad Hassan' },
      { id: 25, subject: 'Database Management System', start: '11:00', end: '12:50', room: 'E2-406', teacher: 'Saima Aslam' },
    ],
    Tuesday: [
      { id: 26, subject: 'Technical & Business Writing', start: '08:00', end: '09:50', room: 'Electronics Lab-I', teacher: 'Arslan Ilyas' },
      { id: 27, subject: 'Database Management System', start: '14:00', end: '16:50', room: 'IT Lab E2-504', teacher: 'Saima Aslam' },
    ],
    Wednesday: [
      { id: 28, subject: 'Mobile Application', start: '11:00', end: '13:50', room: 'IT Lab E2-505', teacher: 'Amish Hassan' },
      { id: 29, subject: 'Database Management System', start: '14:00', end: '16:50', room: 'IT Lab E2-504', teacher: 'Saima Aslam' },
    ],
    Thursday: [
      { id: 30, subject: 'Cloud Computing', start: '08:00', end: '10:50', room: 'IT Lab E2-506', teacher: 'Dr. Nasir Nauman' },
      { id: 31, subject: 'Artificial Intelligence', start: '11:00', end: '13:50', room: 'IT Lab E2-506', teacher: 'Hammad Hassan' },
      { id: 32, subject: 'Mobile Application', start: '14:00', end: '16:50', room: 'IT Lab E2-506', teacher: 'Amish Hassan' },
    ],
    Friday: [
      { id: 33, subject: 'Advanced Front End Development', start: '09:00', end: '11:50', room: 'IT Lab E2-504', teacher: 'Amish Hassan' },
      { id: 34, subject: 'Mobile Application', start: '12:00', end: '12:50', room: 'IT Lab E2-504', teacher: 'Amish Hassan' },
    ],
  },
}

export default timetable