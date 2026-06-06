/* ============================================================
   Amaan Hope Clinic — shared mock data
   (in the real app this comes from Supabase)
   ============================================================ */
const DATA = {
  doctors: [
    { id:'d1', name:'Dr. Rabia Saleem', initials:'RS', tone:'gold', spec:'General Medicine', degree:'MBBS, FCPS',
      availability:{ soon:true, range:'2–8 Jun 2026', days:'Mon–Sat', hours:'9:00 AM – 1:00 PM' } },
    { id:'d2', name:'Dr. Imran Qureshi', initials:'IQ', tone:'', spec:'Pediatrics', degree:'MBBS, DCH',
      availability:{ soon:true, range:'5–11 Jun 2026', days:'Wed–Sun', hours:'10:00 AM – 2:00 PM' } },
    { id:'d3', name:'Dr. Ayesha Noor', initials:'AN', tone:'clay', spec:'Gynaecology', degree:'MBBS, FCPS',
      availability:{ soon:false, range:'14–20 Jul 2026', days:'Mon–Fri', hours:'9:30 AM – 12:30 PM' } },
    { id:'d4', name:'Dr. Bilal Ahmed', initials:'BA', tone:'info', spec:'Cardiology', degree:'MBBS, MD',
      availability:{ soon:false, range:'2–8 Aug 2026', days:'Tue–Sat', hours:'11:00 AM – 3:00 PM' } },
    { id:'d5', name:'Dr. Sana Tariq', initials:'ST', tone:'', spec:'Dermatology', degree:'MBBS, MCPS', availability:null },
    { id:'d6', name:'Dr. Usman Farid', initials:'UF', tone:'clay', spec:'Orthopedics', degree:'MBBS, FCPS', availability:null },
    { id:'d7', name:'Dr. Hina Aslam', initials:'HA', tone:'gold', spec:'Eye Specialist', degree:'MBBS, DOMS', availability:null },
    { id:'d8', name:'Dr. Kamran Shah', initials:'KS', tone:'info', spec:'General Surgery', degree:'MBBS, FCPS', availability:null },
    { id:'d9', name:'Dr. Maria Yousaf', initials:'MY', tone:'', spec:'Dental', degree:'BDS', availability:null },
  ],

  volunteers: [
    { name:'Qari Abdul Rehman', role:'Head Teacher', initials:'AR', tone:'clay' },
    { name:'Ustadha Fatima', role:'Madrassah Teacher', initials:'UF', tone:'gold' },
    { name:'Saira Bano', role:'Clinic Coordinator', initials:'SB', tone:'' },
    { name:'Hamza Iqbal', role:'Pharmacy Helper', initials:'HI', tone:'info' },
    { name:'Nadia Pervaiz', role:'Reception', initials:'NP', tone:'clay' },
    { name:'Tariq Mehmood', role:'Logistics', initials:'TM', tone:'gold' },
    { name:'Zainab Ali', role:'Madrassah Teacher', initials:'ZA', tone:'' },
  ],

  posts: [
    { tag:'Health Camp', title:'Free eye-screening camp treats 210 villagers', date:'18 May 2026', featured:true,
      photo:'PHOTO — eye camp', excerpt:'Dr. Hina led a two-day eye camp at the clinic. Reading glasses were distributed free to elders across Laar and nearby villages, with follow-up referrals arranged for those needing surgery.' },
    { tag:'Madrassah', title:'14 students complete their Nazra this term', date:'2 May 2026',
      photo:'PHOTO — ceremony', excerpt:'A small ceremony was held after Maghrib to celebrate the children who finished reading the Qur\'an, with sweets shared by all families.' },
    { tag:'Donation', title:'New medicine cabinet & supplies donated', date:'21 Apr 2026',
      photo:'PHOTO — supplies', excerpt:'Thanks to a generous donor, the clinic now has a stocked pharmacy cabinet ensuring common medicines are always available for patients.' },
    { tag:'Health Camp', title:'Winter check-up drive for elders', date:'8 Mar 2026',
      photo:'PHOTO — check-up', excerpt:'Over three days, more than 90 elderly villagers received blood-pressure and diabetes screening, with free medicines for those who needed them.' },
    { tag:'Announcement', title:'Two new doctors join our rotation', date:'24 Feb 2026',
      photo:'PHOTO — doctors', excerpt:'We warmly welcome Dr. Bilal (Cardiology) and Dr. Maria (Dental) to the family of volunteers serving the clinic this year.' },
    { tag:'Event', title:'Community iftar brings the village together', date:'15 Jan 2026',
      photo:'PHOTO — iftar', excerpt:'Families, doctors and students shared a community iftar at the clinic grounds — a reminder of why this work matters.' },
  ],

  // madrassah students
  students: [
    { id:'s1', name:'Hassan Raza', age:9, gender:'M', guardian:'Raza Muhammad', phone:'0300-1234567', program:'Nazra', enrolled:'Jan 2026', att:96 },
    { id:'s2', name:'Ayesha Bibi', age:7, gender:'F', guardian:'Allah Ditta', phone:'0301-2345678', program:'Qaida', enrolled:'Feb 2026', att:88 },
    { id:'s3', name:'Bilal Hussain', age:11, gender:'M', guardian:'Hussain Ali', phone:'0302-3456789', program:'Hifz', enrolled:'Sep 2025', att:92 },
    { id:'s4', name:'Fatima Noor', age:8, gender:'F', guardian:'Noor Hassan', phone:'0303-4567890', program:'Nazra', enrolled:'Mar 2026', att:74 },
    { id:'s5', name:'Usman Ghani', age:10, gender:'M', guardian:'Ghani Khan', phone:'0304-5678901', program:'Nazra', enrolled:'Nov 2025', att:81 },
    { id:'s6', name:'Maryam Saeed', age:6, gender:'F', guardian:'Saeed Anwar', phone:'0305-6789012', program:'Qaida', enrolled:'Apr 2026', att:90 },
    { id:'s7', name:'Abdullah Tariq', age:12, gender:'M', guardian:'Tariq Javed', phone:'0306-7890123', program:'Hifz', enrolled:'Aug 2025', att:98 },
    { id:'s8', name:'Khadija Imran', age:9, gender:'F', guardian:'Imran Shah', phone:'0307-8901234', program:'Nazra', enrolled:'Jan 2026', att:67 },
    { id:'s9', name:'Yousaf Ali', age:8, gender:'M', guardian:'Ali Akbar', phone:'0308-9012345', program:'Qaida', enrolled:'Feb 2026', att:85 },
    { id:'s10', name:'Zainab Bibi', age:10, gender:'F', guardian:'Sharif Masih', phone:'0309-0123456', program:'Nazra', enrolled:'Dec 2025', att:93 },
    { id:'s11', name:'Ibrahim Khan', age:7, gender:'M', guardian:'Khan Bahadur', phone:'0310-1122334', program:'Qaida', enrolled:'May 2026', att:79 },
    { id:'s12', name:'Sumaira Aslam', age:11, gender:'F', guardian:'Aslam Pervaiz', phone:'0311-2233445', program:'Hifz', enrolled:'Oct 2025', att:95 },
  ],

  // clinic appointments (current visiting week)
  appointments: [
    { id:'a1', time:'09:00', patient:'Muhammad Akram', age:54, gender:'M', doctor:'Dr. Rabia Saleem', reason:'Blood pressure follow-up', phone:'0300-1112223', status:'confirmed' },
    { id:'a2', time:'09:30', patient:'Saima Bibi', age:31, gender:'F', doctor:'Dr. Rabia Saleem', reason:'Fever & body aches', phone:'0301-2223334', status:'confirmed' },
    { id:'a3', time:'10:00', patient:'Abdul Sattar', age:67, gender:'M', doctor:'Dr. Rabia Saleem', reason:'Diabetes review', phone:'0302-3334445', status:'waiting' },
    { id:'a4', time:'10:30', patient:'Razia Sultana', age:45, gender:'F', doctor:'Dr. Rabia Saleem', reason:'Joint pain', phone:'0303-4445556', status:'confirmed' },
    { id:'a5', time:'11:00', patient:'Ahmed Hassan (child)', age:4, gender:'M', doctor:'Dr. Imran Qureshi', reason:'Cough & cold', phone:'0304-5556667', status:'confirmed' },
    { id:'a6', time:'11:30', patient:'Bushra Naz', age:28, gender:'F', doctor:'Dr. Rabia Saleem', reason:'Pregnancy consult', phone:'0305-6667778', status:'pending' },
    { id:'a7', time:'12:00', patient:'Ghulam Mustafa', age:72, gender:'M', doctor:'Dr. Rabia Saleem', reason:'General weakness', phone:'0306-7778889', status:'confirmed' },
  ],

  // staff accounts (admin view)
  users: [
    { name:'Raheem Bukhsh', role:'Admin', email:'raheem', status:'active', last:'Today, 8:40 AM', tone:'clay' },
    { name:'Saira Bano', role:'Appointment Manager', email:'saira', status:'active', last:'Today, 9:05 AM', tone:'' },
    { name:'Dr. Rabia Saleem', role:'Doctor', email:'rabia', status:'active', last:'Yesterday', tone:'gold' },
    { name:'Dr. Imran Qureshi', role:'Doctor', email:'imran', status:'active', last:'2 days ago', tone:'info' },
    { name:'Qari Abdul Rehman', role:'Madrassah Teacher', email:'qari.rehman', status:'active', last:'Today, 5:30 PM', tone:'clay' },
    { name:'Dr. Ayesha Noor', role:'Doctor', email:'ayesha', status:'invited', last:'—', tone:'clay' },
  ],
};
