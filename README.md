# SDIT Al-Madinah Facility Management System

A comprehensive web-based system for managing school facilities and equipment at SDIT Al-Madinah. This system provides an intuitive interface for tracking, managing, and reporting on school infrastructure.

## Features

### 🔐 Authentication System
- **Multi-user support** with role-based access
- **Demo accounts**:
  - Admin: `admin` / `admin123`
  - Teacher: `guru` / `guru123`
- **Password visibility toggle**
- **Form validation** with real-time error messages

### 📊 Dashboard
- **Real-time statistics** showing:
  - Total rooms
  - Total facilities
  - Total items
- **Interactive summary cards** with hover effects
- **User welcome message** with role display

### 🏢 Facility Management
- **Add new facilities** with comprehensive form
- **Pre-defined room types** with manual input option
- **Multiple facility categories** (desks, chairs, projectors, computers, etc.)
- **Condition tracking** (Good, Fair, Minor Damage, Major Damage)
- **Additional notes** for detailed descriptions
- **Edit and delete** existing records

### 🔍 Advanced Search & Filter
- **Real-time search** across all facility data
- **Filter by room** type
- **Filter by condition** status
- **Responsive table** with mobile optimization

### 📈 Data Management
- **Persistent storage** using localStorage
- **Auto-save functionality** every 30 seconds
- **CSV export** with formatted data
- **Data validation** and error handling

### 🎨 User Interface
- **Modern, responsive design** with gradient backgrounds
- **Mobile-first approach** with breakpoints
- **Animated elements** and smooth transitions
- **FontAwesome icons** throughout the interface
- **Color-coded condition badges**
- **Loading states** and user feedback

### 🛡️ Security & Validation
- **Client-side form validation**
- **Input sanitization**
- **Confirmation dialogs** for destructive actions
- **Error handling** with user-friendly messages

## File Structure

```
📁 SDIT Al-Madinah System/
├── 📄 index.html          # Main HTML structure
├── 📄 styles.css          # CSS styles and responsive design
├── 📄 script.js           # JavaScript functionality
├── 📄 README.md           # This documentation
└── 📄 TODO_facility_system.md  # Development checklist
```

## Technologies Used

- **HTML5** - Semantic markup and modern web standards
- **CSS3** - Advanced styling with CSS Grid, Flexbox, and animations
- **Vanilla JavaScript** - Pure JS for all functionality
- **FontAwesome 6.0** - Icon library
- **localStorage** - Client-side data persistence

## Getting Started

1. **Open the system**: Open `index.html` in any modern web browser
2. **Login**: Use one of the demo accounts
   - Admin: `admin` / `admin123`
   - Teacher: `guru` / `guru123`
3. **Navigate**: Use the dashboard menu to access different features
4. **Add facilities**: Click "Tambah Sarana" to add new equipment
5. **View data**: Click "Lihat Sarana" to see all facilities with search/filter options
6. **Export**: Use the "Export Data" button to download CSV reports

## Key Features in Detail

### Room Management
The system supports both predefined room types and custom room names:
- **Predefined rooms**: Classroom, Teacher's Office, Principal's Office, Administration, Library, Computer Lab, Hall, Bathroom, Storage, Multipurpose Room
- **Manual input**: Custom room names for specific requirements

### Facility Categories
Comprehensive list of facility types:
- Office furniture (desks, chairs, cabinets)
- Technology (computers, projectors, printers, scanners)
- Educational materials (books, whiteboards)
- Infrastructure (AC units, lighting)
- Storage solutions (bookshelves, filing cabinets)

### Condition Tracking
Four-tier condition system:
- **Good** (Baik) - Green badge
- **Fair** (Cukup) - Orange badge  
- **Minor Damage** (Rusak Ringan) - Light red badge
- **Major Damage** (Rusak Berat) - Red badge

### Data Export
CSV export functionality includes:
- Sequential numbering
- All facility details
- Formatted date information
- Quoted strings for data integrity

## Browser Compatibility

- ✅ Chrome 70+
- ✅ Firefox 65+
- ✅ Safari 12+
- ✅ Edge 79+

## Mobile Responsiveness

The system is fully responsive with optimized layouts for:
- 📱 **Mobile phones** (< 480px)
- 📱 **Tablets** (768px - 1024px)
- 💻 **Desktops** (1024px+)

## Keyboard Shortcuts

- **Ctrl + L**: Logout (when logged in)
- **Escape**: Close modals and alerts
- **Enter**: Submit forms
- **Tab**: Navigate through form fields

## Data Persistence

- All data is stored locally using browser localStorage
- Automatic backup every 30 seconds
- Data persists across browser sessions
- Manual save on page close/refresh

## Future Enhancements

See `TODO_facility_system.md` for planned improvements including:
- Enhanced authentication system
- Database integration
- Advanced reporting features
- Multi-language support
- Print functionality

## Support

This system is designed for SDIT Al-Madinah's specific needs. For technical support or feature requests, please contact the development team.

---

**© 2024 SDIT Al-Madinah - Facility Management System**
