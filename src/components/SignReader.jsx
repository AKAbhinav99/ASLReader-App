import React, { useRef, useEffect, useState } from 'react';
// Mediapipe is loaded via CDN in index.html
const { Camera, Hands, HAND_CONNECTIONS, drawConnectors, drawLandmarks } = window;
import * as fp from 'fingerpose';
import { aslGestures } from '../GestureLogic';

export const SignReader = ({ onSignDetected }) => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [isReady, setIsReady] = useState(false);
  
  useEffect(() => {
    const videoElement = videoRef.current;
    const canvasElement = canvasRef.current;
    const canvasCtx = canvasElement.getContext('2d');
    
    // Initialize FingerPose Estimator
    const GE = new fp.GestureEstimator(aslGestures);

    const hands = new Hands({
      locateFile: (file) => {
        return `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`;
      }
    });

    hands.setOptions({
      maxNumHands: 1,
      modelComplexity: 1,
      minDetectionConfidence: 0.7,
      minTrackingConfidence: 0.7
    });

    hands.onResults((results) => {
      canvasCtx.save();
      canvasCtx.clearRect(0, 0, canvasElement.width, canvasElement.height);
      
      // Draw video frame to canvas
      canvasCtx.drawImage(
        results.image, 0, 0, canvasElement.width, canvasElement.height
      );

      if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
        for (const landmarks of results.multiHandLandmarks) {
          drawConnectors(canvasCtx, landmarks, HAND_CONNECTIONS, { color: '#00FF00', lineWidth: 3 });
          drawLandmarks(canvasCtx, landmarks, { color: '#FF0000', lineWidth: 2, radius: 3 });
          
          // Format landmarks for fingerpose
          // Fingerpose expects an array of [x, y, z] arrays
          const fpLandmarks = landmarks.map(lm => [lm.x * canvasElement.width, lm.y * canvasElement.height, lm.z * 100]);
          
          const est = GE.estimate(fpLandmarks, 8.5); // Minimum confidence 8.5
          
          if (est.gestures.length > 0) {
            // Find gesture with highest confidence
            const maxGesture = est.gestures.reduce((p, c) => (p.score > c.score ? p : c));
            onSignDetected(maxGesture.name);
          } else {
            onSignDetected(null);
          }
        }
      } else {
        onSignDetected(null);
      }
      canvasCtx.restore();
    });

    const camera = new Camera(videoElement, {
      onFrame: async () => {
        await hands.send({ image: videoElement });
      },
      width: 640,
      height: 480
    });

    camera.start().then(() => {
      setIsReady(true);
    });

    return () => {
      camera.stop();
      hands.close();
    };
  }, [onSignDetected]);

  return (
    <div className="video-container">
      {!isReady && <div className="loading-overlay">Initializing Camera & Models...</div>}
      {/* Hidden video element, we only show the canvas with overlay */}
      <video 
        ref={videoRef} 
        style={{ display: 'none' }} 
        autoPlay 
        playsInline 
      />
      <canvas
        ref={canvasRef}
        width={640}
        height={480}
        className="output-canvas"
      />
    </div>
  );
};
