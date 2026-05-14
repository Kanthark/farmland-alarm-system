# 📹 Recording & Snapshot Guide

Complete guide for using the video recording and snapshot features in the Farmland Alarm System.

## 🎯 Overview

The system now includes powerful recording capabilities to capture and save animal or human movement visualizations:

- **📸 Snapshots**: Capture still images of detections
- **🎥 Video Recording**: Record video clips of movement
- **💾 Auto-Recording**: Automatically record when motion is detected
- **📁 Recording Library**: View, download, and manage all recordings

## 🌐 Web-Based System Features

### Taking Snapshots

**Manual Snapshots:**
1. Start monitoring
2. Click **"📸 Take Snapshot"** button
3. Image is automatically downloaded to your Downloads folder
4. Snapshot is saved in the recordings library

**What Gets Captured:**
- Current camera feed view
- Any detection boxes visible
- Timestamp overlay
- System status

### Video Recording

**Manual Recording:**
1. Start monitoring
2. Click **"🎥 Start Recording"** button
3. Button changes to **"⏹️ Stop Recording"** (red)
4. Click again to stop and save

**Auto-Recording on Detection:**
1. Enable **"Auto-record on Detection"** checkbox (enabled by default)
2. When motion is detected, recording starts automatically
3. Records for 30 seconds
4. Automatically stops and saves

**Recording Features:**
- Records at 30 FPS for smooth playback
- WebM format (VP9 codec)
- Includes all detection overlays
- Timestamps embedded
- File size displayed after saving

### Viewing Recordings

**Access Recording Library:**
1. Click **"📁 View Recordings"** button
2. Counter shows total recordings and snapshots
3. Modal opens with grid view of all media

**Recording Library Features:**
- **Video Previews**: Play videos directly in browser
- **Image Previews**: View snapshots
- **Timestamps**: See when each was captured
- **File Sizes**: Check video file sizes
- **Download**: Re-download any recording
- **Delete**: Remove unwanted recordings

**Actions Available:**
- **Download**: Save to your computer
- **Delete**: Remove from library
- **Play**: Watch videos inline
- **View**: See full-size images

### Storage & Management

**Where Are Recordings Stored?**
- Stored in browser memory (IndexedDB)
- Automatically downloaded to Downloads folder
- Can be re-downloaded anytime from library

**Managing Storage:**
- Delete old recordings to free space
- Export important recordings
- Clear browser cache removes all recordings

## 🐍 Python System Features

### Recording with Real Cameras

**Start Recording Mode:**
```bash
python src/camera_integration.py
# Select option 3: Motion Detection with Recording
```

**Features:**
- Auto-records on motion detection
- Saves to `recordings/` folder
- Creates both videos and snapshots
- Timestamps in filenames

**Keyboard Controls:**
- **'s'**: Take manual snapshot
- **'r'**: Toggle recording on/off
- **'q'**: Quit and save

### Recording Output

**Video Files:**
- Format: AVI (XVID codec)
- Naming: `detection_YYYYMMDD_HHMMSS.avi`
- Location: `farmland-alarm-system/recordings/`
- Includes detection boxes and timestamps

**Snapshot Files:**
- Format: JPG
- Naming: `snapshot_[type]_YYYYMMDD_HHMMSS.jpg`
- Types: motion, human, animal, manual
- High quality images

### Customizing Recording Settings

**Edit camera_integration.py:**

```python
# Change recording duration (default 30 seconds)
detector.recording_duration = 60  # 60 seconds

# Change output directory
detector.recorder = VideoRecorder(output_dir="my_recordings")

# Disable auto-recording
detector.auto_record = False
```

**Video Quality Settings:**

```python
# In VideoRecorder.start_recording()
fps = 30  # Frames per second (higher = smoother)
fourcc = cv2.VideoWriter_fourcc(*'XVID')  # Codec
```

## 📊 Recording Statistics

### Web System
- Total recordings count displayed
- Separate counts for videos and snapshots
- File sizes shown for videos
- Timestamps for all media

### Python System
- Console output shows:
  - Recording start/stop times
  - File paths
  - File sizes
  - Detection counts

## 💡 Best Practices

### For Optimal Recording Quality

