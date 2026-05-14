"""
Farmland Alarm System - Camera Integration Module
This module provides integration with real cameras and motion detection
using OpenCV and other computer vision libraries.

Requirements:
    pip install opencv-python numpy pillow

Usage:
    python camera_integration.py
"""

import cv2
import numpy as np
from datetime import datetime
import json
import os


class MotionDetector:
    """
    Motion detection system for farmland monitoring.
    Detects movement in camera feed and triggers alerts.
    """
    
    def __init__(self, camera_id=0, sensitivity=50, min_area=500):
        """
        Initialize the motion detector.
        
        Args:
            camera_id (int): Camera device ID (0 for default webcam)
            sensitivity (int): Detection sensitivity (0-100)
            min_area (int): Minimum area in pixels to trigger detection
        """
        self.camera_id = camera_id
        self.sensitivity = sensitivity
        self.min_area = min_area
        self.cap = None
        self.background = None
        self.detection_log = []
        
    def initialize_camera(self):
        """Initialize the camera capture."""
        self.cap = cv2.VideoCapture(self.camera_id)
        if not self.cap.isOpened():
            raise Exception(f"Cannot open camera {self.camera_id}")
        
        # Set camera properties
        self.cap.set(cv2.CAP_PROP_FRAME_WIDTH, 640)
        self.cap.set(cv2.CAP_PROP_FRAME_HEIGHT, 480)
        
        print(f"Camera {self.camera_id} initialized successfully")
        
    def release_camera(self):
        """Release the camera resource."""
        if self.cap:
            self.cap.release()
        cv2.destroyAllWindows()
        
    def detect_motion(self, frame):
        """
        Detect motion in the given frame.
        
        Args:
            frame: Current video frame
            
        Returns:
            tuple: (motion_detected, contours, processed_frame)
        """
        # Convert to grayscale
        gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
        gray = cv2.GaussianBlur(gray, (21, 21), 0)
        
        # Initialize background if needed
        if self.background is None:
            self.background = gray
            return False, [], frame
        
        # Compute difference between current frame and background
        frame_delta = cv2.absdiff(self.background, gray)
        thresh = cv2.threshold(frame_delta, self.sensitivity, 255, cv2.THRESH_BINARY)[1]
        
        # Dilate the threshold image to fill in holes
        thresh = cv2.dilate(thresh, None, iterations=2)
        
        # Find contours
        contours, _ = cv2.findContours(thresh.copy(), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
        
        # Filter contours by area
        significant_contours = [c for c in contours if cv2.contourArea(c) > self.min_area]
        
        # Update background (slowly adapt to changes)
        self.background = cv2.addWeighted(self.background, 0.95, gray, 0.05, 0)
        
        return len(significant_contours) > 0, significant_contours, thresh
        
    def draw_detections(self, frame, contours):
        """
        Draw detection boxes on the frame.
        
        Args:
            frame: Video frame
            contours: List of detected contours
            
        Returns:
            frame: Frame with detection boxes drawn
        """
        for contour in contours:
            if cv2.contourArea(contour) < self.min_area:
                continue
                
            # Get bounding box
            (x, y, w, h) = cv2.boundingRect(contour)
            
            # Draw rectangle
            cv2.rectangle(frame, (x, y), (x + w, y + h), (0, 255, 0), 2)
            
            # Add label
            cv2.putText(frame, "MOTION DETECTED", (x, y - 10),
                       cv2.FONT_HERSHEY_SIMPLEX, 0.5, (0, 255, 0), 2)
        
        return frame
        
    def log_detection(self, detection_type="motion"):
        """
        Log a detection event.
        
        Args:
            detection_type (str): Type of detection (motion, human, animal)
        """
        timestamp = datetime.now().isoformat()
        log_entry = {
            "timestamp": timestamp,
            "type": detection_type,
            "camera_id": self.camera_id
        }
        self.detection_log.append(log_entry)
        
        # Save to file
        self.save_log()
        
        print(f"[{timestamp}] Detection logged: {detection_type}")
        
    def save_log(self, filename="detection_log.json"):
        """
        Save detection log to file.
        
        Args:
            filename (str): Output filename
        """
        with open(filename, 'w') as f:
            json.dump(self.detection_log, f, indent=2)
            
    def run(self, display=True):
        """
        Run the motion detection system.
        
        Args:
            display (bool): Whether to display the video feed
        """
        self.initialize_camera()
        
        print("Motion detection started. Press 'q' to quit.")
        
        try:
            while True:
                # Read frame
                ret, frame = self.cap.read()
                if not ret:
                    print("Failed to read frame")
                    break
                
                # Detect motion
                motion_detected, contours, thresh = self.detect_motion(frame)
                
                if motion_detected:
                    # Draw detections
                    frame = self.draw_detections(frame, contours)
                    
                    # Log detection
                    self.log_detection("motion")
                    
                    # Trigger alarm (implement your alarm logic here)
                    self.trigger_alarm()
                
                # Add timestamp to frame
                timestamp = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
                cv2.putText(frame, timestamp, (10, frame.shape[0] - 10),
                           cv2.FONT_HERSHEY_SIMPLEX, 0.5, (255, 255, 255), 1)
                
                # Display frame
                if display:
                    cv2.imshow("Farmland Alarm System", frame)
                    cv2.imshow("Threshold", thresh)
                
                # Check for quit
                if cv2.waitKey(1) & 0xFF == ord('q'):
                    break
                    
        finally:
            self.release_camera()
            print("Motion detection stopped")
            
    def trigger_alarm(self):
        """
        Trigger alarm when motion is detected.
        Implement your alarm logic here (sound, notification, etc.)
        """
        # This is a placeholder - implement actual alarm logic
        print("🚨 ALARM: Motion detected!")
        
        # You can add:
        # - Sound alerts
        # - Email notifications
        # - SMS alerts
        # - Push notifications
        # - Save snapshot
        pass


class ObjectDetector(MotionDetector):
    """
    Advanced object detection for identifying humans and animals.
    Uses pre-trained models for classification.
    """
    
    def __init__(self, camera_id=0, sensitivity=50, min_area=500):
        super().__init__(camera_id, sensitivity, min_area)
        self.human_cascade = None
        self.load_classifiers()
        
    def load_classifiers(self):
        """Load pre-trained classifiers for human detection."""
        try:
            # Load Haar Cascade for human detection
            cascade_path = cv2.data.haarcascades + 'haarcascade_fullbody.xml'
            self.human_cascade = cv2.CascadeClassifier(cascade_path)
            print("Human detection classifier loaded")
        except Exception as e:
            print(f"Warning: Could not load classifier: {e}")
            
    def detect_humans(self, frame):
        """
        Detect humans in the frame.
        
        Args:
            frame: Video frame
            
        Returns:
            list: List of detected human bounding boxes
        """
        if self.human_cascade is None:
            return []
            
        gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
        humans = self.human_cascade.detectMultiScale(gray, 1.1, 4)
        
        return humans
        
    def run_advanced(self, display=True):
        """
        Run advanced detection with human/animal classification.
        
        Args:
            display (bool): Whether to display the video feed
        """
        self.initialize_camera()
        
        print("Advanced detection started. Press 'q' to quit.")
        
        try:
            while True:
                ret, frame = self.cap.read()
                if not ret:
                    break
                
                # Detect motion
                motion_detected, contours, thresh = self.detect_motion(frame)
                
                if motion_detected:
                    # Detect humans
                    humans = self.detect_humans(frame)
                    
                    if len(humans) > 0:
                        # Draw human detections
                        for (x, y, w, h) in humans:
                            cv2.rectangle(frame, (x, y), (x + w, y + h), (0, 165, 255), 2)
                            cv2.putText(frame, "HUMAN", (x, y - 10),
                                       cv2.FONT_HERSHEY_SIMPLEX, 0.5, (0, 165, 255), 2)
                        
                        self.log_detection("human")
                        print("🚨 ALERT: Human detected!")
                    else:
                        # Assume animal if motion but no human detected
                        frame = self.draw_detections(frame, contours)
                        self.log_detection("animal")
                        print("🐾 ALERT: Animal detected!")
                    
                    self.trigger_alarm()
                
                # Add timestamp
                timestamp = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
                cv2.putText(frame, timestamp, (10, frame.shape[0] - 10),
                           cv2.FONT_HERSHEY_SIMPLEX, 0.5, (255, 255, 255), 1)
                
                if display:
                    cv2.imshow("Farmland Alarm System - Advanced", frame)
                
                if cv2.waitKey(1) & 0xFF == ord('q'):
                    break
                    
        finally:
            self.release_camera()
            print("Advanced detection stopped")


def main():
    """Main function to run the alarm system."""
    print("=" * 50)
    print("Farmland Alarm System - Camera Integration")
    print("=" * 50)
    print("\nSelect mode:")
    print("1. Basic Motion Detection")
    print("2. Advanced Detection (Human/Animal)")
    
    choice = input("\nEnter choice (1 or 2): ").strip()
    
    if choice == "1":
        detector = MotionDetector(camera_id=0, sensitivity=30, min_area=500)
        detector.run(display=True)
    elif choice == "2":
        detector = ObjectDetector(camera_id=0, sensitivity=30, min_area=500)
        detector.run_advanced(display=True)
    else:
        print("Invalid choice")


if __name__ == "__main__":
    main()

# Made with Bob



class VideoRecorder:
    """
    Video recording functionality for saving detection events.
    """
    
    def __init__(self, output_dir="recordings"):
        """
        Initialize video recorder.
        
        Args:
            output_dir (str): Directory to save recordings
        """
        self.output_dir = output_dir
        self.is_recording = False
        self.video_writer = None
        self.current_filename = None
        
        # Create output directory if it doesn't exist
        if not os.path.exists(output_dir):
            os.makedirs(output_dir)
            
    def start_recording(self, frame_width, frame_height, fps=20):
        """
        Start recording video.
        
        Args:
            frame_width (int): Width of video frame
            frame_height (int): Height of video frame
            fps (int): Frames per second
        """
        if self.is_recording:
            print("Already recording")
            return
            
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        self.current_filename = os.path.join(self.output_dir, f"detection_{timestamp}.avi")
        
        # Define codec and create VideoWriter
        fourcc = cv2.VideoWriter_fourcc(*'XVID')
        self.video_writer = cv2.VideoWriter(
            self.current_filename,
            fourcc,
            fps,
            (frame_width, frame_height)
        )
        
        self.is_recording = True
        print(f"📹 Recording started: {self.current_filename}")
        
    def write_frame(self, frame):
        """
        Write a frame to the video.
        
        Args:
            frame: Video frame to write
        """
        if self.is_recording and self.video_writer:
            self.video_writer.write(frame)
            
    def stop_recording(self):
        """Stop recording and save video."""
        if not self.is_recording:
            return
            
        if self.video_writer:
            self.video_writer.release()
            self.video_writer = None
            
        self.is_recording = False
        print(f"⏹️ Recording stopped: {self.current_filename}")
        
        # Get file size
        if os.path.exists(self.current_filename):
            size_mb = os.path.getsize(self.current_filename) / (1024 * 1024)
            print(f"   File size: {size_mb:.2f} MB")
            
        return self.current_filename
        
    def save_snapshot(self, frame, detection_type="motion"):
        """
        Save a single frame as snapshot.
        
        Args:
            frame: Frame to save
            detection_type (str): Type of detection
            
        Returns:
            str: Path to saved snapshot
        """
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        filename = os.path.join(self.output_dir, f"snapshot_{detection_type}_{timestamp}.jpg")
        
        cv2.imwrite(filename, frame)
        print(f"📸 Snapshot saved: {filename}")
        
        return filename


class AdvancedMotionDetector(MotionDetector):
    """
    Enhanced motion detector with recording capabilities.
    """
    
    def __init__(self, camera_id=0, sensitivity=50, min_area=500):
        super().__init__(camera_id, sensitivity, min_area)
        self.recorder = VideoRecorder()
        self.auto_record = True
        self.recording_duration = 30  # seconds
        self.recording_start_time = None
        
    def run_with_recording(self, display=True):
        """
        Run motion detection with automatic recording on detection.
        
        Args:
            display (bool): Whether to display video feed
        """
        self.initialize_camera()
        
        print("Motion detection with recording started. Press 'q' to quit.")
        print("Press 's' to take snapshot, 'r' to toggle recording")
        
        try:
            while True:
                ret, frame = self.cap.read()
                if not ret:
                    break
                
                # Detect motion
                motion_detected, contours, thresh = self.detect_motion(frame)
                
                if motion_detected:
                    # Draw detections
                    frame = self.draw_detections(frame, contours)
                    
                    # Log detection
                    self.log_detection("motion")
                    
                    # Auto-record on detection
                    if self.auto_record and not self.recorder.is_recording:
                        self.recorder.start_recording(
                            frame.shape[1],
                            frame.shape[0]
                        )
                        self.recording_start_time = datetime.now()
                    
                    # Save snapshot
                    self.recorder.save_snapshot(frame, "motion")
                
                # Write frame if recording
                if self.recorder.is_recording:
                    self.recorder.write_frame(frame)
                    
                    # Add recording indicator
                    cv2.circle(frame, (30, 30), 10, (0, 0, 255), -1)
                    cv2.putText(frame, "REC", (50, 35),
                               cv2.FONT_HERSHEY_SIMPLEX, 0.7, (0, 0, 255), 2)
                    
                    # Auto-stop after duration
                    if self.recording_start_time:
                        elapsed = (datetime.now() - self.recording_start_time).seconds
                        if elapsed >= self.recording_duration:
                            self.recorder.stop_recording()
                            self.recording_start_time = None
                
                # Add timestamp
                timestamp = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
                cv2.putText(frame, timestamp, (10, frame.shape[0] - 10),
                           cv2.FONT_HERSHEY_SIMPLEX, 0.5, (255, 255, 255), 1)
                
                # Display
                if display:
                    cv2.imshow("Farmland Alarm - Recording Enabled", frame)
                
                # Handle key presses
                key = cv2.waitKey(1) & 0xFF
                if key == ord('q'):
                    break
                elif key == ord('s'):
                    self.recorder.save_snapshot(frame, "manual")
                elif key == ord('r'):
                    if self.recorder.is_recording:
                        self.recorder.stop_recording()
                    else:
                        self.recorder.start_recording(frame.shape[1], frame.shape[0])
                        
        finally:
            if self.recorder.is_recording:
                self.recorder.stop_recording()
            self.release_camera()
            print("System stopped")


def main():
    """Main function with recording options."""
    print("=" * 50)
    print("Farmland Alarm System - Camera Integration")
    print("=" * 50)
    print("\nSelect mode:")
    print("1. Basic Motion Detection")
    print("2. Advanced Detection (Human/Animal)")
    print("3. Motion Detection with Recording")
    
    choice = input("\nEnter choice (1, 2, or 3): ").strip()
    
    if choice == "1":
        detector = MotionDetector(camera_id=0, sensitivity=30, min_area=500)
        detector.run(display=True)
    elif choice == "2":
        detector = ObjectDetector(camera_id=0, sensitivity=30, min_area=500)
        detector.run_advanced(display=True)
    elif choice == "3":
        detector = AdvancedMotionDetector(camera_id=0, sensitivity=30, min_area=500)
        print("\nRecording will auto-start on motion detection")
        print("Recordings saved to 'recordings/' folder")
        detector.run_with_recording(display=True)
    else:
        print("Invalid choice")


if __name__ == "__main__":
    main()
