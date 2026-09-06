/**
 * DriveX Transportation - Central Client-Side Store & State Manager
 * 
 * Provides mock persistent storage (via localStorage) for static frontend deployment.
 * Supports authentication, vehicle inventory, trip booking, wallet, and activity history.
 */

(function () {
    const STORAGE_PREFIX = 'drivex_';

    // Default Fleet Seed Data
    const DEFAULT_CARS = [
        {
            id: '1',
            carVIN_No: 'VIN-DX-1001',
            name: 'Toyota Corolla',
            model: 'Corolla Altis Hybrid',
            capacity: 4,
            color: 'White',
            description: 'Comfortable and reliable sedan perfect for daily city commutes.',
            image_url: 'Corolla.jpg',
            plate_num: 'DHA-8976',
            price_per_km: 25,
            pickup_point_id: '1'
        },
        {
            id: '2',
            carVIN_No: 'VIN-DX-1002',
            name: 'Toyota Noah',
            model: 'Noah Hybrid X',
            capacity: 7,
            color: 'White',
            description: 'Spacious 7-seater multi-passenger vehicle ideal for family trips and groups.',
            image_url: 'Noah.jpg',
            plate_num: 'DHA-7565',
            price_per_km: 25,
            pickup_point_id: '1'
        },
        {
            id: '5',
            carVIN_No: 'VIN-DX-1005',
            name: 'Toyota Auris',
            model: 'Auris Touring',
            capacity: 4,
            color: 'Silver',
            description: 'Agile and smooth hatchback suited for fast city navigation.',
            image_url: 'Auris.jpg',
            plate_num: 'DHA-3412',
            price_per_km: 25,
            pickup_point_id: '1'
        },
        {
            id: '3',
            carVIN_No: 'VIN-DX-1003',
            name: 'Honda HR-V',
            model: 'HR-V Turbo Sport',
            capacity: 5,
            color: 'White',
            description: 'Compact crossover SUV with contemporary styling and premium comfort.',
            image_url: 'Honda_HR-V.jpg',
            plate_num: 'DHA-1234',
            price_per_km: 25,
            pickup_point_id: '2'
        },
        {
            id: '4',
            carVIN_No: 'VIN-DX-1004',
            name: 'Nissan X-Trail',
            model: 'X-Trail e-POWER',
            capacity: 5,
            color: 'White',
            description: 'Modern all-wheel drive SUV built for both highway cruising and rough roads.',
            image_url: 'Nissan_X-Trail.jpg',
            plate_num: 'DHA-5678',
            price_per_km: 25,
            pickup_point_id: '2'
        },
        {
            id: '6',
            carVIN_No: 'VIN-DX-1006',
            name: 'Toyota Prado',
            model: 'Land Cruiser Prado TX',
            capacity: 7,
            color: 'Black',
            description: 'Luxury executive SUV offering utmost safety, comfort, and road presence.',
            image_url: 'Prado.jpg',
            plate_num: 'DHA-9901',
            price_per_km: 25,
            pickup_point_id: '2'
        },
        {
            id: '7',
            carVIN_No: 'VIN-DX-1007',
            name: 'Toyota Prius',
            model: 'Prius Hybrid Eco',
            capacity: 4,
            color: 'Pearl White',
            description: 'Ultra quiet, eco-friendly hybrid vehicle with outstanding fuel economy.',
            image_url: 'Prius.jpg',
            plate_num: 'DHA-4421',
            price_per_km: 25,
            pickup_point_id: '2'
        },
        {
            id: '8',
            carVIN_No: 'VIN-DX-1008',
            name: 'Suzuki Vitara',
            model: 'Vitara Brezza GLX',
            capacity: 5,
            color: 'Orange',
            description: 'Dynamic and rugged compact SUV engineered for versatile urban journeys.',
            image_url: 'Suzuki-Vitara.jpg',
            plate_num: 'DHA-6782',
            price_per_km: 25,
            pickup_point_id: '2'
        }
    ];

    // Pickup Points Seed Data
    const PICKUP_POINTS = [
        {
            id: '1',
            name: 'DriveX Pickup Point 1',
            lat: 23.877048970398526,
            lon: 90.32283924803079,
            area: 'Uttara Sector 10 / Mirpur Road'
        },
        {
            id: '2',
            name: 'DriveX Pickup Point 2',
            lat: 23.851877316188506,
            lon: 90.40810182456485,
            area: 'Airport Road / Jasimuddin Avenue'
        }
    ];

    // Demo Accounts
    const DEMO_USERS = [
        {
            id: 'usr_01',
            name: 'Muhammad Isfak',
            email: 'user@drivex.com',
            password: 'password123',
            role: 'user',
            license: 'DL-DH-84920',
            nid: '1998472910394'
        },
        {
            id: 'emp_01',
            name: 'Nusrat Zahan',
            email: 'employee@drivex.com',
            password: 'password123',
            role: 'employee',
            employee_id: 'EMP-402',
            position: 'Fleet Operations Supervisor',
            nid: '1995482019482'
        },
        {
            id: 'adm_01',
            name: 'DriveX Admin',
            email: 'admin@drivex.com',
            password: 'password123',
            role: 'admin',
            admin_id: 'ADM-001',
            position: 'System Administrator',
            nid: '1990472918392'
        }
    ];

    // Initial History Seed Data
    const SEED_ACTIVITIES = [
        {
            booking_id: 'BK-94821',
            car_name: 'Toyota Corolla',
            plate_num: 'DHA-8976',
            pickup: 'DriveX Pickup Point 1',
            dropoff: 'Gulshan 2 Circle, Dhaka',
            distance_km: 12.4,
            price: 310.0,
            status: 'Completed',
            booking_time: '2025-05-10 14:30:00',
            created_at: '2025-05-10 14:30:00'
        },
        {
            booking_id: 'BK-94822',
            car_name: 'Honda HR-V',
            plate_num: 'DHA-1234',
            pickup: 'DriveX Pickup Point 2',
            dropoff: 'Banani 11, Dhaka',
            distance_km: 8.6,
            price: 215.0,
            status: 'Completed',
            booking_time: '2025-05-12 09:15:00',
            created_at: '2025-05-12 09:15:00'
        }
    ];

    const SEED_TRANSACTIONS = [
        {
            booking_id: 'BK-94821',
            description: 'Payment for ride: Toyota Corolla',
            amount: 310.0,
            payment_method: 'bKash',
            status: 'Completed',
            created_at: '2025-05-10 14:35:12'
        },
        {
            booking_id: 'BK-94822',
            description: 'Payment for ride: Honda HR-V',
            amount: 215.0,
            payment_method: 'Nagad',
            status: 'Completed',
            created_at: '2025-05-12 09:20:05'
        }
    ];

    // Helper functions for localStorage
    function getItem(key, defaultValue) {
        try {
            const data = localStorage.getItem(STORAGE_PREFIX + key);
            return data ? JSON.parse(data) : defaultValue;
        } catch (e) {
            console.warn('localStorage read error:', e);
            return defaultValue;
        }
    }

    function setItem(key, value) {
        try {
            localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(value));
        } catch (e) {
            console.warn('localStorage write error:', e);
        }
    }

    // Initialize Store
    function initStore() {
        if (!localStorage.getItem(STORAGE_PREFIX + 'initialized')) {
            setItem('cars', DEFAULT_CARS);
            setItem('users', DEMO_USERS);
            setItem('activities', SEED_ACTIVITIES);
            setItem('transactions', SEED_TRANSACTIONS);
            // Default logged in user for convenience
            setItem('currentUser', DEMO_USERS[0]);
            setItem('initialized', true);
        } else {
            // Ensure cars array has items if cleared
            if (!getItem('cars', []).length) {
                setItem('cars', DEFAULT_CARS);
            }
        }
        
        // Migrate cached user name if old default exists
        const existingUser = getItem('currentUser', null);
        if (existingUser && existingUser.name === 'Shihab Alim') {
            existingUser.name = 'Muhammad Isfak';
            setItem('currentUser', existingUser);
        }
        const users = getItem('users', []);
        let usersUpdated = false;
        users.forEach(u => {
            if (u.name === 'Shihab Alim') {
                u.name = 'Muhammad Isfak';
                usersUpdated = true;
            }
        });
        if (usersUpdated) {
            setItem('users', users);
        }
    }

    initStore();

    // DriveX Store Public API
    window.DriveXStore = {
        // --- Pickup Points ---
        getPickupPoints: function () {
            return PICKUP_POINTS;
        },

        getPickupPointById: function (id) {
            return PICKUP_POINTS.find(p => p.id === String(id)) || null;
        },

        // --- Cars & Fleet ---
        getCars: function () {
            return getItem('cars', DEFAULT_CARS);
        },

        getCarsByPickupPoint: function (pointId) {
            const cars = this.getCars();
            return cars.filter(c => String(c.pickup_point_id) === String(pointId));
        },

        getCarById: function (id) {
            const cars = this.getCars();
            return cars.find(c => String(c.id) === String(id) || c.carVIN_No === String(id)) || null;
        },

        addCar: function (car) {
            const cars = this.getCars();
            const newCar = {
                id: String(Date.now()),
                carVIN_No: car.carVIN_No || 'VIN-' + Math.floor(1000 + Math.random() * 9000),
                name: car.name,
                model: car.model || car.name,
                capacity: parseInt(car.capacity, 10) || 4,
                color: car.color || 'Standard',
                description: car.description || 'Reliable transportation vehicle provided by DriveX.',
                image_url: car.image_url || 'default.jpg',
                plate_num: car.plate_num || 'DHA-' + Math.floor(1000 + Math.random() * 9000),
                price_per_km: parseFloat(car.price) || 25.0,
                pickup_point_id: String(car.pickup_point_id || '1')
            };
            cars.push(newCar);
            setItem('cars', cars);
            return newCar;
        },

        deleteCar: function (carIdOrVin) {
            const cars = this.getCars();
            const filtered = cars.filter(c => String(c.id) !== String(carIdOrVin) && c.carVIN_No !== String(carIdOrVin));
            const deleted = filtered.length < cars.length;
            if (deleted) {
                setItem('cars', filtered);
            }
            return deleted;
        },

        searchCars: function (query) {
            const cars = this.getCars();
            if (!query || !query.trim()) return cars;
            const q = query.toLowerCase().trim();
            return cars.filter(c =>
                c.name.toLowerCase().includes(q) ||
                c.model.toLowerCase().includes(q) ||
                c.carVIN_No.toLowerCase().includes(q) ||
                c.color.toLowerCase().includes(q) ||
                c.plate_num.toLowerCase().includes(q)
            );
        },

        // --- Active Booking Draft ---
        setActiveBooking: function (bookingData) {
            setItem('activeBooking', bookingData);
        },

        getActiveBooking: function () {
            return getItem('activeBooking', null);
        },

        clearActiveBooking: function () {
            localStorage.removeItem(STORAGE_PREFIX + 'activeBooking');
        },

        // --- Booking Completion & History ---
        confirmBooking: function (bookingDetails) {
            const bookingId = 'BK-' + Math.floor(10000 + Math.random() * 90000);
            const now = new Date();
            const timeStr = now.toISOString().replace('T', ' ').substring(0, 19);

            const activityItem = {
                booking_id: bookingId,
                car_name: bookingDetails.car_name || 'DriveX Vehicle',
                plate_num: bookingDetails.plate_num || 'DHA-0000',
                pickup: bookingDetails.pickup || 'Pickup Location',
                dropoff: bookingDetails.dropoff || 'Dropoff Location',
                distance_km: parseFloat(bookingDetails.distance_km) || 10.0,
                price: parseFloat(bookingDetails.price) || 250.0,
                status: 'Confirmed',
                booking_time: bookingDetails.booking_time || timeStr,
                created_at: timeStr
            };

            const transactionItem = {
                booking_id: bookingId,
                description: `Payment for ride: ${activityItem.car_name}`,
                amount: activityItem.price,
                payment_method: bookingDetails.payment_method || 'bKash',
                status: 'Completed',
                created_at: timeStr
            };

            // Save to Activities
            const activities = getItem('activities', []);
            activities.unshift(activityItem);
            setItem('activities', activities);

            // Save to Transactions (Wallet)
            const transactions = getItem('transactions', []);
            transactions.unshift(transactionItem);
            setItem('transactions', transactions);

            this.clearActiveBooking();
            return activityItem;
        },

        getActivities: function () {
            return getItem('activities', SEED_ACTIVITIES);
        },

        getTransactions: function () {
            return getItem('transactions', SEED_TRANSACTIONS);
        },

        getTotalSpent: function () {
            const transactions = this.getTransactions();
            return transactions.reduce((acc, curr) => acc + (parseFloat(curr.amount) || 0), 0);
        },

        // --- Authentication ---
        getUsers: function () {
            return getItem('users', DEMO_USERS);
        },

        getCurrentUser: function () {
            const user = getItem('currentUser', null);
            if (!user) {
                // Return default demo user so features are accessible
                return DEMO_USERS[0];
            }
            return user;
        },

        setCurrentUser: function (user) {
            setItem('currentUser', user);
        },

        login: function (email, password, role) {
            const users = this.getUsers();
            const user = users.find(u =>
                u.email.toLowerCase() === email.toLowerCase().trim() &&
                u.password === password &&
                (!role || u.role === role)
            );
            if (user) {
                this.setCurrentUser(user);
                return { success: true, user };
            }
            return { success: false, message: 'Invalid credentials or role mismatch. You may use a demo account.' };
        },

        register: function (formData) {
            const users = this.getUsers();
            if (users.some(u => u.email.toLowerCase() === formData.email.toLowerCase().trim())) {
                return { success: false, message: 'Email is already registered! Please log in.' };
            }
            const newUser = {
                id: 'usr_' + Date.now(),
                name: formData.name,
                email: formData.email.toLowerCase().trim(),
                password: formData.password,
                role: formData.role || formData.registration_type || 'user',
                license: formData.license || '',
                nid: formData.nid || '',
                employee_id: formData.employee_id || '',
                position: formData.position || formData.e_position || formData.a_position || ''
            };
            users.push(newUser);
            setItem('users', users);
            this.setCurrentUser(newUser);
            return { success: true, user: newUser };
        },

        logout: function () {
            localStorage.removeItem(STORAGE_PREFIX + 'currentUser');
        }
    };
})();
