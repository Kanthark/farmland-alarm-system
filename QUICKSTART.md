# 🚀 Quick Start Guide - Farmland Alarm System

Get your farmland alarm system up and running in minutes!

## 🎯 Option 1: Web-Based System (Recommended for Testing)

### Step 1: Open the Application
1. Navigate to the `farmland-alarm-system` folder
2. Double-click `index.html`
3. The system will open in your default web browser

### Step 2: Grant Permissions
- Click "Allow" when prompted for notifications
- This enables desktop alerts

### Step 3: Start Monitoring
1. Click the **"Start Monitoring"** button
2. Watch the camera feed activate
3. The system will simulate motion detection

### Step 4: Configure Settings
- **Sensitivity**: Adjust slider (1-10) - Higher = more detections
- **Alert Type**: Choose Sound, Notification, or Both
- **Detection Types**: Enable/disable human or animal detection

### Step 5: Monitor Alerts
- Check the Alert Log for detections
- View Statistics dashboard
- Export logs for record-keeping

**That's it! You're now monitoring your farmland! 🎉**

---

## 🐍 Option 2: Python-Based Real Camera System

For production use with actual cameras.

### Prerequisites
- Python 3.7 or higher
- Webcam or IP camera
- Windows/Linux/Mac OS

### Installation

#### Step 1: Install Python
Download from [python.org](https://www.python.org/downloads/)

#### Step 2: Install Dependencies
Open terminal/command prompt in the `farmland-alarm-system` folder:

```bash
pip install -r requirements.txt
```

This installs:
- OpenCV (computer vision)
- NumPy (numerical processing)
- Pillow (image processing)

#### Step 3: Run the System

**Basic Motion Detection:**
```bash
python src/camera_integration.py
```
Then select option `1`

**Advanced Detection (Human/Animal):**
```bash
python src/camera_integration.py
```
Then select option `2`

#### Step 4: Using the Camera System

1. **Camera Window Opens**: Shows live feed
2. **Motion Detection**: Green boxes appear around movement
3. **Human Detection**: Orange boxes for humans
4. **Logs**: Saved to `detection_log.json`
5. **Quit**: Press 'q' key

### Troubleshooting Python Version

**Camera Not Found:**
```python
# Edit camera_integration.py line 23
# Change camera_id from 0 to 1 or 2
detector = MotionDetector(camera_id=1)
```

**Import Errors:**
```bash
# Reinstall dependencies
pip install --upgrade opencv-python numpy pillow
```

**Permission Denied:**
- Windows: Run as Administrator
- Linux/Mac: Check camera permissions

---

## 📱 Quick Feature Guide

### Web System Features
✅ Simulated motion detection  
✅ Browser notifications  
✅ Sound alarms  
✅ Alert logging  
✅ Statistics tracking  
✅ Export logs  
✅ No installation needed  

### Python System Features
✅ Real camera integration  
✅ Actual motion detection  
✅ Human/animal classification  
✅ Multiple camera support  
✅ JSON log files  
✅ Customizable sensitivity  

---

## 🎨 Customization Tips

### Adjust Detection Sensitivity

**Web System:**
- Use the slider (1-10)
- Higher = more sensitive

**Python System:**
```python
# Edit camera_integration.py
detector = MotionDetector(
    camera_id=0,
    sensitivity=30,    # Lower = more sensitive (0-100)
    min_area=500       # Minimum pixels to detect
)
```

### Change Alert Sounds

**Web System:**
Edit `js/alarm-system.js` line 186:
```javascript
oscillator.frequency.value = 800;  // Change frequency
```

### Modify Detection Area

**Python System:**
```python
# Adjust min_area parameter
min_area=1000  # Larger objects only
min_area=200   # Smaller objects too
```

---

## 📊 Understanding the Dashboard

### Status Indicators
- 🟢 **Green Dot**: System active and monitoring
- 🔴 **Red Dot**: System inactive
- **Uptime**: Shows how long system has been running

### Alert Log Colors
- 🟠 **Orange**: Human detection
- 🟢 **Green**: Animal detection
- ⚪ **Gray**: System messages

### Statistics
- **Total Detections**: All movements
- **Human Detections**: Specific human count
- **Animal Detections**: Specific animal count
- **Uptime**: Running time

---

## 🔧 Common Issues & Solutions

### Issue: No Detections Happening
**Solution:**
- Increase sensitivity
- Check detection types are enabled
- Ensure system is "Active"

### Issue: Too Many False Alarms
**Solution:**
- Decrease sensitivity
- Increase minimum detection area (Python)
- Adjust camera angle

### Issue: Notifications Not Working
**Solution:**
- Check browser permissions
- Allow notifications when prompted
- Check system notification settings

### Issue: Camera Feed Black (Python)
**Solution:**
- Check camera is connected
- Try different camera_id (0, 1, 2)
- Verify camera permissions

---

## 💡 Pro Tips

1. **Optimal Sensitivity**: Start at 5, adjust based on results
2. **Night Mode**: Increase sensitivity for low-light conditions
3. **Regular Logs**: Export logs weekly for analysis
4. **Multiple Cameras**: Run multiple Python instances with different camera_id
5. **Testing**: Use "Both" alert type for comprehensive monitoring

---

## 📞 Next Steps

### For Testing
✅ Use the web-based system  
✅ Experiment with settings  
✅ Review the README.md for details  

### For Production
✅ Set up Python system with real cameras  
✅ Configure sensitivity for your environment  
✅ Set up automated log backups  
✅ Consider adding email/SMS alerts  

---

## 🎓 Learning More

- **Full Documentation**: See `README.md`
- **Code Comments**: Check `alarm-system.js` and `camera_integration.py`
- **Customization**: All code is well-commented for modifications

---

**Need Help?** Review the troubleshooting section in README.md

**Ready to Deploy?** Follow the production setup guide in README.md

---

*Happy Monitoring! Your farmland is now protected! 🌾🚨*