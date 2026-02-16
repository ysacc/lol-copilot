import { IonButtons, IonButton, IonIcon, IonThumbnail, IonText } from '@ionic/react';
import React, { useEffect, useRef } from 'react';
import { playOutline, pauseOutline, stopOutline, musicalNoteOutline } from 'ionicons/icons';
import { useMediaStore } from '../store/mediaStore';

const GlobalMusicPlayer: React.FC = () => {
    const { currentTrack, isPlaying, togglePlay, stop, volume } = useMediaStore();
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const iframeRef = useRef<HTMLIFrameElement | null>(null);

    useEffect(() => {
        if (!audioRef.current) {
            audioRef.current = new Audio();
        }

        if (currentTrack?.sourceType === 'audio') {
            if (audioRef.current.src !== currentTrack.audioUrl) {
                audioRef.current.src = currentTrack.audioUrl!;
            }
            if (isPlaying) {
                audioRef.current.play().catch(e => console.error("Audio playback failed", e));
            } else {
                audioRef.current.pause();
            }
        } else {
            audioRef.current.pause();
        }
    }, [currentTrack, isPlaying]);

    useEffect(() => {
        if (audioRef.current) {
            audioRef.current.volume = volume;
        }
    }, [volume]);

    if (!currentTrack) return null;

    return (
        <div style={{
            position: 'fixed',
            bottom: '75px',
            left: '10px',
            right: '10px',
            zIndex: 1000,
            background: 'rgba(15, 15, 25, 0.85)',
            backdropFilter: 'blur(25px)',
            WebkitBackdropFilter: 'blur(25px)',
            borderRadius: '16px',
            border: '1px solid rgba(0, 242, 255, 0.2)',
            padding: '8px 12px',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.5), 0 0 15px rgba(0, 242, 255, 0.05)'
        }}>
            {/* YouTube Hidden Engine */}
            {currentTrack.sourceType === 'youtube' && (
                <div style={{ position: 'absolute', width: '1px', height: '1px', opacity: 0.01, pointerEvents: 'none', overflow: 'hidden' }}>
                    <iframe
                        ref={iframeRef}
                        width="100%"
                        height="100%"
                        src={`https://www.youtube.com/embed/${currentTrack.youtubeId}?autoplay=${isPlaying ? 1 : 0}&enablejsapi=1&controls=0&origin=${window.location.origin}`}
                        frameBorder="0"
                        allow="autoplay"
                    ></iframe>
                </div>
            )}

            <div style={{ position: 'relative', width: '45px', height: '45px' }}>
                <IonThumbnail style={{ width: '45px', height: '45px', borderRadius: '8px', overflow: 'hidden' }}>
                    <img src={currentTrack.coverUrl} alt={currentTrack.title} />
                </IonThumbnail>
                <div style={{
                    position: 'absolute',
                    top: '-5px',
                    right: '-5px',
                    background: currentTrack.sourceType === 'youtube' ? 'red' : 'var(--ion-color-primary)',
                    borderRadius: '50%',
                    padding: '4px',
                    display: 'flex',
                    boxShadow: `0 0 10px ${currentTrack.sourceType === 'youtube' ? 'red' : 'var(--ion-color-primary)'}`
                }}>
                    <IonIcon icon={musicalNoteOutline} style={{ fontSize: '10px', color: 'white' }} />
                </div>
            </div>

            <div style={{ flex: 1, overflow: 'hidden' }}>
                <IonText color="light">
                    <h3 style={{ margin: 0, fontSize: '0.85rem', fontWeight: '800', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', color: 'var(--ion-color-primary)' }}>
                        {currentTrack.title}
                    </h3>
                </IonText>
                <IonText color="medium">
                    <p style={{ margin: 0, fontSize: '0.7rem', fontWeight: 'bold' }}>{currentTrack.artist} {currentTrack.sourceType === 'youtube' && '(YouTube)'}</p>
                </IonText>
            </div>

            <IonButtons>
                <div style={{ display: 'flex', background: 'rgba(255,255,255,0.05)', borderRadius: '12px', padding: '2px' }}>
                    <IonButton onClick={togglePlay} style={{ '--padding-start': '8px', '--padding-end': '8px' }}>
                        <IonIcon slot="icon-only" icon={isPlaying ? pauseOutline : playOutline} style={{ color: 'var(--ion-color-primary)' }} />
                    </IonButton>
                    <IonButton onClick={stop} style={{ '--padding-start': '8px', '--padding-end': '8px' }}>
                        <IonIcon slot="icon-only" icon={stopOutline} style={{ color: 'var(--ion-color-tertiary)' }} />
                    </IonButton>
                </div>
            </IonButtons>
        </div>
    );
};

export default GlobalMusicPlayer;
