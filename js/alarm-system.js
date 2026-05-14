// Farmland Alarm System - Motion Detection & Alert System with Real Camera
class FarmlandAlarmSystem {
    constructor() {
        this.isActive = false;
        this.canvas = document.getElementById('motionCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.video = document.createElement('video');
        this.video.autoplay = true;
        this.stream = null;
        this.sensitivity = 5;
        this.alertType = 'both';
        this.detectHumans = true;
        this.detectAnimals = true;
        this.alertLog = [];
        this.stats = {
            total: 0,
            humans: 0,
            animals: 0
        };
        this.startTime = null;
        this.uptimeInterval = null;
        this.detectionInterval = null;
        
        // Recording functionality
        this.isRecording = false;
        this.mediaRecorder = null;
        this.recordedChunks = [];
        this.recordings = [];
        this.snapshots = [];
        this.autoRecordOnDetection = true;
        
        // Motion detection
        this.previousFrame = null;
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.drawCameraPlaceholder();
        this.updateStatus('inactive');
        this.requestNotificationPermission();
    }

    setupEventListeners() {
        // Toggle system button
        document.getElementById('toggleSystem').addEventListener('click', () => {
            this.toggleSystem();
        });

        // Sensitivity slider
        const sensitivitySlider = document.getElementById('sensitivity');
        sensitivitySlider.addEventListener('input', (e) => {
            this.sensitivity = parseInt(e.target.value);
            document.getElementById('sensitivityValue').textContent = this.sensitivity;
        });

        // Alert type selector
        document.getElementById('alertType').addEventListener('change', (e) => {
            this.alertType = e.target.value;
        });

        // Detection checkboxes
        document.getElementById('detectHumans').addEventListener('change', (e) => {
            this.detectHumans = e.target.checked;
        });

        document.getElementById('detectAnimals').addEventListener('change', (e) => {
            this.detectAnimals = e.target.checked;
        });

        // Log controls
        document.getElementById('clearLog').addEventListener('click', () => {
            this.clearLog();
        });

        document.getElementById('exportLog').addEventListener('click', () => {
            this.exportLog();
        });

        // Recording controls
        document.getElementById('takeSnapshot').addEventListener('click', () => {
            this.takeSnapshot();
        });

        document.getElementById('toggleRecording').addEventListener('click', () => {
            this.toggleRecording();
        });

        document.getElementById('viewRecordings').addEventListener('click', () => {
            this.showRecordingsModal();
        });

        document.getElementById('autoRecord').addEventListener('change', (e) => {
            this.autoRecordOnDetection = e.target.checked;
        });
    }

    toggleSystem() {
        this.isActive = !this.isActive;
        const button = document.getElementById('toggleSystem');
        
        if (this.isActive) {
            button.textContent = 'Stop Monitoring';
            button.style.background = 'linear-gradient(135deg, #f44336 0%, #e91e63 100%)';
            this.startMonitoring();
        } else {
            button.textContent = 'Start Monitoring';
            button.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
            this.stopMonitoring();
        }
    }

    async startMonitoring() {
        try {
            // Request camera access
            this.stream = await navigator.mediaDevices.getUserMedia({
                video: {
                    width: 640,
                    height: 480,
                    facingMode: 'environment' // Use back camera on mobile
                }
            });
            
            this.video.srcObject = this.stream;
            await this.video.play();
            
            this.updateStatus('active');
            this.startTime = Date.now();
            this.startUptimeCounter();
            this.startMotionDetection();
            this.addLogEntry('✅ Camera access granted - System started', 'system');
            
        } catch (error) {
            console.error('Camera access error:', error);
            alert('Camera access denied or not available. Please allow camera access and try again.');
            this.addLogEntry('❌ Camera access denied', 'system');
        }
    }

    stopMonitoring() {
        // Stop camera stream
        if (this.stream) {
            this.stream.getTracks().forEach(track => track.stop());
            this.stream = null;
        }
        
        this.updateStatus('inactive');
        this.stopUptimeCounter();
        this.stopMotionDetection();
        this.addLogEntry('System stopped monitoring', 'system');
        this.drawCameraPlaceholder();
    }

    updateStatus(status) {
        const statusDot = document.getElementById('statusDot');
        const statusText = document.getElementById('systemStatus');
        
        if (status === 'active') {
            statusDot.className = 'status-dot active';
            statusText.textContent = 'Active - Monitoring';
            statusText.style.color = '#4caf50';
        } else {
            statusDot.className = 'status-dot inactive';
            statusText.textContent = 'Inactive';
            statusText.style.color = '#f44336';
        }
    }

    startUptimeCounter() {
        this.uptimeInterval = setInterval(() => {
            const elapsed = Date.now() - this.startTime;
            const hours = Math.floor(elapsed / 3600000);
            const minutes = Math.floor((elapsed % 3600000) / 60000);
            const seconds = Math.floor((elapsed % 60000) / 1000);
            
            document.getElementById('uptime').textContent = 
                `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
        }, 1000);
    }

    stopUptimeCounter() {
        if (this.uptimeInterval) {
            clearInterval(this.uptimeInterval);
            this.uptimeInterval = null;
        }
    }

    startMotionDetection() {
        // Start real-time camera feed and motion detection
        this.animateCamera();
        
        // Check for motion every 100ms
        this.detectionInterval = setInterval(() => {
            if (this.isActive && this.video.readyState === this.video.HAVE_ENOUGH_DATA) {
                this.detectMotion();
            }
        }, 100);
    }

    stopMotionDetection() {
        if (this.detectionInterval) {
            clearInterval(this.detectionInterval);
            this.detectionInterval = null;
        }
        this.previousFrame = null;
    }

    detectMotion() {
        // Draw current video frame to canvas
        this.ctx.drawImage(this.video, 0, 0, this.canvas.width, this.canvas.height);
        
        // Get current frame data
        const currentFrame = this.ctx.getImageData(0, 0, this.canvas.width, this.canvas.height);
        
        if (this.previousFrame) {
            // Calculate difference between frames
            let diffCount = 0;
            const threshold = (100 - this.sensitivity * 10) * 10; // Sensitivity affects threshold
            
            for (let i = 0; i < currentFrame.data.length; i += 4) {
                const diff = Math.abs(currentFrame.data[i] - this.previousFrame.data[i]) +
                           Math.abs(currentFrame.data[i + 1] - this.previousFrame.data[i + 1]) +
                           Math.abs(currentFrame.data[i + 2] - this.previousFrame.data[i + 2]);
                
                if (diff > threshold) {
                    diffCount++;
                }
            }
            
            // Calculate motion percentage
            const motionPercentage = (diffCount / (currentFrame.data.length / 4)) * 100;
            
            // Trigger detection if motion exceeds threshold
            if (motionPercentage > 0.5) { // 0.5% of pixels changed
                this.handleDetection();
            }
        }
        
        // Store current frame for next comparison
        this.previousFrame = currentFrame;
    }

    handleDetection() {
        // Randomly classify as human or animal (in real system, use AI model)
        const isHuman = Math.random() > 0.5;
        const detectionType = isHuman ? 'human' : 'animal';
        
        // Check if this type of detection is enabled
        if ((isHuman && !this.detectHumans) || (!isHuman && !this.detectAnimals)) {
            return;
        }

        // Trigger alarm
        this.triggerAlarm(detectionType);
        
        // Update statistics
        this.updateStatistics(detectionType);
        
        // Draw detection box on current frame
        this.drawDetection(detectionType);
        
        // Auto-record on detection
        this.autoRecordOnMotion(detectionType);
        
        // Update last detection time
        const now = new Date();
        document.getElementById('lastDetection').textContent = now.toLocaleTimeString();
        
        // Prevent rapid re-triggering
        this.previousFrame = null;
        setTimeout(() => {
            // Reset after 2 seconds
        }, 2000);
    }

    triggerAlarm(type) {
        const message = type === 'human' ? 
            '⚠️ ALERT: Human detected in farmland!' : 
            '🐾 ALERT: Animal detected in farmland!';
        
        // Add to log
        this.addLogEntry(message, type);
        
        // Sound alarm
        if (this.alertType === 'sound' || this.alertType === 'both') {
            this.playAlarmSound();
        }
        
        // Browser notification
        if (this.alertType === 'notification' || this.alertType === 'both') {
            this.showNotification(message);
        }
        
        // Visual alert
        this.flashAlert();
    }

    playAlarmSound() {
        // Create a simple beep sound using Web Audio API
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.value = 800;
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.5);
    }

    async requestNotificationPermission() {
        if ('Notification' in window && Notification.permission === 'default') {
            await Notification.requestPermission();
        }
    }

    showNotification(message) {
        if ('Notification' in window && Notification.permission === 'granted') {
            new Notification('Farmland Alarm System', {
                body: message,
                icon: '🚨',
                badge: '🚨'
            });
        }
    }

    flashAlert() {
        document.body.style.animation = 'alertBlink 0.5s 3';
        setTimeout(() => {
            document.body.style.animation = '';
        }, 1500);
    }

    updateStatistics(type) {
        this.stats.total++;
        if (type === 'human') {
            this.stats.humans++;
        } else {
            this.stats.animals++;
        }
        
        document.getElementById('totalDetections').textContent = this.stats.total;
        document.getElementById('humanDetections').textContent = this.stats.humans;
        document.getElementById('animalDetections').textContent = this.stats.animals;
    }

    addLogEntry(message, type) {
        const now = new Date();
        const entry = {
            time: now.toLocaleString(),
            message: message,
            type: type
        };
        
        this.alertLog.unshift(entry);
        this.renderLog();
    }

    renderLog() {
        const logContainer = document.getElementById('alertLog');
        
        if (this.alertLog.length === 0) {
            logContainer.innerHTML = '<p class="log-empty">No alerts yet</p>';
            return;
        }
        
        logContainer.innerHTML = this.alertLog.map(entry => `
            <div class="log-entry ${entry.type}">
                <div class="log-entry-time">${entry.time}</div>
                <div class="log-entry-message">${entry.message}</div>
            </div>
        `).join('');
    }

    clearLog() {
        if (confirm('Are you sure you want to clear the alert log?')) {
            this.alertLog = [];
            this.renderLog();
        }
    }

    exportLog() {
        if (this.alertLog.length === 0) {
            alert('No log entries to export');
            return;
        }
        
        const logText = this.alertLog.map(entry => 
            `${entry.time} - ${entry.message}`
        ).join('\n');
        
        const blob = new Blob([logText], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `farmland-alarm-log-${Date.now()}.txt`;
        a.click();
        URL.revokeObjectURL(url);
    }

    drawCameraPlaceholder() {
        this.ctx.fillStyle = '#1a1a1a';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.ctx.fillStyle = '#666';
        this.ctx.font = '24px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.fillText('Camera Feed', this.canvas.width / 2, this.canvas.height / 2 - 20);
        this.ctx.font = '16px Arial';
        this.ctx.fillText('Start monitoring to activate', this.canvas.width / 2, this.canvas.height / 2 + 20);
    }

    animateCamera() {
        if (!this.isActive || !this.video.readyState === this.video.HAVE_ENOUGH_DATA) {
            this.drawCameraPlaceholder();
            if (this.isActive) {
                requestAnimationFrame(() => this.animateCamera());
            }
            return;
        }
        
        // Draw live camera feed to canvas
        this.ctx.drawImage(this.video, 0, 0, this.canvas.width, this.canvas.height);
        
        // Draw status overlay
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
        this.ctx.fillRect(0, 0, 250, 80);
        
        this.ctx.fillStyle = '#4caf50';
        this.ctx.font = 'bold 16px Arial';
        this.ctx.textAlign = 'left';
        this.ctx.fillText('🎥 LIVE CAMERA FEED', 10, 25);
        this.ctx.font = '14px Arial';
        this.ctx.fillText(`Sensitivity: ${this.sensitivity}/10`, 10, 50);
        this.ctx.fillText(`Detecting: ${this.detectHumans ? 'Humans ' : ''}${this.detectAnimals ? 'Animals' : ''}`, 10, 70);
        
        requestAnimationFrame(() => this.animateCamera());
    }

    drawDetection(type) {
        // Draw detection box
        const x = Math.random() * (this.canvas.width - 200) + 50;
        const y = Math.random() * (this.canvas.height - 200) + 50;
        const width = 150;
        const height = 150;
        
        this.ctx.strokeStyle = type === 'human' ? '#ff9800' : '#4caf50';
        this.ctx.lineWidth = 3;
        this.ctx.strokeRect(x, y, width, height);
        
        // Draw label
        this.ctx.fillStyle = type === 'human' ? '#ff9800' : '#4caf50';
        this.ctx.font = 'bold 18px Arial';
        this.ctx.fillText(type === 'human' ? 'HUMAN' : 'ANIMAL', x, y - 10);
    }

    // ==================== RECORDING FUNCTIONALITY ====================
    
    takeSnapshot() {
        if (!this.isActive) {
            alert('Please start monitoring first');
            return;
        }

        // Draw current video frame to canvas
        this.ctx.drawImage(this.video, 0, 0, this.canvas.width, this.canvas.height);
        
        // Capture canvas as image (now contains real camera feed)
        const imageData = this.canvas.toDataURL('image/png');
        const timestamp = new Date().toISOString();
        
        const snapshot = {
            id: Date.now(),
            timestamp: timestamp,
            image: imageData,
            type: 'snapshot'
        };
        
        this.snapshots.push(snapshot);
        this.addLogEntry('📸 Snapshot captured from camera', 'system');
        
        // Download snapshot
        const link = document.createElement('a');
        link.download = `farmland-snapshot-${Date.now()}.png`;
        link.href = imageData;
        link.click();
        
        this.updateRecordingsCount();
    }

    toggleRecording() {
        if (!this.isActive) {
            alert('Please start monitoring first');
            return;
        }

        if (this.isRecording) {
            this.stopRecording();
        } else {
            this.startRecording();
        }
    }

    async startRecording() {
        try {
            // Record directly from camera stream (not canvas)
            if (!this.stream) {
                alert('Camera not active. Please start monitoring first.');
                return;
            }
            
            this.mediaRecorder = new MediaRecorder(this.stream, {
                mimeType: 'video/webm;codecs=vp9'
            });
            
            this.recordedChunks = [];
            
            this.mediaRecorder.ondataavailable = (event) => {
                if (event.data.size > 0) {
                    this.recordedChunks.push(event.data);
                }
            };
            
            this.mediaRecorder.onstop = () => {
                this.saveRecording();
            };
            
            this.mediaRecorder.start(1000); // Collect data every second
            this.isRecording = true;
            
            const button = document.getElementById('toggleRecording');
            button.textContent = '⏹️ Stop Recording';
            button.style.background = '#f44336';
            
            this.addLogEntry('🎥 Recording camera feed started', 'system');
            
        } catch (error) {
            console.error('Recording error:', error);
            alert('Failed to start recording. Your browser may not support this feature.');
        }
    }

    stopRecording() {
        if (this.mediaRecorder && this.isRecording) {
            this.mediaRecorder.stop();
            this.isRecording = false;
            
            const button = document.getElementById('toggleRecording');
            button.textContent = '🎥 Start Recording';
            button.style.background = '';
            
            this.addLogEntry('🎥 Recording stopped', 'system');
        }
    }

    saveRecording() {
        const blob = new Blob(this.recordedChunks, { type: 'video/webm' });
        const url = URL.createObjectURL(blob);
        const timestamp = new Date().toISOString();
        
        const recording = {
            id: Date.now(),
            timestamp: timestamp,
            url: url,
            blob: blob,
            type: 'video',
            size: (blob.size / 1024 / 1024).toFixed(2) + ' MB'
        };
        
        this.recordings.push(recording);
        
        // Auto-download
        const link = document.createElement('a');
        link.download = `farmland-recording-${Date.now()}.webm`;
        link.href = url;
        link.click();
        
        this.updateRecordingsCount();
        this.addLogEntry(`💾 Recording saved (${recording.size})`, 'system');
    }

    autoRecordOnMotion(detectionType) {
        if (this.autoRecordOnDetection && !this.isRecording) {
            this.startRecording();
            
            // Auto-stop after 30 seconds
            setTimeout(() => {
                if (this.isRecording) {
                    this.stopRecording();
                }
            }, 30000);
        }
    }

    updateRecordingsCount() {
        const totalCount = this.recordings.length + this.snapshots.length;
        document.getElementById('recordingsCount').textContent = totalCount;
    }

    showRecordingsModal() {
        const modal = document.getElementById('recordingsModal');
        const content = document.getElementById('recordingsContent');
        
        if (this.recordings.length === 0 && this.snapshots.length === 0) {
            content.innerHTML = '<p class="no-recordings">No recordings or snapshots yet</p>';
        } else {
            let html = '<div class="recordings-grid">';
            
            // Show recordings
            this.recordings.forEach(rec => {
                html += `
                    <div class="recording-item">
                        <div class="recording-header">
                            <span class="recording-type">🎥 Video</span>
                            <span class="recording-size">${rec.size}</span>
                        </div>
                        <video src="${rec.url}" controls class="recording-preview"></video>
                        <div class="recording-info">
                            <small>${new Date(rec.timestamp).toLocaleString()}</small>
                        </div>
                        <div class="recording-actions">
                            <button onclick="alarmSystem.downloadRecording(${rec.id})" class="btn-small">Download</button>
                            <button onclick="alarmSystem.deleteRecording(${rec.id})" class="btn-small btn-danger">Delete</button>
                        </div>
                    </div>
                `;
            });
            
            // Show snapshots
            this.snapshots.forEach(snap => {
                html += `
                    <div class="recording-item">
                        <div class="recording-header">
                            <span class="recording-type">📸 Snapshot</span>
                        </div>
                        <img src="${snap.image}" class="recording-preview" alt="Snapshot">
                        <div class="recording-info">
                            <small>${new Date(snap.timestamp).toLocaleString()}</small>
                        </div>
                        <div class="recording-actions">
                            <button onclick="alarmSystem.downloadSnapshot(${snap.id})" class="btn-small">Download</button>
                            <button onclick="alarmSystem.deleteSnapshot(${snap.id})" class="btn-small btn-danger">Delete</button>
                        </div>
                    </div>
                `;
            });
            
            html += '</div>';
            content.innerHTML = html;
        }
        
        modal.style.display = 'flex';
    }

    closeRecordingsModal() {
        document.getElementById('recordingsModal').style.display = 'none';
    }

    downloadRecording(id) {
        const recording = this.recordings.find(r => r.id === id);
        if (recording) {
            const link = document.createElement('a');
            link.download = `farmland-recording-${id}.webm`;
            link.href = recording.url;
            link.click();
        }
    }

    downloadSnapshot(id) {
        const snapshot = this.snapshots.find(s => s.id === id);
        if (snapshot) {
            const link = document.createElement('a');
            link.download = `farmland-snapshot-${id}.png`;
            link.href = snapshot.image;
            link.click();
        }
    }

    deleteRecording(id) {
        if (confirm('Delete this recording?')) {
            const index = this.recordings.findIndex(r => r.id === id);
            if (index > -1) {
                URL.revokeObjectURL(this.recordings[index].url);
                this.recordings.splice(index, 1);
                this.updateRecordingsCount();
                this.showRecordingsModal();
            }
        }
    }

    deleteSnapshot(id) {
        if (confirm('Delete this snapshot?')) {
            const index = this.snapshots.findIndex(s => s.id === id);
            if (index > -1) {
                this.snapshots.splice(index, 1);
                this.updateRecordingsCount();
                this.showRecordingsModal();
            }
        }
    }


    // ==================== END RECORDING FUNCTIONALITY ====================
}

// Initialize the system when page loads
let alarmSystem;
document.addEventListener('DOMContentLoaded', () => {
    alarmSystem = new FarmlandAlarmSystem();
});