1. **Lighting**: Ensure good lighting for clear recordings
2. **Camera Position**: Position camera to cover target area
3. **Sensitivity**: Adjust to avoid false triggers
4. **Storage**: Regularly export and clear old recordings

### Storage Management

**Web System:**
- Browser storage is limited (typically 50-100 MB)
- Download important recordings
- Delete old recordings regularly
- Clear browser cache if needed

**Python System:**
- Videos can be large (1-5 MB per 30 seconds)
- Monitor disk space
- Archive old recordings
- Use external storage for long-term

### Recording Tips

1. **Test First**: Test recording before deployment
2. **Auto-Record**: Enable for hands-free operation
3. **Manual Snapshots**: Use for specific events
4. **Regular Review**: Check recordings daily
5. **Backup**: Keep copies of important recordings

## 🔧 Troubleshooting

### Web System Issues

**Recording Not Starting:**
- Check if monitoring is active
- Ensure browser supports MediaRecorder API
- Try different browser (Chrome/Firefox recommended)
- Check browser console for errors

**Recordings Not Saving:**
- Check browser storage quota
- Clear old recordings
- Check Downloads folder permissions
- Try incognito mode

**Poor Video Quality:**
- Increase canvas resolution
- Check system performance
- Close other browser tabs
- Reduce recording duration

### Python System Issues

**Recording Fails:**
```bash
# Check OpenCV installation
pip install --upgrade opencv-python

# Verify codec support
python -c "import cv2; print(cv2.VideoWriter_fourcc(*'XVID'))"
```

**Large File Sizes:**
- Reduce FPS (frames per second)
- Use different codec (H264)
- Reduce resolution
- Shorten recording duration

**Snapshots Not Saving:**
- Check folder permissions
- Verify disk space
- Check file path
- Ensure OpenCV is installed

## 📱 Advanced Features

### Exporting Recordings

**Web System:**
1. Open recordings library
2. Click download on each recording
3. Files saved to Downloads folder
4. Organize in your file system

**Python System:**
- Files already saved to disk
- Copy from `recordings/` folder
- Use file manager to organize
- Create backups regularly

### Batch Operations

**Delete Multiple Recordings:**
- Currently: Delete one at a time
- Future: Batch delete feature planned

**Download All:**
- Currently: Download individually
- Future: Bulk download planned

### Integration Options

**Email Recordings:**
- Use email client to send files
- Attach downloaded recordings
- Include timestamps in subject

**Cloud Storage:**
- Upload to Google Drive
- Sync with Dropbox
- Use OneDrive
- Backup to cloud automatically

**Security Cameras:**
- Integrate with NVR systems
- Connect to security platforms
- Use with existing camera networks

## 🎓 Use Cases

### Farm Monitoring
- Record animal intrusions
- Document crop damage
- Track wildlife patterns
- Evidence for insurance claims

### Security Applications
- Record trespassing events
- Document unauthorized access
- Create incident reports
- Legal evidence collection

### Research & Analysis
- Study animal behavior
- Analyze movement patterns
- Time-lapse documentation
- Scientific research data

## 📈 Future Enhancements

Planned features:
- Cloud storage integration
- Real-time streaming
- Mobile app access
- AI-powered highlights
- Motion tracking
- Multi-camera support
- Scheduled recording
- Email/SMS with attachments

## 🔒 Privacy & Security

**Data Protection:**
- All recordings stored locally
- No cloud upload without permission
- User controls all data
- Delete anytime

**Best Practices:**
- Secure your recordings folder
- Use strong passwords
- Regular backups
- Encrypt sensitive recordings

## 📞 Support

**Common Questions:**

**Q: How long can I record?**
A: Web: Limited by browser storage. Python: Limited by disk space.

**Q: What format are recordings?**
A: Web: WebM (VP9). Python: AVI (XVID).

**Q: Can I edit recordings?**
A: Yes, use video editing software after download.

**Q: Are recordings compressed?**
A: Yes, using efficient codecs to save space.

**Q: Can I share recordings?**
A: Yes, download and share via email or cloud storage.

---

**Version**: 2.0.0  
**Last Updated**: May 2026  
**Feature Status**: Production Ready

For more information, see the main README.md file.