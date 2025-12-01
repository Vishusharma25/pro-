# 🎓 Student Management System

A comprehensive, modern Student Management System with both **Web Application** and **Java Desktop Application** versions. Features a beautiful UI with dark mode support, role-based access control, and complete student lifecycle management.

## 🌐 Live Demo

**[View Live Web Application →](https://yourusername.github.io/your-repo-name/)**

Replace `yourusername` and `your-repo-name` with your actual GitHub username and repository name.

## ✨ Features

### 📊 Dashboard
- Real-time statistics overview
- Total students count
- Average GPA tracking
- Attendance percentage monitoring
- Outstanding fees summary

### 👨‍🎓 Student Management
- Add, edit, and delete student records
- Comprehensive student profiles (name, roll number, course, semester, DOB, gender, contact info)
- Search and filter functionality (by name, roll number, course, semester)
- Gender-based categorization
- Student avatar generation

### 📅 Attendance Tracking
- Date-wise attendance marking
- Course and semester filtering
- Individual student attendance summary
- Attendance percentage calculation
- Visual attendance reports

### 📚 Academic Management
- Subject management by course and semester
- Marks entry and tracking (0-10 CGPA scale)
- Automatic GPA calculation
- Subject-wise performance tracking
- GPA distribution analytics

### 💰 Fee Management
- Student fee setup and tracking
- Payment history recording
- Outstanding balance monitoring
- Total fees calculation per student
- Payment date tracking

### 🎨 UI/UX Features
- **Dark/Light Mode Toggle** - Beautiful theme switching
- **Responsive Design** - Works on all devices
- **Role-Based Access** - Admin and Teacher roles with different permissions
- **Modern Animations** - Smooth transitions and interactions
- **Interactive Dashboard** - Real-time data updates

## 🔐 User Roles & Credentials

### Admin Access
- **Username:** `admin`
- **Password:** `admin123`
- **Permissions:** Full access to all features including system settings

### Teacher Access
- **Username:** `teacher`
- **Password:** `teacher123`
- **Permissions:** Access to all modules except system settings

## 💻 Technology Stack

### Web Application
- **Frontend:** HTML5, CSS3, JavaScript (ES6+)
- **Storage:** LocalStorage (client-side data persistence)
- **Design:** Modern, responsive with glassmorphism effects
- **No dependencies** - Pure vanilla JavaScript implementation

### Desktop Application
- **Language:** Java
- **Framework:** Java Swing
- **Features:** Native desktop GUI with full feature parity
- **Data Persistence:** File-based storage system

## 🚀 Getting Started

### Web Application

#### Running Locally
1. Clone the repository:
```bash
git clone https://github.com/yourusername/your-repo-name.git
cd your-repo-name
```

2. Open `index.html` in your browser:
```bash
# On Windows
start index.html

# On macOS
open index.html

# On Linux
xdg-open index.html
```

3. Or use a local development server:
```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx serve
```

#### GitHub Pages Deployment
1. Push your code to GitHub
2. Go to **Repository Settings** → **Pages**
3. Select **Source:** `main` branch
4. Click **Save**
5. Your site will be live at `https://yourusername.github.io/repository-name/`

### Java Desktop Application

#### Prerequisites
- Java Development Kit (JDK) 11 or higher
- Java IDE (optional but recommended)

#### Compilation & Execution
```bash
# Navigate to the project directory
cd path/to/hi.java

# Compile all Java files
javac *.java

# Run the application
java StudentManagementApp
```

#### Using an IDE
1. Import the project into your favorite Java IDE (Eclipse, IntelliJ IDEA, NetBeans)
2. Run `StudentManagementApp.java` as the main class

## 📁 Project Structure

```
hi.java/
├── index.html              # Main HTML file
├── styles.css              # Application styles with theme support
├── app.js                  # Main application logic
├── students.js             # Student management module
├── attendance.js           # Attendance tracking module
├── academics.js            # Academic management module
├── fees.js                 # Fee management module
├── dataModal.js            # Data handling and storage module
├── StudentManagementApp.java     # Java main class
├── LoginFrame.java         # Login UI (Java Swing)
├── DashboardFrame.java     # Main dashboard UI (Java Swing)
├── Student.java            # Student data model
├── DatabaseManager.java    # File-based database manager
├── README.md               # This file
└── .gitignore              # Git ignore rules
```

## 🎯 Usage Guide

### First Time Setup
1. Visit the web application or launch the desktop app
2. Login using admin credentials (`admin` / `admin123`)
3. Add students from the **Students** section
4. Define subjects in the **Academics** section
5. Mark attendance from the **Attendance** section
6. Enter marks and manage fees as needed

### Key Workflows

#### Adding a Student
1. Navigate to **Students** section
2. Click **"+ Add Student"** button
3. Fill in student details
4. Click **"Save"**

#### Marking Attendance
1. Go to **Attendance** section
2. Select date, course, and semester
3. Click **"Load Students"**
4. Mark present/absent for each student
5. Click **"Save Attendance"**

#### Recording Marks
1. Navigate to **Academics** section
2. First, add subjects for the course/semester
3. Enter student roll number
4. Load subjects and enter marks
5. GPA is calculated automatically

## 🎨 Customization

### Changing Theme Colors
Edit `styles.css` and modify CSS variables:
```css
:root {
  --primary-color: #your-color;
  --background: #your-background;
  /* ... other variables */
}
```

### Adding New Features
- **Web:** Add JavaScript modules following the existing pattern
- **Desktop:** Create new Java classes extending Swing components

## 🐛 Known Issues & Limitations

- Web version uses LocalStorage (data persists in browser only)
- Desktop version uses file-based storage (local machine only)
- No backend server or database integration (client-side only)
- No user authentication beyond basic role selection

## 🚧 Future Enhancements

- [ ] Backend API integration
- [ ] Database connectivity
- [ ] Export data to PDF/Excel
- [ ] Email notifications
- [ ] Advanced analytics and reporting
- [ ] Multi-user real-time collaboration
- [ ] Mobile app version

## 📝 License

This project is open source and available for educational purposes.

## 👨‍💻 Developer

Created with ❤️ as a Student Management System project

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📞 Support

If you have any questions or need help, please open an issue in the repository.

---

**⭐ Star this repo if you find it helpful!**
