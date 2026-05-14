# 📁 Recordings Folder

This folder stores all video recordings and snapshots captured by the Python-based camera system.

## 📂 Folder Structure

```
recordings/
├── detection_YYYYMMDD_HHMMSS.avi    # Video recordings
├── snapshot_motion_YYYYMMDD_HHMMSS.jpg    # Motion snapshots
├── snapshot_human_YYYYMMDD_HHMMSS.jpg     # Human detection snapshots
├── snapshot_animal_YYYYMMDD_HHMMSS.jpg    # Animal detection snapshots
└── snapshot_manual_YYYYMMDD_HHMMSS.jpg    # Manual snapshots
```

## 📝 File Naming Convention

### Video Files
- **Format**: `detection_YYYYMMDD_HHMMSS.avi`
- **Example**: `detection_20260514_103045.avi`
- **Meaning**: Detection recorded on May 14, 2026 at 10:30:45

### Snapshot Files
- **Format**: `snapshot_[type]_YYYYMMDD_HHMMSS.jpg`
- **Types**:
  - `motion` - General motion detected
  - `human` - Human detected
  - `animal` - Animal detected
  - `manual` - Manually captured
- **Example**: `snapshot_human_20260514_103045.jpg`

## 💾 Storage Information

- **Video Format**: AVI (XVID codec)
- **Image Format**: JPEG
- **Typical Sizes**:
  - Videos: 1-5 MB per 30 seconds
  - Snapshots: 50-200 KB each

## 🔧 Management

### Viewing Recordings
- Use any video player (VLC, Windows Media Player, etc.)
- View images with any image viewer

### Organizing
- Create subfolders by date
- Archive old recordings
- Backup important files

### Cleanup
- Regularly review and delete old files
- Keep only important recordings
- Archive to external storage

## ⚠️ Important Notes

1. **Backup**: This folder is not automatically backed up
2. **Space**: Monitor disk space regularly
3. **Privacy**: Secure this folder if it contains sensitive data
4. **Retention**: Set a retention policy for recordings

## 📊 Recommended Practices

- Review recordings weekly
- Delete unnecessary files monthly
- Backup important recordings to cloud/external drive
- Organize by date or event type
- Document significant events

---

**Note**: Web-based system recordings are stored in browser memory, not in this folder.