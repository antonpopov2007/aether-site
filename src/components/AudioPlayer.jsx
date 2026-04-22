import React, { useState, useRef, useEffect } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { motion } from 'framer-motion';

const AudioPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  
  const audioContextRef = useRef(null);
  const sourceNodeRef = useRef(null);
  const audioBufferRef = useRef(null);
  const gainNodeRef = useRef(null);

  const initWebAudio = async () => {
    if (audioContextRef.current) return;

    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      audioContextRef.current = new AudioContext();
      
      const response = await fetch('/0416.wav?v=5');
      const arrayBuffer = await response.arrayBuffer();
      
      audioBufferRef.current = await audioContextRef.current.decodeAudioData(arrayBuffer);
      
      gainNodeRef.current = audioContextRef.current.createGain();
      gainNodeRef.current.gain.value = 1.0;
      gainNodeRef.current.connect(audioContextRef.current.destination);
    } catch (err) {
      console.error("Ошибка инициализации Web Audio API:", err);
    }
  };

  const togglePlay = async () => {
    try {
      if (isPlaying) {
        if (sourceNodeRef.current) {
          sourceNodeRef.current.stop();
          sourceNodeRef.current.disconnect();
          sourceNodeRef.current = null;
        }
        setIsPlaying(false);
      } else {
        if (!audioContextRef.current) {
          await initWebAudio();
        }
        
        if (audioContextRef.current.state === 'suspended') {
          await audioContextRef.current.resume();
        }

        if (!audioBufferRef.current) return;
        
        sourceNodeRef.current = audioContextRef.current.createBufferSource();
        sourceNodeRef.current.buffer = audioBufferRef.current;
        sourceNodeRef.current.loop = true;
        sourceNodeRef.current.connect(gainNodeRef.current);
        
        sourceNodeRef.current.start(0);
        setIsPlaying(true);
      }
    } catch (error) {
      console.error("Playback error", error);
    }
  };

  useEffect(() => {
    return () => {
      if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
        audioContextRef.current.close();
      }
    };
  }, []);

  return (
    <motion.button
      onClick={togglePlay}
      whileHover={{ scale: 1.1, boxShadow: "0 0 20px rgba(212,175,55,0.4)" }}
      className="fixed bottom-10 left-10 z-[60] w-14 h-14 border border-gold/30 rounded-full flex items-center justify-center text-gold bg-black/40 backdrop-blur-md"
    >
      {isPlaying ? <Volume2 size={20} strokeWidth={1.5} /> : <VolumeX size={20} strokeWidth={1.5} />}
    </motion.button>
  );
};

export default AudioPlayer;
