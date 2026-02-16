import React from 'react';
import { IonModal, IonHeader, IonToolbar, IonContent, IonButton, IonIcon, IonTitle } from '@ionic/react';
import { closeOutline } from 'ionicons/icons';

interface Props {
    youtubeId: string | null;
    onDismiss: () => void;
}

const VideoPlayerModal: React.FC<Props> = ({ youtubeId, onDismiss }) => {
    return (
        <IonModal isOpen={!!youtubeId} onDidDismiss={onDismiss} mode="ios" style={{ '--height': 'auto', '--border-radius': '20px' }}>
            <IonHeader className="ion-no-border">
                <IonToolbar transparent style={{ '--background': '#000' }}>
                    <IonTitle style={{ fontSize: '0.8rem', color: 'white' }}>YOUTUBE PLAYER</IonTitle>
                    <IonButton slot="end" fill="clear" onClick={onDismiss}>
                        <IonIcon icon={closeOutline} slot="icon-only" style={{ color: 'white' }} />
                    </IonButton>
                </IonToolbar>
            </IonHeader>
            <IonContent style={{ '--background': '#000' }}>
                {youtubeId && (
                    <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden' }}>
                        <iframe
                            style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
                            src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1`}
                            frameBorder="0"
                            allow="autoplay; encrypted-media"
                            allowFullScreen
                        ></iframe>
                    </div>
                )}
            </IonContent>
        </IonModal>
    );
};

export default VideoPlayerModal;
