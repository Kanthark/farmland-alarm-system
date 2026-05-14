# 🚨 Farmland Alarm System

A real-time motion detection and alert system designed to monitor farmland for human and animal intrusions. This web-based application provides instant alerts when movement is detected, helping farmers protect their crops and livestock.

## 📋 Features

### Core Functionality
- **Real-time Motion Detection**: Simulates camera-based motion detection system
- **Dual Detection Modes**: Separate detection for humans and animals
- **Multiple Alert Types**: 
  - Sound alarms
  - Browser notifications
  - Visual alerts
- **Adjustable Sensitivity**: 10-level sensitivity control (1-10)
- **Live Camera Feed**: Simulated camera view with scanning animation
- **Alert Logging**: Complete history of all detections with timestamps
- **Statistics Dashboard**: Track total detections, human vs animal counts, and system uptime

### User Interface
- **Modern Dashboard**: Clean, responsive design that works on all devices
- **Real-time Status**: Visual indicators showing system status
- **Interactive Controls**: Easy-to-use buttons and settings
- **Export Functionality**: Download alert logs for record-keeping

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No server or installation required - runs entirely in the browser

### Installation

1. **Download the System**
   ```
   Download or clone the farmland-alarm-system folder
   ```

2. **Open the Application**
   - Navigate to the `farmland-alarm-system` folder
   - Double-click `index.html` to open in your default browser
   - Or right-click and select "Open with" your preferred browser

### First Time Setup

1. **Grant Notification Permission**
   - When prompted, click "Allow" to enable browser notifications
   - This allows the system to alert you even when the browser is minimized

2. **Configure Settings**
   - Adjust detection sensitivity (1-10)
   - Choose alert type (Sound, Notification, or Both)
   - Enable/disable human detection
   - Enable/disable animal detection

## 📖 How to Use

### Starting the System

1. **Click "Start Monitoring"**
   - The system status will change to "Active - Monitoring"
   - The camera feed will activate with a scanning animation
   - Detection will begin automatically

2. **Monitor the Dashboard**
   - Watch the camera feed for detection boxes
   - Check the alert log for new entries
   - View statistics in real-time

### Understanding Alerts

**Human Detection** (Orange Box)
- Indicates human presence detected
- Triggers immediate alarm
- Logged with timestamp

**Animal Detection** (Green Box)
- Indicates animal movement detected
- Triggers immediate alarm
- Logged with timestamp

### Adjusting Settings

**Sensitivity Control**
- **Low (1-3)**: Fewer false alarms, may miss some movements
- **Medium (4-7)**: Balanced detection (recommended)
- **High (8-10)**: Maximum detection, more frequent alerts

**Alert Types**
- **Sound Alarm**: Plays audio beep when detection occurs
- **Browser Notification**: Shows desktop notification
- **Both**: Combines sound and notification (recommended)

**Detection Filters**
- Uncheck "Detect Humans" to ignore human movements
- Uncheck "Detect Animals" to ignore animal movements
- Both can be enabled simultaneously

### Managing Alerts

**View Alert Log**
- All detections are logged with timestamps
- Color-coded by type (orange for humans, green for animals)
- Automatically scrolls to show latest alerts

**Clear Log**
- Click "Clear Log" button
- Confirm the action
- All log entries will be removed

**Export Log**
- Click "Export Log" button
- A text file will be downloaded
- Contains all alerts with timestamps
- Useful for record-keeping and analysis

### Stopping the System

1. Click "Stop Monitoring"
2. System status changes to "Inactive"
3. Detection stops but logs are preserved
4. Statistics remain visible

## 🎯 Use Cases

### Farm Protection
- Monitor crop fields for wildlife intrusion
- Detect unauthorized human entry
- Protect livestock from predators
- Night-time surveillance

### Security Applications
- Perimeter monitoring
- Entry point surveillance
- Trespasser detection
- Wildlife management

### Agricultural Management
- Track animal movement patterns
- Monitor feeding areas
- Identify problem zones
- Optimize fence placement

## 🔧 Technical Details

### System Architecture
```
farmland-alarm-system/
├── index.html          # Main application interface
├── css/
│   └── styles.css      # Styling and animations
├── js/
│   └── alarm-system.js # Core detection and alert logic
└── README.md           # Documentation
```

### Technologies Used
- **HTML5**: Structure and canvas for camera simulation
- **CSS3**: Modern styling with gradients and animations
- **JavaScript (ES6+)**: Core functionality and logic
- **Web Audio API**: Sound generation for alarms
- **Notification API**: Browser notifications
- **Canvas API**: Camera feed simulation

### Browser Compatibility
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

## 📊 Statistics Tracking

The system tracks:
- **Total Detections**: All movements detected
- **Human Detections**: Specific count of human movements
- **Animal Detections**: Specific count of animal movements
- **Uptime**: How long the system has been running

## 🔒 Privacy & Security

- **No Data Collection**: All processing happens locally in your browser
- **No Internet Required**: Works completely offline
- **No External Servers**: No data is sent anywhere
- **Privacy First**: Your farm monitoring stays private

## 🐛 Troubleshooting

### Notifications Not Working
- Check browser notification permissions
- Ensure notifications are not blocked in browser settings
- Try refreshing the page and allowing permissions again

### No Sound Alerts
- Check browser audio permissions
- Ensure device volume is not muted
- Some browsers require user interaction before playing audio

### Camera Feed Not Showing
- Refresh the page
- Check browser console for errors
- Ensure JavaScript is enabled

### System Not Detecting
- Verify system is in "Active" state
- Check sensitivity settings (try increasing)
- Ensure detection types are enabled

## 🔄 Future Enhancements

Potential features for future versions:
- Real camera integration using WebRTC
- Machine learning for improved detection accuracy
- Mobile app version
- Email/SMS alert integration
- Multiple camera support
- Cloud storage for logs
- Advanced analytics and reporting
- Integration with smart home systems

## 📝 Notes

### Simulation Mode
This version uses simulated motion detection for demonstration purposes. In a production environment, you would integrate:
- Real IP cameras or webcams
- Computer vision libraries (TensorFlow.js, OpenCV.js)
- Motion detection algorithms
- Object classification models

### Customization
The code is well-commented and modular, making it easy to:
- Adjust detection algorithms
- Modify alert behaviors
- Customize the user interface
- Add new features

## 🤝 Support

For issues or questions:
1. Check the troubleshooting section
2. Review the code comments in `alarm-system.js`
3. Ensure all files are in the correct directory structure

## 📄 License

This project is provided as-is for educational and demonstration purposes.

## 🎓 Learning Resources

To understand the code better:
- **HTML5 Canvas**: [MDN Canvas Tutorial](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API)
- **Web Audio API**: [MDN Audio Guide](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API)
- **Notification API**: [MDN Notifications](https://developer.mozilla.org/en-US/docs/Web/API/Notifications_API)

## 🌟 Best Practices

1. **Regular Monitoring**: Check the system periodically
2. **Log Review**: Review logs daily for patterns
3. **Sensitivity Adjustment**: Fine-tune based on your environment
4. **Backup Logs**: Export logs regularly for records
5. **Browser Updates**: Keep your browser updated for best performance

---

**Version**: 1.0.0  
**Last Updated**: May 2026  
**Status**: Production Ready (Simulation Mode)

For a production deployment with real cameras, additional hardware and software integration would be required.