const fs = require('fs');
const path = require('path');

const BASE_URL = 'http://localhost:5000';
const MOCK_IMAGE_PATH = path.join(__dirname, 'temp_mock_cab.png');

// Helper sleep
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function runTests() {
  console.log('--- STARTING AUTOMATED END-TO-END SYSTEM TESTS ---');
  // Create temporary mock image file
  fs.writeFileSync(MOCK_IMAGE_PATH, 'fake png data');

  let userToken = '';
  let adminToken = '';
  let userId = '';
  let adminId = '';
  let carId = '';
  let bookingId = '';

  try {
    // 1. User Registration
    console.log('\n[TEST 1] Registering a new user...');
    const regUserRes = await fetch(`${BASE_URL}/user/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'John Doe',
        email: 'john@example.com',
        phone: '1234567890',
        password: 'password123',
      }),
    });
    const regUserData = await regUserRes.json();
    console.log('Response:', regUserData);
    if (!regUserData.success) throw new Error('User registration failed');

    // 2. User Login
    console.log('\n[TEST 2] Logging in as user...');
    const loginUserRes = await fetch(`${BASE_URL}/user/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'john@example.com',
        password: 'password123',
      }),
    });
    const loginUserData = await loginUserRes.json();
    console.log('Response:', loginUserData);
    if (!loginUserData.success) throw new Error('User login failed');
    userToken = loginUserData.data.token;
    userId = loginUserData.data._id;

    // 3. Admin Registration
    console.log('\n[TEST 3] Registering a new administrator...');
    const regAdminRes = await fetch(`${BASE_URL}/admin/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'System Admin',
        email: 'admin@example.com',
        password: 'adminpassword123',
      }),
    });
    const regAdminData = await regAdminRes.json();
    console.log('Response:', regAdminData);
    if (!regAdminData.success) throw new Error('Admin registration failed');

    // 4. Admin Login
    console.log('\n[TEST 4] Logging in as administrator...');
    const loginAdminRes = await fetch(`${BASE_URL}/admin/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'admin@example.com',
        password: 'adminpassword123',
      }),
    });
    const loginAdminData = await loginAdminRes.json();
    console.log('Response:', loginAdminData);
    if (!loginAdminData.success) throw new Error('Admin login failed');
    adminToken = loginAdminData.data.token;
    adminId = loginAdminData.data._id;

    // 5. Add Cab (Admin Only, multipart/form-data upload)
    console.log('\n[TEST 5] Adding a new vehicle with image upload (Admin)...');
    
    // Read generated PNG file as binary blob
    const imgBuffer = fs.readFileSync(MOCK_IMAGE_PATH);
    const imageBlob = new Blob([imgBuffer], { type: 'image/png' });
    
    const formData = new FormData();
    formData.append('name', 'Toyota');
    formData.append('model', 'Camry Hybrid');
    formData.append('plateNumber', 'TAX-7788');
    formData.append('seats', '4');
    formData.append('fuelType', 'Hybrid');
    formData.append('pricePerKm', '2.50');
    formData.append('image', imageBlob, 'yellow_cab.png');

    const addCarRes = await fetch(`${BASE_URL}/cars`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${adminToken}`,
      },
      body: formData,
    });
    const addCarData = await addCarRes.json();
    console.log('Response:', addCarData);
    if (!addCarData.success) throw new Error('Adding car failed');
    carId = addCarData.data._id;

    // 6. User Views Available Cabs
    console.log('\n[TEST 6] Fetching all cars (User)...');
    const getCarsRes = await fetch(`${BASE_URL}/cars`);
    const getCarsData = await getCarsRes.json();
    console.log(`Response: Found ${getCarsData.count} cars.`);
    if (!getCarsData.success || getCarsData.count === 0) throw new Error('Fetching cars failed');

    // 7. User Books Cab
    console.log('\n[TEST 7] Creating a booking request (User)...');
    const bookRes = await fetch(`${BASE_URL}/booking`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${userToken}`,
      },
      body: JSON.stringify({
        carId,
        pickup: 'JFK Airport',
        drop: 'Times Square',
        bookingDate: new Date(Date.now() + 86400000).toISOString(), // Tomorrow
      }),
    });
    const bookData = await bookRes.json();
    console.log('Response:', bookData);
    if (!bookData.success) throw new Error('Booking failed');
    bookingId = bookData.data._id;

    // 8. Admin Reads Dashboard
    console.log('\n[TEST 8] Fetching dashboard metrics (Admin)...');
    const dashRes = await fetch(`${BASE_URL}/admin/dashboard`, {
      method: 'GET',
      headers: { 'Authorization': `Bearer ${adminToken}` },
    });
    const dashData = await dashRes.json();
    console.log('Response stats:', dashData.data.stats);
    if (!dashData.success) throw new Error('Dashboard stats failed');

    // 9. Admin Confirms Booking (Should lock car to Booked)
    console.log('\n[TEST 9] Confirming booking request (Admin)...');
    const confRes = await fetch(`${BASE_URL}/booking/${bookingId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${adminToken}`,
      },
      body: JSON.stringify({ status: 'Confirmed' }),
    });
    const confData = await confRes.json();
    console.log('Response:', confData);
    if (!confData.success || confData.data.status !== 'Confirmed') throw new Error('Booking confirmation failed');

    // Verify car status is now "Booked"
    const checkCarRes = await fetch(`${BASE_URL}/cars/${carId}`);
    const checkCarData = await checkCarRes.json();
    console.log('Verify Car Status is Booked:', checkCarData.data.status);
    if (checkCarData.data.status !== 'Booked') throw new Error('Car status side-effect failed');

    // 10. Admin Completes Booking (Should release car back to Available)
    console.log('\n[TEST 10] Completing booking request (Admin)...');
    const compRes = await fetch(`${BASE_URL}/booking/${bookingId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${adminToken}`,
      },
      body: JSON.stringify({ status: 'Completed' }),
    });
    const compData = await compRes.json();
    console.log('Response:', compData);
    if (!compData.success || compData.data.status !== 'Completed') throw new Error('Booking completion failed');

    // Verify car status is now "Available"
    const checkCarRes2 = await fetch(`${BASE_URL}/cars/${carId}`);
    const checkCarData2 = await checkCarRes2.json();
    console.log('Verify Car Status is Available:', checkCarData2.data.status);
    if (checkCarData2.data.status !== 'Available') throw new Error('Car status release side-effect failed');

    // 11. Cleanup test records
    console.log('\n[TEST 11] Cleaning up created test files & database records...');
    
    // Delete booking
    const delBook = await fetch(`${BASE_URL}/booking/${bookingId}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${adminToken}` },
    });
    console.log('Delete Booking status:', delBook.status);

    // Delete car
    const delCar = await fetch(`${BASE_URL}/cars/${carId}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${adminToken}` },
    });
    console.log('Delete Car status:', delCar.status);

    // Delete user
    const delUser = await fetch(`${BASE_URL}/user/${userId}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${adminToken}` },
    });
    console.log('Delete User status:', delUser.status);

    console.log('\n✔ ✔ ✔ ALL END-TO-END FLOW TESTS COMPLETED SUCCESSFULLY! ✔ ✔ ✔');
  } catch (err) {
    console.error('\n✖ ✖ ✖ TEST EXECUTION ENCOUNTERED AN ERROR ✖ ✖ ✖');
    console.error(err.message);
    process.exit(1);
  } finally {
    // Clean up temporary image
    if (fs.existsSync(MOCK_IMAGE_PATH)) {
      try {
        fs.unlinkSync(MOCK_IMAGE_PATH);
      } catch (cleanupErr) {
        console.error('Error cleaning up mock image:', cleanupErr.message);
      }
    }
  }
}

// Wait for database connections to settle in backend server before executing
setTimeout(() => {
  runTests();
}, 2000);
